import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock, patch

from radiokiosk.sources.dab import Dab, has_signal, reception


class ReceptionTest(unittest.TestCase):
    def test_bars_follow_the_signal_to_noise_ratio(self):
        self.assertEqual([reception(snr, 0) for snr in (2, 6, 9, 15)], [1, 2, 3, 4])

    def test_broken_frames_cost_bars_even_at_a_good_ratio(self):
        self.assertEqual(reception(15, 3), 2)
        self.assertEqual(reception(15, 40), 1)


def multiplex(*services, snr=0):
    return {"demodulator": {"snr": snr, "time_last_fct0_frame": 1798539263170}, "services": [
        {"sid": sid, "label": {"label": name}, "components": [{"transportmode": "audio"}]}
        for sid, name in services]}


class ScanTest(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.core = Mock(cfg={"dab_port": 7979}, state={"status": "loading"})
        with patch("radiokiosk.sources.dab.load_json", return_value=[]):
            self.dab = Dab(self.core)
        self.core.active = self.dab
        self.dab._tune = AsyncMock()
        self.dab.proc = SimpleNamespace(returncode=None)
        self.dab._mux = AsyncMock()
        self.station = multiplex(("0x1", "Radio"))

    async def scan_channel(self, frames, **kwargs):
        self.dab._mux.side_effect = frames
        clock = Mock(monotonic=Mock(side_effect=range(50)))
        with patch("radiokiosk.sources.dab.time", clock), patch("radiokiosk.sources.dab.asyncio.sleep", AsyncMock()):
            return await self.dab._scan_channel("5C", **kwargs)

    async def test_empty_block_does_not_wait_for_labels(self):
        self.assertFalse(has_signal(multiplex()))
        self.assertEqual(await self.scan_channel([multiplex()] * 5), [])

    async def test_late_labels_and_transient_http_error(self):
        for signal in [multiplex(snr=7), {"services": [], "demodulator": {"synced": True}}]:
            found = await self.scan_channel([signal] * 8 + [None] + [self.station] * 7)
            self.assertEqual(found[0]["name"], "Radio")

    async def test_manual_scan_gives_weak_signal_more_time(self):
        found = await self.scan_channel([multiplex()] * 8 + [self.station] * 7, manual=True)
        self.assertEqual(found[0]["channel"], "5C")

    async def test_interrupted_mux_is_an_error(self):
        with self.assertRaisesRegex(RuntimeError, "mux.json"):
            await self.scan_channel([None] * 3)

    async def test_bad_block_does_not_stop_playback(self):
        with self.assertRaises(ValueError):
            await self.dab.scan("14A")
        self.core.stop.assert_not_called()

    async def test_no_result_keeps_previous_list(self):
        before = self.dab.services = [{"sid": "old"}]
        self.dab.proc = None
        self.dab._scan_channel = AsyncMock(return_value=[])
        with patch("radiokiosk.sources.dab.save_json") as save:
            await self.dab._scan()
        self.core.fail.assert_called_once_with("no DAB stations found")
        self.assertIs(self.dab.services, before)
        save.assert_not_called()

    async def test_manual_scan_merges_by_sid(self):
        self.dab.services = [{"sid": "a", "name": "A"}, {"sid": "b", "name": "Old"}]
        self.dab.proc = None
        self.dab._scan_channel = AsyncMock(return_value=[{"sid": "b", "name": "B"}])
        with patch("radiokiosk.sources.dab.save_json") as save:
            await self.dab._scan("5C")
        self.assertEqual([s["name"] for s in self.dab.services], ["A", "B"])
        save.assert_called_once_with("dab_services.json", self.dab.services)

    async def test_failed_second_block_does_not_save_partial_scan(self):
        before = self.dab.services = [{"sid": "old"}]
        self.dab.proc = None
        self.dab._scan_channel = AsyncMock(side_effect=[[{"sid": "new", "name": "New"}],
                                                        RuntimeError("decoder stopped")])
        with patch("radiokiosk.sources.dab.save_json") as save, self.assertLogs(level="ERROR"):
            await self.dab._scan()
        self.core.fail.assert_called_once_with("decoder stopped")
        self.assertIs(self.dab.services, before)
        save.assert_not_called()

    async def test_station_change_with_same_count_is_not_stable(self):
        changed = multiplex(("0x2", "Second"))
        found = await self.scan_channel([self.station] * 6 + [changed] * 8 + [multiplex(("0x3", "Third"))])
        self.assertEqual([s["name"] for s in found], ["Radio", "Second", "Third"])
