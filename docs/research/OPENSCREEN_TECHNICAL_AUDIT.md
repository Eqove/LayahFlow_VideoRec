# OpenScreen technical audit

Read 2026-12-04 at commit `dcc56c7146358910b16f09a2d71a6f06309acbc0` over the GitHub API. **Nothing was cloned, built, run or copied into this repository.** Findings are from reading code and docs; the audit is partial (selected files, not a line-by-line review). Sources: [SOURCES.md](SOURCES.md).

## Project
- `getopenscreen/openscreen`, continuation of `siddharthvaddem/openscreen` [OS1, OS13]. MIT, copyright "Siddharth Vaddem" and "OpenScreen contributors" [OS1].
- About 8.8k stars, 87 open issues and PRs, latest release v2.4.0 (2026-11-23). Windows installers about 179 MB (x64) [OS1, OS12].
- It is a recorder **and** a demo-video editor with AI editing, captions and effects.

## Stack
Electron 41, React 18, TypeScript, Vite, Tailwind; C++ capture helper; Rust Direct3D 11 compositor addon; FFmpeg (LGPL shared build), whisper.cpp, ONNX Runtime [OS1, OS4].

## Windows recording pipeline [OS2, OS3]
- Separate C++ process `wgc-capture`: Windows Graphics Capture (a DXGI duplication path also exists), WASAPI, Media Foundation H.264 + AAC.
- Control: one JSON request, then `pause` / `resume` / `stop` on stdin; newline-delimited JSON events on stdout.
- Its CMake links **only Windows system libraries** (mf, mfplat, mfreadwrite, d3d11, dxgi, windowsapp, avrt, winmm, gdi32). No FFmpeg.
- Writes **fragmented MP4** (1 s minimum fragment), falling back to plain MP4 if the sink is unavailable.
- Audio: system loopback of the **default render endpoint** plus mic, mixed into one track on a clock-driven timeline with silence filling (WASAPI loopback sends nothing while nothing plays). An optional near-inaudible keep-alive tone works around headsets that power off.
- Webcam: Media Foundation, DirectShow fallback; burned into the main MP4 or written separately.
- Encoder: hardware MFT via `MF_READWRITE_ENABLE_HARDWARE_TRANSFORMS`, unconstrained VBR; target 18 Mbps (1080p), 28 (1440p), 45 (4K). Their docs measured hardware VBR at about 5x the bytes of the software encoder on an idle desktop (one machine).
- GPU zero-copy input path exists but is off by default after a field failure.
- Documented history of stop hangs (issues 34, 115, 252) handled with timeouts.

## What it does not do (from source inspection)
- No process-specific (application) audio.
- No choice of loopback output device (default endpoint only).
- No HEVC in the capture helper; export codec picker removed in favour of H.264 [OS14].
- No live level events from the helper; no mid-recording mic-mute or webcam-toggle command in the helper's stdin protocol (the app may handle some of this elsewhere; not verified).
- Disk space: a pre-start check at 500 MB [OS5]. We found no continuous monitoring on Windows.
- No region capture [OS7].

## Storage [OS5, OS9]
Default `userData/recordings` (under AppData on C:); user-changeable, saved atomically, switching refused mid-recording, old files not moved. Projects are separate `.openscreen` JSON documents.

## UI behaviour relevant to us [OS2]
Floating HUD with `setContentProtection`; disabled below Windows 11 build 22621 because their click-through window stops taking clicks, so the HUD can appear in recordings there. Stop leads into the editor.

## Requirements and a discrepancy
Install docs say Windows 10 1903+ [OS6]; the app's error text says WGC capture needs build 19041+ (`electron/ipc/handlers.ts`).

## Recovery
Fragmented MP4 limits crash loss to roughly the last fragment (by design; **not verified by us**). A long-export failure still leaves an unplayable partial file [OS8] (export path, not capture).

## Build
Needs Node 22, VS C++ Build Tools, Windows SDK, CMake, Ninja; full app also needs Rust, LLVM and pinned FFmpeg. The capture helper alone needs only the C++ toolchain (inferred from CMake; **must be proven in spike S1**).

## Licensing
- MIT allows commercial reuse and modification if the copyright and permission notice travel with copies. Keep their notice in `native/windows/` and in the shipped third-party notices.
- MIT grants no trademark rights: do not use the OpenScreen name, logo or design assets.
- Full-app dependencies carry their own terms: FFmpeg LGPL (dynamic-link and source-offer duties), whisper.cpp/ggml MIT, ONNX Runtime MIT, MediaPipe weights Apache-2.0, VC++ redistributables [OS4]. Taking only the capture helper avoids all of these (it links system libraries only).
- **Not audited:** per-file provenance inside the helper, npm transitive licences, patent position.

## Would it cut our two-week risk?
| Option | Verdict |
|---|---|
| Fork the whole app | Fast demo, but we would spend the sprint removing an editor/AI product, and the result is a rebrand. Rejected. |
| Reuse only `wgc-capture` (+ patterns for folder handling, device matching, HUD) | Yes, materially. WGC, loopback, mic, webcam, MF encode, pause, fragmented MP4 and stop hang handling already exist and are exercised by real users. |
| Ignore it | Rebuilding those in 10 days is the highest-risk path. |

Gaps we must add ourselves: loopback device selection, live level events, mic mute, webcam toggle, bitrate/quality control, continuous disk monitoring, recovery UI; later HEVC and process loopback. The helper is large (about 1,900 lines in `main.cpp`, 2,300 in the encoder), so modifying it needs C++ competence. Pin one commit; do not track upstream automatically.
