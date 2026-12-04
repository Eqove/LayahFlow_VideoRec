# Test strategy

| Level | Covers | When |
|---|---|---|
| Unit (Vitest) | state machine, protocol parsing, file naming, disk thresholds, recovery decisions | every commit |
| Integration | main ↔ fake helper (failures, hangs, bad events) | every commit |
| Helper on hardware | real recordings checked with ffprobe: tracks, duration, drift, bitrate | per helper change |
| Manual | [functional](../qa/FUNCTIONAL_TEST_CASES.md), [audio](../qa/AUDIO_COMPATIBILITY_MATRIX.md), [encoding](../qa/ENCODING_AND_QUALITY_BENCHMARKS.md), [storage](../qa/STORAGE_AND_RECOVERY_TESTS.md) | days 4, 8, 9, 10 |

Hardware wanted: Windows 11 (Intel iGPU, NVIDIA, AMD), one Windows 10 22H2, a USB headset, a Bluetooth headset, USB webcam, external drive. CI cannot test capture or audio devices.

Priority: data loss > missing audio > A/V sync > encoder fallback > UI.
