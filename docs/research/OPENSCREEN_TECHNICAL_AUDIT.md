# OpenScreen technical audit

Inspected 2026-12-04: latest stable release **v2.4.0** (published 2026-11-23), commit **`eb36b98b205b0b28e69935570f72267fd05b689c`**. Line numbers refer to that commit.

**Method and limits.** Source read over HTTPS; nothing cloned, built, run, saved into or copied to this repository. Files under `src/`, `electron/` and `crates/` were pattern-searched and the relevant sections read. This is not a line-by-line review. "Not found" means the search found nothing, not proof of absence. **No behaviour below has been tested.** Update 2026-12-16: the helper compiles with MSVC and the Windows SDK alone but has not been run ([results](../engineering/IMPLEMENTATION_PLAN.md#feasibility-results-2026-12-16)).

## Project
- `getopenscreen/openscreen`, continuing `siddharthvaddem/openscreen` [OS1, OS13]. MIT [OS1].
- A recorder plus demo-video editor. Windows x64 installer about 179 MB [OS12].
- On 2026-12-04: about 8.8k stars, 87 open issues and PRs.

## Four layers — do not confuse them
| Layer | Location | Role on Windows |
|---|---|---|
| Complete application | all of the below | what a user experiences |
| Electron app | `electron/` (main), `src/` (React) | UI, device pickers, session control, paths, storage, tray, salvage, editor |
| Capture helper (C++) | `electron/native/wgc-capture/` | records: WGC, WASAPI, webcam, Media Foundation encode and mux |
| Compositor (Rust) | `crates/compositor*` | editor preview and **export** (FFmpeg). Not the recording path |

A capability can exist in one layer and not another.

## Verified claims

| Topic | Complete application | Where in source |
|---|---|---|
| Mic selection | Yes | `src/components/launch/LaunchWindow.tsx` `handleSelectMicDevice`; helper `wasapi_loopback_capture.cpp` `WasapiLoopbackCapture::initialize` (by id) and `resolveMicrophoneByName` |
| Mic on/off | **Before recording only.** `controlsLocked = recording \|\| saving` | `LaunchWindow.tsx:198`, `toggleMicrophone:1007` |
| Webcam on/off | **Before recording only**, same lock. The floating self-view can be hidden, which is not the recorded track | `LaunchWindow.tsx` `toggleWebcam:1028` |
| Pause/resume | Yes | `src/hooks/useScreenRecorder.ts` `togglePaused`; `electron/ipc/handlers.ts` writes `pause`/`resume` to helper stdin; `main.cpp:624-631` |
| Mid-recording mute or webcam toggle command | Not found in any layer; helper reads `stop`, `pause`, `resume` | `main.cpp:615-631` |
| Webcam output | The app sends `outputs.webcamPath`, so the webcam is written to a **separate `-webcam.mp4`** and composited in the editor. The helper can also burn it in when no path is given; the app does not use that | `handlers.ts:3153-3226`; `main.cpp:796` `writeSeparateWebcam` |
| Level monitoring | **Microphone only**, in the renderer with Web Audio, in device settings and the pre-record stage. No system-audio meter or helper level events found | `src/hooks/useAudioLevelMeter.ts`; `HudDeviceSettings.tsx:136`; `ai-edition/v4/RecStage.tsx:212` |
| Silence warning, test recording | Not found | — |
| System audio | Yes, **default render endpoint only** | `WasapiLoopbackCapture::initializeSystemLoopback` passes no device id |
| Output-device selection | Not found in any layer | request carries only `audio.system.enabled` (`useScreenRecorder.ts:1358`) |
| Application audio | Not found (no process-loopback activation) | search for `ActivateAudioInterfaceAsync`, `PROCESS_LOOPBACK` |
| H.264 | Recording: Media Foundation H.264 + AAC | `mf_encoder.cpp` `MFEncoder::initialize` |
| HEVC | **Not in recording.** The compositor can encode H.265 on export, but the UI sends `h264` only | `pipeline_windows.rs:1462` `ExportCodec::H265`; `ExportDialog.tsx:447-450` |
| Hardware encoding, recording | Requested from Media Foundation, with software fallback and a user preference | `mf_encoder.cpp:298`, `applyHardwareRateControl:1687`; `preferSoftwareEncoder` |
| Hardware encoding, export | `h264_amf` → `h264_nvenc` → `h264_qsv` → `h264_mf` → `libopenh264` | `pipeline_windows.rs:1455-1461` |
| Bitrate / quality control | **Hard-coded** by size: 18 Mbps (1080p), 28 (1440p), 45 (4K); unconstrained VBR on hardware. No bitrate read from the request; no quality mode found | `main.cpp:788-789`; `mf_encoder.cpp:1715` |
| Fragmented MP4 | Yes, with fallback to plain MP4; the helper reports which | `mf_encoder.cpp:356` `MFCreateFMPEG4MediaSink` |
| Recovery | On a **failed stop** the app keeps a fragmented file judged playable. A launch-time recovery screen for crashes was not found | `handlers.ts:861` `salvageNativeWindowsFragmentedCapture`; `electron/recording/nativeWindowsCaptureStop.ts` |
| Storage folder | Changeable; default `userData/recordings` | `electron/recording/recordingsDirManager.ts`, `recordingsLocationStore.ts` |
| Disk space | Checked **at start only**, 500 MB threshold | `diskSpaceCheck.ts` `recordingStorageProblem`; `handlers.ts:2430` |
| Shortcuts, tray | Global shortcut found only for opening the app; tray exists | `electron/globalShortcut.ts` `registerOpenAppShortcut`; `main.ts` `createTray` |
| Toolbar exclusion | `setContentProtection`; skipped below Windows build 22621 for the click-through HUD | `electron/windows.ts` `applyContentProtection` |

### Corrections to the Phase 0 version
1. Webcam is **not** burned in by the application; only the helper is capable of it.
2. The helper does not take a bitrate from the app; presets require helper changes.
3. HEVC exists in the compositor export path, though not offered to users.
4. A mic level meter and failed-stop salvage exist in the Electron layer.
5. Mic and webcam toggles are locked during recording.

## P0 change-impact table
**Reuse** = use largely as is · **Modify** = change reused code · **Build** = ours. "Helper" is the only code we propose to vendor ([ADR 0001](../decisions/0001-hybrid-architecture.md), proposed). Electron and React rows are patterns to learn from, not code to copy.

| P0 ([scope](../product/V1_SCOPE.md)) | Reuse | Modify (helper) | Build (our app) |
|---|---|---|---|
| 01 display capture | `wgc_session.cpp`, `monitor_utils.cpp` | — | source picker |
| 02 window capture | `WgcSession` window item | — | picker, close handling |
| 03 system audio + device | loopback capture, mixer | **take a render device id** | device list |
| 04 mic, mute | mic capture, name/id matching | **add mute commands** | UI |
| 05 webcam burned in, show/hide | `webcam_capture.cpp`, DirectShow fallback, inline composite | **omit `webcamPath`; add show/hide command** | UI |
| 06 pause/resume/stop | existing commands, stop timeouts | — | state machine |
| 07 toolbar | — | — | window with content protection |
| 08 shortcuts | — | — | recording shortcuts |
| 09 folder | — | — | settings, first run (pattern: `recordingsDirManager`) |
| 10 disk monitoring | — | optionally report bytes written | continuous monitor, auto-stop |
| 11 single MP4 | muxer | — | naming, finalise check |
| 12 recovery | fragmented sink | maybe finalise on stdin close (**unverified**) | journal, recovery screen |
| 13 H.264 hardware + fallback | `MFEncoder` | report encoder in use | probe, display |
| 14, 19 presets, size, FPS, quality | scaling, FPS parameter | **accept bitrate/quality settings; quality mode** | preset UI |
| 15 meters, silence, summary | mixer | **emit per-source level events** | meters, warnings |
| 16 test recording | same pipeline | — | dialog, playback |
| 17 library | — | — | folder listing |
| 18 no watermark/network | — | — | nothing to add; verify |

Five helper changes carry the risk: device id, level events, mute, webcam toggle, rate control.

## Build, licensing, reuse verdict
- The helper's CMake links only Windows system libraries. It should need only MSVC, Windows SDK, CMake and Ninja — **inferred; Day 1-2 gate**.
- Install docs say Windows 10 1903+ [OS6]; the app's error text requires build 19041+.
- MIT: keep the copyright and permission notice. No trademark rights: do not use the name, logo or design.
- The full app adds FFmpeg (LGPL), whisper.cpp, ONNX Runtime, model weights and VC++ redistributables, each with its own terms [OS4]. The helper alone avoids these.
- Not audited: per-file provenance, npm transitive licences, patents.
- Verdict: reusing the helper should materially cut risk compared with writing capture from scratch. Forking the whole app is rejected. `main.cpp` (about 1,900 lines) and `mf_encoder.cpp` (about 2,300) need real C++ skill. Pin the v2.4.0 commit.
