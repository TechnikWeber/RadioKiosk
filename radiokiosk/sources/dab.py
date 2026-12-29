"""DAB+ via welle-cli.

welle-cli runs with its built-in web server: /mux.json describes the ensemble
and /mp3/<sid> is an audio stream that mpv plays like any web radio station.
"""

import asyncio
import logging
import time

import aiohttp

from ..config import CACHE_DIR, load_json, save_json
from ..util import kill, spawn

# Band III blocks used for DAB in Europe
SLIDES = CACHE_DIR / "dab_slides"   # last picture each station sent, doubles as its logo


CHANNELS = [f"{n}{c}" for n in range(5, 13) for c in "ABCD"] + [f"13{c}" for c in "ABCDEF"]


def reception(snr, new_errors):
    """Reception as one to four bars: from the signal-to-noise ratio, fewer while audio frames arrive broken."""
    if new_errors > 20:   # audio drops out at this rate
        return 1
    level = 1 + sum(snr >= limit for limit in (5, 8, 12))
    return min(level, 2) if new_errors else level


def has_signal(mux):
    """welle.io 2.4 has no synced flag, and sets a frame timestamp even on silence."""
    demod = mux.get("demodulator") or {}
    return bool(mux["services"] or demod.get("synced")
                or (demod.get("snr") or 0) >= 5)


