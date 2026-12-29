"""Exercise the distribution's receivers in a disposable Debian Trixie container."""

import asyncio
import shutil
import subprocess
import tempfile
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from radiokiosk import reception, rtlsdr
from radiokiosk.sources.adsb import Adsb, decoder
from radiokiosk.sources.dab import Dab, has_signal
from radiokiosk.util import kill, spawn


async def main():
    subprocess.run(["dpkg-query", "-W", "rtl-sdr", "librtlsdr0", "welle.io", "rtl-ais", "rtl-433", "readsb"],
                   check=True)
    assert rtlsdr.available()
    report = reception.report()
    print("RadioKiosk diagnostics:", report, flush=True)
    assert report["version"].startswith("2."), report
    assert report["arch"] == "aarch64"
    assert not report["v4_warning"]
    for executable in ("rtl_sdr", "welle-cli", "rtl_ais", "rtl_433", "readsb"):
        path = shutil.which(executable)
        assert path, executable
        libs = subprocess.check_output(["ldd", path], text=True)
        assert "not found" not in libs, libs
        print(path, [line.strip() for line in libs.splitlines() if "librtlsdr" in line], flush=True)

    assert decoder() == "readsb"
    devices = await Adsb._help("readsb", "--device-type", "x")
    print("readsb devices:", devices, flush=True)
    if "rtlsdr" not in devices:
        assert "ifile" in devices
        # The Debian build takes the unsigned 8-bit IQ stream from rtl_sdr on stdin.
        reader = await asyncio.create_subprocess_exec(
            "readsb", "--device-type", "ifile", "--ifile", "-", "--iformat", "UC8",
            "--net", "--net-sbs-port", "30003", stdin=asyncio.subprocess.PIPE)
        try:
            reader.stdin.write(bytes([128]) * 32768)
            await reader.stdin.drain()
            stream, writer = await Adsb._connect(reader)
            assert stream, "readsb did not open its SBS output"
            writer.close()
            await writer.wait_closed()
        finally:
            reader.stdin.close()
            await kill(reader)

    # A synthetic silent recording exercises the real web server and JSON contract.
    dab = Dab(SimpleNamespace(cfg={"dab_port": 7979}))
    with tempfile.TemporaryDirectory() as tmp:
        recording = Path(tmp) / "silence.u8"
        recording.write_bytes(bytes([128]) * 4096000)
        proc = await asyncio.create_subprocess_exec("welle-cli", "-c", "5C", "-w", str(dab.port),
                                                    "-f", str(recording))
        try:
            for _ in range(50):
                assert proc.returncode is None, proc.returncode
                mux = await dab._mux()
                if mux is not None:
                    print("DAB demodulator:", mux.get("demodulator"), flush=True)
                    assert mux.get("services") == [], mux
                    assert not dab._audio_services(mux)
                    assert not has_signal(mux)
                    break
                await asyncio.sleep(0.1)
            else:
                raise RuntimeError("no response from welle-cli")
        finally:
            await kill(proc)

        # Exercise the production tuning, polling and timeout logic as well. Only
        # substitute the recording for the physical stick, leaving welle-cli real.
        async def from_recording(*args, **kwargs):
            return await spawn(*args, "-f", str(recording), **kwargs)

        try:
            with patch("radiokiosk.sources.dab.spawn", from_recording):
                stations = await asyncio.wait_for(dab._scan_channel("5C"), timeout=14)
                assert stations == [], stations
                print("Empty DAB block completed without false positives", flush=True)
        finally:
            await kill(dab.proc)


if __name__ == "__main__":
    asyncio.run(main())
