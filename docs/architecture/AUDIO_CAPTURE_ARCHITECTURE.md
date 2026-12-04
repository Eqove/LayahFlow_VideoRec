# Audio capture architecture

## Priorities
- **P0:** system audio, output-device selection, microphone selection, live signal monitoring, silence detection, short test recording.
- **P1:** application-specific audio, only if feasible and compatible (gate below).

## System output capture vs process-specific capture
| | Endpoint loopback (P0) | Process loopback (P1) |
|---|---|---|
| Captures | everything mixed on **one output device** | one process tree, or everything except it |
| Needs | any supported Windows | build 20348 per Microsoft [MS2]; OBS offers app audio from Windows 10 2004 [OBS2] — test |
| Misses | other output devices, exclusive-mode streams, DRM-protected audio [MS1] | audio rendered outside the tree [OBS8]; silent if no render stream [MS3] |
| UI wording | "All sounds from <device>" | "Only sounds from <app>" |

"Webcam audio" is simply a microphone endpoint and appears in the mic list.

## The meeting-audio trap
Meeting apps can play to a device other than the Windows default (for example a headset set as the default **communications** device). Default-device loopback then records silence from the call. Therefore:
1. List all render endpoints and show a live meter for each on the setup screen.
2. Preselect the default, and flag when the communications default differs.
3. Warn during recording if the chosen device is silent while another has signal (P1).

The upstream application and helper use only the default render endpoint, and upstream meters only the microphone ([audit](../research/OPENSCREEN_TECHNICAL_AUDIT.md)). Output-device selection and system-audio metering are new work.

## Mixing and format
48 kHz stereo, one AAC-LC track, resample each source, clip protection. Separate tracks are P1. Mic and speakers together without headphones can echo: tell the user to use headphones; no echo cancellation in V1.

## Diagnostics (P0)
- Peak/RMS per source from the helper (the same path that is recorded, so the meter is truthful).
- Silence warning, device-lost warning, "captured sources" summary stored in the session journal.
- 10-second test with playback and per-source peaks.

## Device changes
Watch endpoint notifications. Lost device: fill silence, warn, allow reselect; never switch silently. Default-device change: keep the chosen device and inform.

Upstream's optional 19 kHz keep-alive tone for headsets that power down [OS2] should be **off by default** until we understand it.

## Process loopback go/no-go (spike S4, day 2; decide day 5)
Pass all of: Chrome, Edge, Zoom, desktop Teams and a browser Meet call each produce signal on Windows 11; 60 minutes without glitches; mixes with mic in sync; clean fallback where unsupported. Otherwise defer.

## Test matrix (P0 unless marked)
**Not run.** Results go in [AUDIO_COMPATIBILITY_MATRIX.md](../qa/AUDIO_COMPATIBILITY_MATRIX.md).

| App | Default output | Non-default / headset output | With mic | 60 min | Process capture (P1) |
|---|---|---|---|---|---|
| Chrome (video) | signal | signal | in sync | no glitches | only Chrome heard |
| Edge (video) | signal | signal | in sync | no glitches | only Edge heard |
| Google Meet (Chrome and Edge) | remote voice | remote voice | both voices | no glitches | browser tree captured |
| Zoom desktop | remote voice | remote voice on app-selected device | both voices | no glitches | Zoom captured |
| Teams desktop | remote voice | remote voice on app-selected device | both voices | no glitches | may fail: subprocess audio [OBS8] |

Meeting tests need a second participant. Each pass records app version, Windows build and device.

## Limitations to state in the product
DRM-protected audio, exclusive-mode apps, some app-internal subprocess audio, muted or other-device output, Bluetooth headsets changing quality when their mic is used, drivers.
Compatibility is claimed only for rows marked passed in [AUDIO_COMPATIBILITY_MATRIX.md](../qa/AUDIO_COMPATIBILITY_MATRIX.md).