class Dab:
    name = "dab"

    def __init__(self, core):
        self.core = core
        self.port = core.cfg["dab_port"]
        self.services = load_json("dab_services.json", [])
        self.proc = None
        self.channel = None
        self.scan_task = None
        self.poll_task = None
        self.scan_state = {"scanning": False, "channel": "", "found": 0}
        self.playing = None
        self.retries = 0

    async def _tune(self, channel):
        await kill(self.proc)
        self.proc = await spawn(
            "welle-cli", "-c", channel, "-w", str(self.port),
            # Inherit stderr so welle-cli's startup and device errors reach the service journal.
            stdout=asyncio.subprocess.DEVNULL)
        self.channel = channel
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            if self.proc.returncode is not None:
                raise RuntimeError("welle-cli could not open the SDR")
            if await self._mux() is not None:
                return
            await asyncio.sleep(0.1)
        raise RuntimeError("welle-cli did not start")

    async def _mux(self):
        try:
            async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=2)) as http:
                async with http.get(f"http://127.0.0.1:{self.port}/mux.json") as r:
                    r.raise_for_status()
                    mux = await r.json(content_type=None)
                    if isinstance(mux, dict) and isinstance(mux.get("services"), list):
                        return mux
                    return None
        except (aiohttp.ClientError, TimeoutError, ValueError):
            return None

    @staticmethod
    def _audio_services(mux):
        found = []
        for s in mux.get("services", []):
            label = s.get("label", {}).get("label", "").strip()
            is_audio = any(c.get("transportmode") == "audio" for c in s.get("components", []))
            if label and is_audio:
                found.append({"sid": s["sid"], "name": label})
        return found

    async def _scan_channel(self, channel, manual=False):
        await self._tune(channel)
        start = time.monotonic()
        signal, failures, stable = manual, 0, 0
        services, ensemble = {}, ""
        while True:
            await asyncio.sleep(0.5)
            if self.proc.returncode is not None:
                raise RuntimeError("welle-cli stopped on block " + channel)
            mux = await self._mux()
            if mux is None:
                failures += 1
                if failures >= 3:
                    raise RuntimeError("invalid or missing mux.json on block " + channel)
                continue
            failures = 0
            elapsed = time.monotonic() - start
            signal = signal or has_signal(mux)
            label = ((mux.get("ensemble") or {}).get("label") or {}).get("label")
            ensemble = (label or "").strip() or ensemble
            current = {s["sid"]: s for s in self._audio_services(mux)}
            stable = stable + 1 if current and current == services else 0
            services.update(current)
            if stable >= 6 and len(services) == len(mux["services"]):
                break
            if elapsed >= 15 or (elapsed >= 5 and not signal):
                break
        logging.getLogger(__name__).info(
            "DAB block %s: %d audio services after %.1f s, SNR %s dB",
            channel, len(services), elapsed, (mux.get("demodulator") or {}).get("snr"))
        return [dict(s, channel=channel, ensemble=ensemble) for s in services.values()]

    async def _scan(self, block=None):
        found = []
        try:
            channels = [block] if block else CHANNELS
            for channel in channels:
                self.scan_state = {"scanning": True, "channel": channel, "found": len(found)}
                self.core.update(source=self.name, status="loading", title="", text="", error=None,
                                 detail={"scan": dict(self.scan_state)})
                found += await self._scan_channel(channel, manual=bool(block))
            if not found:
                self.core.update(detail={})
                self.core.fail("no DAB stations found")
                return
            # Preserve other blocks on a manual scan. A full scan keeps the first copy of each SID.
            merged = {s["sid"]: s for s in self.services} if block else {}
            for station in reversed(found):
                merged[station["sid"]] = station
            updated = sorted(merged.values(), key=lambda s: s["name"].lower())
            save_json("dab_services.json", updated)
            self.services = updated
        except (RuntimeError, OSError, ValueError, TypeError, KeyError, AttributeError) as e:
            logging.exception("DAB scan failed on block %s", self.scan_state["channel"])
            self.core.update(detail={})
            self.core.fail(str(e))
        finally:
            await kill(self.proc)
            self.scan_state = {"scanning": False, "channel": "", "found": len(found)}
            if self.core.active is self and self.core.state["status"] != "error":
                self.core.active = None
                self.core.update(source=None, status="idle", detail={})

    async def scan(self, block=None):
        if block is not None and (not isinstance(block, str) or block not in CHANNELS):
            raise ValueError("invalid DAB block")
        self.core.need_sdr()
        await self.core.stop()
        async with self.core.lock:
            await self.core.take(self)
            self.scan_task = asyncio.create_task(self._scan(block))

    async def play(self, sid):
        service = next((s for s in self.services if s["sid"] == sid), None)
        if service is None:
            raise RuntimeError("unknown service")
        self.core.need_sdr()
        async with self.core.lock:
            await self.core.take(self)
            if self.scan_task and not self.scan_task.done():
                raise RuntimeError("DAB scan in progress")
            self._cancel_tasks()
            self.core.update(source=self.name, status="loading", title=service["name"],
                             text=service["ensemble"], error=None, detail={"sid": sid})
            try:
                if self.channel != service["channel"] or self.proc is None or self.proc.returncode is not None:
                    await self._tune(service["channel"])
                    await self._wait_for(sid)
                self.playing, self.retries = sid, 0
                self.core.remember("dab", service["name"], sid=sid)
                await self.core.mpv.play(f"http://127.0.0.1:{self.port}/mp3/{sid}")
            except RuntimeError as e:
                self.core.fail(str(e))
                return
            self.poll_task = asyncio.create_task(self._poll_text(sid))

    async def _wait_for(self, sid):
        """After a block change welle-cli answers 404, then 503, until the service is decodable."""
        url = f"http://127.0.0.1:{self.port}/mp3/{sid}"
        async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=2)) as http:
            for _ in range(60):
                try:
                    async with http.get(url) as r:
                        if r.status == 200:
                            return
                except (aiohttp.ClientError, TimeoutError):
                    pass
                await asyncio.sleep(0.25)
        raise RuntimeError("no reception on block " + self.channel)

    async def _poll_text(self, sid):
        """Show the station's scrolling text (DLS) and how good reception is."""
        last_errors = last_slide = 0
        while True:
            await asyncio.sleep(2)
            mux = await self._mux()
            if mux is None:
                continue
            snr = mux.get("demodulator", {}).get("snr", 0)
            service = next((s for s in mux.get("services", []) if s.get("sid") == sid), None)
            if service is None:   # the ensemble is gone: no bars
                self.core.update(detail={**self.core.state["detail"], "signal": {"snr": round(snr), "level": 0}})
                continue
            slide = service.get("mot", {}).get("lastchange", 0)
            if slide != last_slide and await self._save_slide(sid):
                last_slide = slide
            errors = service.get("errorcounters", {}).get("frameerrors", 0)
            level = reception(snr, errors - last_errors)
            text = (service.get("dls", {}).get("label") or "").strip()
            if level == 1 and errors - last_errors > 20:
                # say why the audio drops out instead of showing stale text
                text = f"weak reception (SNR {snr:.0f} dB)"
            last_errors = errors
            detail = {"sid": sid, "signal": {"snr": round(snr), "level": level}}
            if last_slide:
                detail["slide"] = last_slide
            self.core.update(detail=detail)
            if text:
                self.core.update(text=text)

    async def _save_slide(self, sid):
        """Stations send pictures (cover, logo, programme info) along with the audio."""
        try:
            async with aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=4)) as http:
                async with http.get(f"http://127.0.0.1:{self.port}/slide/{sid}") as r:
                    if r.status != 200:
                        return False
                    picture = await r.read()
        except (aiohttp.ClientError, TimeoutError):
            return False
        SLIDES.mkdir(parents=True, exist_ok=True)
        (SLIDES / sid).write_bytes(picture)
        return True

    @staticmethod
    def slides():
        return sorted(p.name for p in SLIDES.glob("0x*")) if SLIDES.exists() else []

    def on_title(self, title):
        pass

    def on_playback_error(self):
        """With weak reception the stream starts as garbage; try again a few times."""
        if self.playing is None or self.retries >= 6:
            self.core.fail(f"reception on block {self.channel} is too weak")
            return True
        self.retries += 1
        self.core.update(status="loading")
        asyncio.create_task(self._retry(self.playing))
        return True

    async def _retry(self, sid):
        await asyncio.sleep(2)
        if self.playing == sid and self.core.active is self:
            await self.core.mpv.play(f"http://127.0.0.1:{self.port}/mp3/{sid}")

    def _cancel_tasks(self):
        for task in (self.scan_task, self.poll_task):
            if task and not task.done() and task is not asyncio.current_task():
                task.cancel()
        self.scan_task = self.poll_task = None

    async def stop(self):
        scanning = self.scan_task
        self._cancel_tasks()
        if scanning and scanning is not asyncio.current_task():
            await asyncio.gather(scanning, return_exceptions=True)
        await kill(self.proc)
        self.proc = self.channel = self.playing = None
        self.scan_state["scanning"] = False
