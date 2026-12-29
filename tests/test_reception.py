import unittest
from unittest.mock import patch

from radiokiosk.reception import driver, gain_args, report


class ReceptionDiagnostics(unittest.TestCase):
    def test_driver_version_belongs_to_mapped_library(self):
        with patch("radiokiosk.reception.rtlsdr._load"), patch("pathlib.Path.read_text", return_value=
                "123-456 r--p 0000 00:01 1234 /usr/local/lib/librtlsdr.so.0.6.0"), \
                patch("radiokiosk.reception._query", return_value="") as query:
            self.assertEqual(driver(), ("/usr/local/lib/librtlsdr.so.0.6.0", ""))
            query.assert_called_once_with("-S", "/usr/local/lib/librtlsdr.so.0.6.0")

    def test_v4_warning_only_for_known_old_library(self):
        for v4, version, expected in [(True, "0.6.0-4", True), (False, "0.6.0-4", False),
                                      (True, "2.0.2-2+b1", False), (True, "", False)]:
            devices = [{"product": "Blog", "v4": v4, "serial": "private"}]
            with patch("radiokiosk.reception.driver", return_value=("library", version)), \
                    patch("radiokiosk.reception.sdr_devices", return_value=devices):
                info = report()
                self.assertEqual(info["v4_warning"], expected)
                self.assertNotIn("private", str(info["devices"]))

    def test_source_specific_gain_and_defaults(self):
        cfg = {"ais_gain": "30", "sensors_gain": "--help", "adsb_gain": "20"}
        self.assertEqual(gain_args(cfg, "ais_gain", default="40"), ["-g", "30"])
        self.assertEqual(gain_args(cfg, "sensors_gain"), [])
        self.assertEqual(gain_args(cfg, "adsb_gain", "--gain"), ["--gain", "20"])
        self.assertEqual(gain_args({}, "adsb_gain", default="49.6"), ["-g", "49.6"])
        self.assertEqual(gain_args({"ais_gain": "default"}, "ais_gain", default="40"), ["-g", "40"])
