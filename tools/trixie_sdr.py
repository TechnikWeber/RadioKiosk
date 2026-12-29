"""Exercise the distribution's receivers in a disposable Debian Trixie container."""

import asyncio
import shutil
import subprocess
import tempfile
from pathlib import Path
from types import SimpleNamespace

from radiokiosk import rtlsdr
from radiokiosk.sources.adsb import Adsb, decoder
from radiokiosk.sources.dab import Dab
from radiokiosk.util import kill


async def main():
    subprocess.run(["dpkg-query", "-W", "rtl-sdr", "librtlsdr0", "welle.io", "rtl-ais", "rtl-433", "readsb"],
                   check=True)
    assert rtlsdr.available()
    for executable in ("rtl_sdr", "welle-cli", "rtl_ais", "rtl_433", "readsb"):
        path = shutil.which(executable)
        assert path, executable
        libs = subprocess.check_output(["ldd", path], text=True)
        assert "not found" not in libs, libs
        print(path, [line.strip() for line in libs.splitlines() if "librtlsdr" in line], flush=True)

    assert decoder() == "readsb"
    print("readsb devices:", await Adsb._help("readsb", "--device-type", "x"), flush=True)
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
                    break
                await asyncio.sleep(0.1)
            else:
                raise RuntimeError("no response from welle-cli")
        finally:
            await kill(proc)


if __name__ == "__main__":
    asyncio.run(main())
