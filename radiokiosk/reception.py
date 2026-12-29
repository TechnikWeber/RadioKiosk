"""Receiver diagnostics. Never tune or claim the stick to inspect it."""

import platform
import shutil
import subprocess
from pathlib import Path

from . import rtlsdr
from .util import sdr_devices

GAIN_KEYS = ("ais_gain", "adsb_gain", "sensors_gain")
GAIN_CHOICES = ("default", "10", "20", "30", "40", "49.6")


def gain_args(cfg, key, option="-g", default=None):
    value = cfg.get(key, "default")
    if value not in GAIN_CHOICES or value == "default":
        value = default
    return [option, value] if value else []


def _query(*args):
    try:
        return subprocess.check_output(["dpkg-query", *args], text=True, timeout=2,
                                       stderr=subprocess.DEVNULL).strip()
    except (OSError, subprocess.SubprocessError):
        return ""


def driver():
    """Follow the library actually mapped by our engine, including local overrides."""
    try:
        lib = rtlsdr._load()
        paths = {Path(line.split(maxsplit=5)[5]) for line in Path("/proc/self/maps").read_text().splitlines()
                 if "/librtlsdr.so" in line and len(line.split(maxsplit=5)) == 6}
    except (RuntimeError, OSError):
        return "", ""
    if len(paths) != 1:
        return lib._name, ""
    path = paths.pop()
    owner = _query("-S", str(path)).split(":")[0]
    version = _query("-W", "-f=${Version}", owner) if owner.startswith("librtlsdr") else ""
    return str(path), version


def report():
    path, version = driver()
    try:
        os_name = platform.freedesktop_os_release()["PRETTY_NAME"]
    except (AttributeError, OSError, KeyError):
        os_name = platform.system()
    devices = sdr_devices()
    v4 = any(d["v4"] for d in devices)
    return {
        "os": os_name, "arch": platform.machine(), "driver": path, "version": version,
        "devices": [d["product"] or d["name"] for d in devices],
        "v4_warning": v4 and version.split(":")[-1].startswith("0."), "v4": v4,
        "tools": {name: shutil.which(name) for name in
                  ("welle-cli", "rtl_sdr", "rtl_ais", "rtl_433", "readsb", "dump1090-fa",
                   "dump1090-mutability", "dump1090")},
    }
