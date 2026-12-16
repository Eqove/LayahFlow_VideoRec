# Implementation plan and two-week sprint

**Sprint not started.** The feasibility gate was approved on 2026-12-16 and is **blocked** ([results](#feasibility-results-2026-12-16)).

Assumptions: one full-time developer with Electron/TypeScript and working C++ (AI-assisted); 10 working days; test hardware with at least two GPU vendors. If C++ is not available, this plan is not realistic.

The proposed dates (7 to 18 December 2026) have lapsed. New dates are set after the gate passes.

## Day 2 go/no-go (strict)
Days 1-2 are verification only. Install the toolchain beforehand. Full implementation does not start until every item passes with recorded evidence.

| # | Must be shown | Pass evidence |
|---|---|---|
| G1 | Pinned helper builds from a clean checkout | build log, binary runs |
| G2 | Screen recording works (display and window) | files plus ffprobe output |
| G3 | System audio and microphone are captured | audible playback, both present |
| G4 | A chosen **non-default** output device can be captured | signal from that device only |
| G5 | MP4 plays and seeks; after killing the process it is playable or repairable | player checks, seconds lost |
| G6 | Encoding and file-size measurements exist | at least documents and fast-motion clips: MB/5 min, encoder, rate-control mode, CPU/GPU |

**If any item fails:** stop, write the result into this file, and put a revised architecture or date to the founder. Options: narrow the scope, extend the schedule, or the reduced browser-capture fallback in [TECH_STACK_EVALUATION.md](../architecture/TECH_STACK_EVALUATION.md). Do not continue on hope.

Alongside the gate: process-loopback spike for application audio (P1). It does not block the gate; decide by day 5.

## Schedule
| Day | Work | Exit check |
|---|---|---|
| 1 | G1-G3 | helper records from a script |
| 2 | G4-G6 | **go/no-go** |
| 3 | App scaffold, secure IPC, session state, journal, folder choice, source picker | record/stop from UI |
| 4 | Audio setup: devices, level events, meters, summary | meeting audio checked on a headset |
| 5 | Pause, mute, toolbar, capture exclusion, shortcuts, tray; app-audio decision | full control loop |
| 6 | Webcam burn-in and toggle; quality mode, presets, resolution, FPS, fallback | **feature check: apply cut order** |
| 7 | Disk monitoring, silence and device-loss warnings | fault cases pass |
| 8 | Recovery screen, test recording, minimal library | kill test passes |
| 9 | Installer, full benchmarks, compatibility matrix, 3-hour soak | **feature freeze** at day start |
| 10 | Fix, release checklist, beta build | go/no-go |

There is no buffer: scaffolding moved to day 3 to protect the gate, and the [audit](../research/OPENSCREEN_TECHNICAL_AUDIT.md) shows five helper changes. Webcam and rate control are the likeliest overruns; apply the cut order in [V1_SCOPE.md](../product/V1_SCOPE.md) at day 6. Slipping is better than shipping data loss. Each day's work reaches `main` only through a PR ([GIT_WORKFLOW.md](GIT_WORKFLOW.md)).

Not in the sprint: all P2, and P1 unless its gate passes early.

## Feasibility results (2026-12-16)

### Gate status
| # | Status | Evidence |
|---|---|---|
| G1 | **Partial** | Unmodified helper compiled and linked (0 errors, 11 warnings). Windows **Smart App Control blocks** `wgc-capture.exe` and all 7 upstream test programs, so "binary runs" is not met |
| G2, G3, G5 | **Not run** | blocked by the same policy |
| G4 | **Not run** | needs a code change (below) |
| G6 | **Not run** | baseline needs G1; rate-control control needs a code change (below) |

No recording, size or quality measurement exists yet.

### Test machine
HP Victus 15, i7-12650H, 16 GB, Intel UHD (drives the 1920x1080 display at 125%) + NVIDIA RTX 3050 Laptop, Windows 11 Home build 26300, Smart App Control **on**. Audio: Realtek speaker (non-default candidates: Bluetooth headset ANC-BT, Steam virtual speakers), Intel microphone array. Logitech C270 known but not connected.

### Build
| Item | Value |
|---|---|
| Source | `getopenscreen/openscreen` at `eb36b98b205b0b28e69935570f72267fd05b689c`, sparse checkout with MIT `LICENSE` and notices, unmodified, in git-ignored `.tmp/feasibility/openscreen` |
| Tools | VS Build Tools 2022 17.14 (MSVC 19.44.35230), Windows SDK 10.0.26100, bundled CMake 3.31.6 and Ninja 1.12.1; Node 24.16.0 |
| Locations | `D:\DevTools\VS2022BuildTools`, SDK in `D:\Windows Kits\10` |
| Disk used | about 1.2 GB on C:, 3.5 GB on D: |
| Configuration | Release, Ninja, x64, static CRT, upstream script |

```powershell
winget install --id Microsoft.VisualStudio.2022.BuildTools --exact --accept-source-agreements --accept-package-agreements --override "--quiet --wait --norestart --nocache --installPath D:\DevTools\VS2022BuildTools --path shared=D:\DevTools\VSShared --path cache=D:\DevTools\VSCache --add Microsoft.VisualStudio.Component.VC.Tools.x86.x64 --add Microsoft.VisualStudio.Component.Windows11SDK.26100 --add Microsoft.VisualStudio.Component.VC.CMake.Project"
```
```powershell
# in the OpenScreen checkout, with the bundled CMake and Ninja folders on PATH
node scripts/build-windows-wgc-helper.mjs
```
The script ends with `Error: spawn UNKNOWN` when it starts the first test. Running a binary directly gives "An Application Control policy has blocked this file"; Code Integrity event 3077, policy `{0283ac0f-fff1-49ae-ada1-8a933130cad6}`.

### Unblocking (founder decision)
Smart App Control has no per-app exception [SAC1]. Options: turn it off on the development PC (removes that protection for all programs; Microsoft says recent updates allow turning it on again where available [SAC1]); use another Windows PC without it (with a real GPU and audio devices); or sign the binaries with a trusted, paid certificate or signing service. Self-built unsigned helpers and installers will also be blocked for users who have it on.

### G4 changes needed (not made)
| File | Change |
|---|---|
| `main.cpp` `CaptureConfig`, `parseConfig` | new `systemAudioDeviceId` field |
| `main.cpp` around the `initializeSystemLoopback()` call (line 867) and the `audio-format` event | pass the id; report the device actually opened |
| `wasapi_loopback_capture.h/.cpp` `initializeSystemLoopback`, `initialize` | accept an id (today `GetDevice` is used only for microphones); require an active render endpoint; **fail, never fall back to the default** |
| `main.cpp` (new mode) | list render and capture endpoints with WASAPI ids |

One endpoint's loopback does not contain other endpoints' audio [MS1]. To verify: play different tones on two devices and record one; also a 16 kHz or mono headset format through the mixer. The silent-render keep-alive opens the default device only when system audio is off.

### G6 changes needed (not made)
Measuring size, hardware or software encoder, CPU/GPU and visual quality needs **no** change. Choosing and confirming rate control does:

| File | Change |
|---|---|
| `main.cpp` config and line 789 | accept bitrate, ceiling, mode and quality instead of the fixed 18/28/45 Mbps |
| `mf_encoder.h` `MFEncoderOptions` | carry those settings |
| `mf_encoder.cpp` `applyHardwareRateControl` (line 1687) and `encodingParameters` (line 1060) | quality or peak-constrained VBR. Some properties are refused after types are set, so they may have to go in `encodingParameters` |
| `mf_encoder.cpp` | read the mode back with `ICodecAPI::GetValue` and report it in `encoder-selection`; confirm from output bitrate; cover the software path |
