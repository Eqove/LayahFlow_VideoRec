# Feature matrix

Verified **2026-12-04**, **Windows** unless noted. Documentation and source reading only; **nothing was hands-on tested**. Source IDs: [SOURCES.md](../research/SOURCES.md).

Legend: **Y** supported · **P** partial or restricted · **N** not supported (only where a source shows it) · **?** unknown/not verified (does not mean no) · **(i)** inferred.

Columns: OBS · SX ShareX · OS OpenScreen 2.4.0 · DC DemoCreator · LM Loom · SP ScreenPal · BC Bandicam · CT Camtasia · **LF** LayahFlow *proposed* (nothing is built).

| Feature | OBS | SX | OS | DC | LM | SP | BC | CT | **LF** |
|---|---|---|---|---|---|---|---|---|---|
| Free local recording | Y | Y | Y | P 5 min | P 5 min, 25 videos | P 15 min | P 5 min | P trial | **P0** |
| No watermark (free) | Y(i) | Y(i) | Y | P conflict | P branding | Y | P raw only | N | **P0** |
| No duration limit (free) | Y(i) | Y(i) | Y(i) | N | N | N | N | ? trial | **P0** |
| No account | Y(i) | Y | Y | ? | N | Y | ? | ? | **P0** |
| Full-screen capture | Y | Y | Y | Y | Y | Y | Y | Y | **P0** |
| Window capture | Y | P | Y | Y | ? | Y | Y | ? | **P0** |
| System audio | Y | P 3rd-party device | Y default device only | Y | Y | P paid | Y | Y | **P0** |
| Choose loopback output device | Y(i) | ? | N | ? | ? | ? | Y | ? | **P0** |
| Application-specific audio | P beta, Win10 2004+ | ? | N | ? | ? | ? | P per window | ? | **P1** |
| Mic selection | Y | ? | Y with meter | Y | ? | Y(i) | Y | Y | **P0** |
| Live level meters | Y(i) | ? | P mic | ? | ? | ? | ? | ? | **P0** system+mic |
| No-signal warning | ? | ? | ? | ? | ? | ? | ? | ? | **P0** |
| Built-in short audio test | ? | ? | ? | ? | ? | ? | ? | ? | **P0** |
| Webcam overlay | Y | ? | Y separate file, editor composite | Y | Y | Y | Y | Y | **P0** |
| Floating compact controls | P docks | ? | Y | ? | P camera bubble | ? | ? | ? | **P0** |
| Controls excluded from capture | ? | ? | P Win11 22H2+ | ? | ? | ? | Y exclude option | ? | **P0** Win10 2004+ |
| Pause/resume | ? | P issue reported | Y | Y F9 | Y | ? | Y hotkey | ? | **P0** |
| Global shortcuts | ? | Y(i) | P open-app only found | Y F9/F10 | Y | ? | Y | ? | **P0** |
| MP4 without editor/export step | Y | Y(i) | P editor opens | ? | N cloud/HLS | ? | Y(i) | N TREC (i) | **P0** |
| Crash-resilient container | Y hybrid MP4 | ? | Y fMP4 | ? | ? | ? | ? | ? | **P0** |
| Recovery UI for interrupted files | ? | ? | P failed-stop salvage | ? | ? | ? | ? | ? | **P0** |
| Choose output folder | Y | ? | Y | ? | N cloud (i) | ? | Y | ? | **P0** at first run |
| Free space shown / monitored | ? | ? | P 500 MB pre-check | ? | ? | ? | ? | ? | **P0** continuous |
| H.264 | Y | Y | Y | ? | Y | Y(i) MP4 | Y | ? | **P0** |
| HEVC | Y | Y | N | ? | ? | ? | Y | ? | **P1** |
| AV1 | Y | ? | ? | ? | ? | ? | Y | ? | **P2** |
| Hardware encoding | Y | Y | Y | ? | ? | ? | P depends on codec | P export | **P0** |
| Quality presets / size estimate | P settings | P | ? | ? | ? | P high/normal/low | P quality % | ? | **P0** with estimate |
| 720p/1080p/original | Y(i) | ? | ? | P 1080p free | P 720p free | Y | Y | ? | **P0** |
| 30/60 FPS | Y(i) | Y(i) | ? | P 30 free | P 30 | ? | Y | Y | **P0** |
| Recording library | ? | P history (i) | Y projects | ? | Y cloud | Y(i) | ? | Y media bin | **P0** minimal |
| Cloud required | N(i) | N(i) | N(i) | N optional | Y | N optional | N(i) | N(i) | **none** |
| Platforms | Win/mac/Linux | Win | Win/mac/Linux | Win/mac/web | Win/mac/mobile | Win/mac/mobile/Chromebook | Win, mac separate | Win/mac | **Win** |

"N" in the "cloud required" row means cloud is **not** required.

## Evidence by feature
All verified 2026-12-04. IDs resolve to URLs in [SOURCES.md](../research/SOURCES.md). A product with no ID in a row has either "?" or an "(i)" inference there. **LF** cells are proposals with no external source.

| Feature | Sources |
|---|---|
| Free recording, duration limit | OBS1, SX1, OS1, DC1, LM1, LM2, SP1, BC1, CT1, CT4 |
| Watermark | OS1, DC1, DC2, LM1, SP1, BC1, CT1, CT6 |
| Account | SX1, OS1, LM1, SP1 |
| Screen and window capture | OBS6, SX1, OS7, DC2, DC3, LM1, SP1, BC2, CT2 |
| System audio and output device | OBS6, SX3, OS3, DC2, LM1, SP1, SP2, BC3, CT2 |
| Application audio | OBS2, OS3, BC2 |
| Microphone, meters | OBS6, OS7, DC3, BC3, CT2 |
| Webcam | OBS1, OS2, DC2, LM1, SP1, BC3, CT2 |
| Floating controls, capture exclusion | OBS1, OS2, LM3, BC3 |
| Pause/resume, shortcuts | SX2, SX4, OS7, DC3, LM3, BC3 |
| Export requirement, containers | OBS3, OBS4, OS2, DC3, LM4, SP1, BC3, CT3 |
| Recovery | OBS3, OS2 |
| Output folder, disk space | OBS4, OS5, BC4 |
| Codecs, hardware encoding | OBS3, OBS5, SX2, OS3, OS14, LM4, BC3, CT5 |
| Presets, resolution, FPS | OBS6, DC1, LM1, LM4, SP1, BC3, CT2 |
| Library, cloud | OS7, LM1, LM2, SP1, CT3 |
| Platforms | OBS1, SX1, OS6, DC2, LM1, SP1, SP2, BC2, CT1 |

## What the matrix says
- Price, watermark, account and duration freedom are **not** unique (OBS, ShareX, OpenScreen).
- Possible openings: audio assurance (device choice + meters + silence warning + test), storage visibility and monitoring, direct MP4 with a recovery screen, compact defaults. Several of these cells are **?**, so confirm by hands-on testing before claiming any of them as unique.
