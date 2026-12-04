# Audio compatibility matrix

**Nothing tested yet.** Fill with Pass/Fail/Partial plus date, Windows build, app version, device. Untested is not supported.

| Source | Endpoint loopback, speakers | Loopback, USB headset | Loopback, Bluetooth | Process loopback (P1) | + Mic mixed |
|---|---|---|---|---|---|
| Chrome video | — | — | — | — | — |
| Edge video | — | — | — | — | — |
| Google Meet (Chrome) | — | — | — | — | — |
| Google Meet (Edge) | — | — | — | — | — |
| Zoom desktop | — | — | — | — | — |
| Microsoft Teams desktop | — | — | — | — | — |
| Media player | — | — | — | — | — |
| DRM streaming (expected silent/blocked) | — | — | — | — | — |
| Exclusive-mode player (expected missed) | — | — | — | — | — |

## Scenarios
1. Call output on a non-default / communications device.
2. Nothing playing for the first 60 s, then sound: it must land at the right time.
3. Unplug and replug the selected device; change default device.
4. App muted in Volume Mixer; system volume at 0 (record what happens).
5. Webcam microphone as input.
6. 90 minutes: no crackle, drift under 100 ms (clap or tone at start and end).
7. 44.1 kHz and mono devices.
