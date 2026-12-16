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

### What has passed and what has not
| Item | Status |
|---|---|
| Helper and test programs compile and link | **Passed** (0 errors, 11 warnings) |
| G1 "binary runs", 7 upstream unit tests | **Blocked** by Smart App Control |
| G2 display and window, G3 audio, G5 playback and recovery | **Blocked**, not run |
| Size, quality, CPU/GPU measurements (baseline G6), webcam | **Blocked**, not run |
| G4 output-device selection, G6 rate control | **Needs a code change** (below); not made |
| Harness parts: `analyze.mjs`, `playcheck.mjs` on a synthetic file; scenes; bundle; preflight refusal on this PC | **Checked**. These are not product tests |
| `record.mjs` and `run.ps1` end to end | **Not run** |

### Decision on the test environment
2026-12-16: the founder keeps Smart App Control on and does not approve disabling it on the primary PC. Execution tests wait for a chosen test environment. The bundle and steps are in [tests/manual/feasibility](../../tests/manual/feasibility/README.md).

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

### Blocking reason (Code Integrity log, confirmed)
| Field | Value |
|---|---|
| Log | `Microsoft-Windows-CodeIntegrity/Operational`, events 3077, 3033, 3118, 3089 |
| Policy | `VerifiedAndReputableDesktop` (Smart App Control), ID `{0283ac0f-fff1-49ae-ada1-8a933130cad6}` |
| Status | `0xC0E90002` (blocked by system integrity policy) |
| Signing level | required 2, validated 1 |
| Signature | none (`TotalSignatureCount=0`, publisher and issuer unknown); no established reputation let it run |

All 8 programs that were started were blocked (25 events of type 3077). `cursor-sampler.exe` was never started.

### Binaries (SHA-256, all `NotSigned`)
| File | Bytes | SHA-256 |
|---|---|---|
| `wgc-capture.exe` | 605696 | `ab44ffd2612e799de605400331167cbb9957cb4ebdee3ae8709859f34a485fdf` |
| `audio_sample_utils_test.exe` | 488960 | `2ff95dfe55216d6648536cc94c73b5ba27293caa1d23c82c0baccd8d08fd319a` |
| `cursor-sampler.exe` | 302080 | `20c84243af23a1216a52ddfef2bbf6b05225965a6ec99fd336d35cb6451be5fd` |
| `frame_slot_clock_test.exe` | 143872 | `8d19a0e79a263e64c119793df0184c7851835e1dff9fc23f1a865a361730c4d7` |
| `frame_visibility_test.exe` | 160256 | `f497d846ef7ec0083fb8c47981c44290be7dc21926131e9b2ba00ee10b8fe3b7` |
| `mf_encoder_color_test.exe` | 430080 | `ddfa9d5271bf1e57f86912414ca720f85e5becbafecd37ce64c60c6d3fa31808` |
| `webcam_format_test.exe` | 172032 | `cf9f278ffd330e6c0b47b6fe860186fd470fa54e58e752f2287fa7bab2974a76` |
| `webcam_preview_bitmap_test.exe` | 157696 | `e1d65b5c38f8880d766c20573cbf96bdfd6a6aead0349e19ec3407858dd791c9` |
| `webcam_snapshot_test.exe` | 155648 | `5bc8678e1f9a1a21e5230f833707e08545d742f0281fc22d868900de15d041b3` |

Compiler flags `/DWIN32 /D_WINDOWS /EHsc /O2 /Ob2 /DNDEBUG`, plus `/W4 /utf-8` per target, C++20, linker `/machine:x64`. `wgc-capture.exe` imports only Windows system libraries (no Visual C++ runtime), so the test PC needs no redistributable.

### Trusted code signing: minimum requirements
From Microsoft's pages, read 2026-12-16 [SAC2, CS1, AS1].
- A certificate from a provider Windows trusts; RSA or ECC [SAC2]. Self-signed certificates do not qualify (inferred from [SAC2, CS1]).
- Sign every binary we ship (helper, app, DLLs, installer). This is our reading of how the block behaves; verify on a signed build.

| Route | Cost | Conditions |
|---|---|---|
| Azure Artifact Signing | about US$9.99/month | **not offered in India**; organisations only in listed countries, individuals only US and Canada [AS1] |
| OV certificate | US$150-300/year [CS1] | private key on a hardware token or HSM; identity validation |
| EV certificate | US$400+/year [CS1] | no instant SmartScreen reputation since 2024 |
| Microsoft Store (MSIX) | listed as free [CS1] | Microsoft re-signs the package; covers releases, not local development builds. Whether the helper then runs is untested |
| SignPath Foundation | free [CS1] | open-source projects only; our licence is undecided |

SmartScreen warnings can still appear while a newly signed file gains reputation [CS1]. Signing also has to happen after every rebuild, so it is a slow way to do development testing.

### G4 changes needed (not made)
| File | Change |
|---|---|
| `main.cpp` `CaptureConfig`, `parseConfig` | new `systemAudioDeviceId` field |
| `main.cpp` around the `initializeSystemLoopback()` call (line 867) and the `audio-format` event | pass the id; report the device actually opened |
| `wasapi_loopback_capture.h/.cpp` `initializeSystemLoopback`, `initialize` | accept an id (today `GetDevice` is used only for microphones); require an active render endpoint; **fail, never fall back to the default** |
| `main.cpp` (new mode) | list render and capture endpoints with WASAPI ids |

Also found by reading the source (untested):
- **Surround outputs lose channels.** The mixer encodes stereo and, for sources with more than two channels, keeps only the first two (`audio_sample_utils.cpp` `readMappedChannel`), so a 5.1 centre channel would be dropped. Needs a proper downmix.
- **A lost device is silent.** `WasapiLoopbackCapture::captureLoop` stops on an error and only writes to stderr; the mixer keeps padding silence. Needs a `device-lost` event and reselection. The device watcher is diagnostic only and off by default.

One endpoint's loopback does not contain other endpoints' audio [MS1]. To verify: play different tones on two devices and record one; also a 16 kHz or mono headset format through the mixer. The silent-render keep-alive opens the default device only when system audio is off.

### G6 changes needed (not made)
Measuring size, hardware or software encoder, CPU/GPU and visual quality needs **no** change. Choosing and confirming rate control does:

| File | Change |
|---|---|
| `main.cpp` config and line 789 | accept bitrate, ceiling, mode and quality instead of the fixed 18/28/45 Mbps |
| `mf_encoder.h` `MFEncoderOptions` | carry those settings |
| `mf_encoder.cpp` `applyHardwareRateControl` (line 1687) and `encodingParameters` (line 1060) | quality or peak-constrained VBR. Some properties are refused after types are set, so they may have to go in `encodingParameters` |
| `mf_encoder.cpp` | (no `GetValue` or `IsSupported` calls exist today) read the mode back with `ICodecAPI::GetValue` and report it in `encoder-selection`; confirm from output bitrate; cover the software path |
