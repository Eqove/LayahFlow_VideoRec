# V1 scope (two-week Windows beta)

Rule: if recording reliability is at risk, cut features, not tests.

## P0 — must ship
| ID | Capability | Note |
|---|---|---|
| P0-01 | Full-display capture | one display per recording |
| P0-02 | Single-window capture | video only; audio stays device-level and the UI says so |
| P0-03 | System audio with **output device choice** | WASAPI loopback |
| P0-04 | Microphone with device choice, mute/unmute | |
| P0-05 | Webcam overlay, burned in, show/hide | fixed corner and size choices |
| P0-06 | Pause / resume / stop | |
| P0-07 | Floating draggable toolbar with timer, excluded from capture | Windows 10 2004+ |
| P0-08 | Global shortcuts, with conflict message | |
| P0-09 | Folder chosen at first run, changeable, shown on main screen | |
| P0-10 | Free space, estimated time left, warnings, safe auto-stop | |
| P0-11 | One MP4 per recording, no export step | |
| P0-12 | Crash-resilient writing and recovery screen | |
| P0-13 | H.264 + AAC, hardware encoder when available, software fallback | |
| P0-14 | Presets Compact / Balanced / High; 720p / 1080p / original; 30 (default) or 60 FPS | |
| P0-15 | Live level meters, silence warning, "what is being captured" summary | |
| P0-16 | 10-second test recording with playback | same pipeline as real recording |
| P0-17 | Minimal library: list the folder's recordings; play, show in Explorer, delete to Recycle Bin on confirm | |
| P0-18 | No watermark, account, time limit, network calls | |
| P0-19 | Quality-based encoding, capped VBR where unsupported | storage efficiency is core |

## P1 — valuable, deferrable
- **Application-specific audio.** Spike on day 2; include only if it passes the go/no-go in [AUDIO_CAPTURE_ARCHITECTURE.md](../architecture/AUDIO_CAPTURE_ARCHITECTURE.md).
- **HEVC option.** P1 per founder direction (Phase 0.1): the reused helper has no HEVC, encoder and playback support vary, licensing is unsettled.
- Webcam drag-to-position and resize; countdown; separate audio tracks; rename in library.

## P2 — future
Region capture, trim without re-encode, AV1, multi-monitor in one file, scheduled recording, noise suppression, localisation, auto-update, macOS.

## Not building in these two weeks
Timeline editor, effects, zooms, annotations, cursor styling, captions or AI features, cloud upload or sharing, accounts, telemetry, payments or licensing, backend, GIF export, live streaming, virtual camera/backgrounds, game capture hooks, mobile or macOS/Linux builds.

## Cut order if late
1. All P1. 2. 60 FPS. 3. Webcam show/hide mid-recording. 4. Library delete. 5. Webcam altogether (founder decision).
Never cut: P0-03, 09, 10, 11, 12, 15.
