"""Run the installer in a temporary home without touching packages or services."""

import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

INSTALLER = Path(__file__).resolve().parents[1] / "install.sh"


class Installer(unittest.TestCase):
    def setUp(self):
        home = tempfile.TemporaryDirectory()
        self.addCleanup(home.cleanup)
        self.home = Path(home.name)
        self.config = self.home / "config/radiokiosk/config.json"
        self.config.parent.mkdir(parents=True)
        self.bin = self.home / "bin"
        self.bin.mkdir()
        for name in ("bash", "cat", "dirname", "ln", "mkdir", "python3", "sed", "head"):
            (self.bin / name).symlink_to(shutil.which(name))
        for name in ("systemctl", "apt-get", "sdrpp", "ffmpeg", "git"):
            (self.bin / name).symlink_to("/bin/true")
        (self.bin / "sudo").write_text('#!/bin/sh\nif [ "$1" = tee ]; then cat >/dev/null; fi\n')
        (self.bin / "sudo").chmod(0o755)
        (self.bin / "id").write_text("#!/bin/sh\necho 1000\n")
        (self.bin / "id").chmod(0o755)
        (self.config.parent / "bin").mkdir()
        (self.config.parent / "bin/yt-dlp").touch()

    def install(self, *args, success=True):
        env = dict(HOME=str(self.home), USER="tester", PATH=str(self.bin),
                   XDG_CONFIG_HOME=str(self.home / "config"))
        result = subprocess.run(["bash", str(INSTALLER), *args], env=env, capture_output=True, text=True)
        self.assertEqual(result.returncode == 0, success, result.stderr)
        return result

    def existing_install(self):
        (self.home / ".local/share/radiokiosk/.git").mkdir(parents=True)

    def test_default_and_reinstall(self):
        self.install()
        self.assertEqual(json.loads(self.config.read_text()), {"ham": False})
        self.existing_install()
        self.install("--rc")
        self.install("--ham")
        self.assertEqual(json.loads(self.config.read_text()), {"remote": True, "ham": True})
        self.install("--no-rc")
        self.assertEqual(json.loads(self.config.read_text()), {"remote": False, "ham": True})

    def test_headless_install(self):
        result = self.install("--ham", "--rc")
        self.assertIn("without a password", result.stderr)
        self.assertEqual(json.loads(self.config.read_text()), {"remote": True, "ham": True})

    def test_preserve_other_settings(self):
        self.existing_install()
        settings = {"host": "127.0.0.1", "port": 8181, "remote": False, "country": "IT"}
        self.config.write_text(json.dumps(settings))
        result = self.install("--rc")
        self.assertIn("restricts access", result.stderr)
        self.assertEqual(json.loads(self.config.read_text()), {**settings, "remote": True})

    def test_reject_conflicts_and_broken_config(self):
        self.assertEqual(self.install("--rc", "--no-rc", success=False).returncode, 2)
        self.config.write_text("{")
        self.install("--rc", success=False)
        self.assertEqual(self.config.read_text(), "{")
