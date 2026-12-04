# Architecture overview

Status: **proposed**, pending approval ([ADR 0001](../decisions/0001-hybrid-architecture.md)).

```mermaid
flowchart LR
  UI["Renderer: React UI, toolbar"] -- typed IPC via preload --> M["Electron main: session state, settings, disk monitor, recovery, shortcuts, tray"]
  M -- "JSON request + stdin commands" --> H["capture-helper.exe (C++)"]
  H -- "NDJSON events: state, levels, warnings" --> M
  H --> F[("MP4 in user folder")]
  M --> S[("settings + session journal in AppData")]
```

## Responsibilities
| Part | Owns | Never does |
|---|---|---|
| Renderer | display, user intent | file system, process spawn, media bytes |
| Preload | narrow typed API | expose Node |
| Main | validation, folder, disk space, journal, helper lifecycle | encode |
| Helper | capture, mix, timing, encode, mux, levels | UI, network, deleting files |

The helper owns the media so that a UI hang or crash does not corrupt it. If main dies, the helper sees stdin close and finalises (**to build and verify**).

## Documents
[Tech stack](TECH_STACK_EVALUATION.md) · [Pipeline](RECORDING_PIPELINE.md) · [Audio](AUDIO_CAPTURE_ARCHITECTURE.md) · [Encoding](VIDEO_ENCODING_AND_COMPRESSION.md) · [Storage and recovery](STORAGE_ARCHITECTURE.md) · [Security and privacy](SECURITY_AND_PRIVACY.md)

## Assumptions (not verified)
1. The OpenScreen helper builds standalone with the C++ toolchain.
2. It can be extended for device choice, levels, mute and webcam toggle within the sprint.
3. Hardware MFTs on target machines honour a quality or VBR mode.
4. At least one developer can work in C++ and Media Foundation.
