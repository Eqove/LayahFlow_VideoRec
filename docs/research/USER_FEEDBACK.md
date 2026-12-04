# User feedback

Accessed 2026-12-04. These are **individual reports**, not measured prevalence and not established facts. Coverage is thin: no Reddit threads surfaced and no users were interviewed.

| Signal | Source | What it suggests |
|---|---|---|
| Recorder captured only the microphone, not the other side or system sound | Microsoft Q&A [UF1] | Users confuse mic and system audio; show both as separate, live-metered sources |
| Per-app audio fails for apps that render audio in a subprocess (new Teams) | OBS issue [OBS8] | Per-app capture needs real testing; keep device loopback as the default |
| Per-app audio crackles after long sessions | OBS issues [OBS9] | Long-duration audio tests are mandatory |
| FFmpeg-device system audio fails | ShareX issues [SX3] | Use WASAPI directly, not virtual devices |
| Pause/resume lost earlier footage | ShareX issue [SX4] | Pause must never be able to discard data |
| Long export died, leaving an unplayable partial MP4 | OpenScreen #1726 [OS8] | Finalise during capture; never depend on a long export step |
| Asked to move storage off C:\ AppData | OpenScreen #1078 [OS9] (closed; a folder setting now exists) | Folder choice matters; ask at first run |
| Recording ended early on low disk with an unclear error (macOS) | OpenScreen #1496 [OS10] | Monitor disk during capture and say why a recording stopped |
| Wanted to delete large leftover project media | OpenScreen #1694 [OS11] | Show what takes space; delete only on explicit request |
| Files, exports and default folders are confusing and large | Founder (DemoCreator) | Primary hypothesis; reproduce and measure |

## Next step (before or during beta)
5 short interviews with people who record meetings or lectures: what broke last time, where the file went, how big it was, whether they verified audio before starting.
