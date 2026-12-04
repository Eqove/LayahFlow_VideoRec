# Tech stack evaluation

## Approach
Scores: 5 best. Judgements from research, not measurement.

| Criterion | A. Own capture engine | B. Adapt a whole open-source app | C. Hybrid: reuse capture component, own product |
|---|---|---|---|
| Two-week feasibility | 1 | 3 | 4 |
| Reliability at beta | 2 | 4 (editor adds surface) | 4 |
| Maintainability | 4 (if done well) | 1 (large, fast-moving upstream) | 3 (a fork of one component) |
| Licensing | 5 | 2-3 (MIT app, many bundled terms; OBS/ShareX are GPL) | 4 (MIT notice only) |
| Performance | 3 | 3 | 4 |
| Product distinctness | 5 | 1 | 5 |
| Release risk | very high | medium-high | medium |

**Recommendation: C.** Our own Electron/React/TypeScript app, plus a vendored, pinned and modified copy of OpenScreen's MIT `wgc-capture` C++ helper. Fallback if spike S1/S2 fails: Chromium `getDisplayMedia` + `MediaRecorder` for a much reduced beta (worse control over encoding, containers and devices), or move the date.

## Components
| Choice | Proposed | Alternatives and why not now |
|---|---|---|
| Shell | Electron | Tauri (smaller, but new toolchain and WebView2 variation), WinUI/.NET (good native fit, no reuse of the Electron helper pattern). Cost: Electron is large in size and memory |
| UI | React + TypeScript + Tailwind | — |
| Capture | Windows.Graphics.Capture in the helper | desktopCapturer (less control) |
| Audio | WASAPI loopback + capture; process loopback later | virtual audio devices (fragile) |
| Encode/mux | Media Foundation (OS and GPU encoders) | FFmpeg sidecar (no native WASAPI loopback input in our research, distribution duties; x264 is GPL), libobs (GPL-2.0) |
| Settings | one JSON file, atomic write | database: not needed |
| Library | read the folder | index database: not needed |
| Packaging | electron-builder NSIS | MSIX/Store later |
| Tests | Vitest for TypeScript; helper scripts on real hardware; manual matrix | — |
| Remux/repair tool | Media Foundation stream copy first | bundle LGPL FFmpeg only if MF cannot repair (spike S3) |

Versions are chosen and pinned at implementation start, not now.
