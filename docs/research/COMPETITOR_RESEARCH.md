# Competitor research

Verified 2026-12-04. Source IDs: [SOURCES.md](SOURCES.md). Nothing here was tested hands-on: it is vendor documentation, source code and public issues. "Not stated" is not "not supported". Feature-by-feature table: [FEATURE_MATRIX.md](../product/FEATURE_MATRIX.md).

## OBS Studio (GPL-2.0, Windows/macOS/Linux)
- Free and open source [OBS1]. Per-application audio on Windows 10 2004+ and 11, labelled beta [OBS2].
- Hybrid MP4 (crash-recoverable, soft-remuxed on stop) is the default container from 32.0 [OBS3, OBS7]; H.264, H.265, AV1 [OBS3].
- NVENC, AMF, Quick Sync on Windows [OBS5]. Recording path is configurable [OBS4].
- Usability: built around scenes and sources, with an auto-configuration wizard [OBS6]. That it is harder for casual users is our **inference**; needs user testing.
- Reported: per-app capture misses audio rendered by a subprocess, including WebView2 apps such as new Teams [OBS8]; crackling reports in long per-app captures [OBS9].

## ShareX (GPL-3.0, Windows)
- Free, no account, no ads [SX1]. Screenshot-first tool with screen and GIF recording [SX1].
- Recording runs on FFmpeg with x264/x265/VP8/VP9/Xvid and NVENC/AMF/QSV [SX2].
- System audio appears to depend on a third-party DirectShow device (`virtual-audio-capturer`); users report failures [SX3]. Pause exists in source [SX2]; one issue reports lost footage after repeated pause/resume, closed as not planned [SX4]. Both are user reports, not verified by us.
- Webcam overlay, floating controls: unknown.

## Wondershare DemoCreator (Windows/macOS)
- Free trial: 5 minutes per recording, 1080p, 30 FPS, watermarked export [DC1]. A marketing page says "no watermark" [DC2]; the two conflict, hands-on check needed.
- Paid (page layout ambiguous): US$9.99/month, 29.99/quarter, 59.99/year, 79.99 perpetual [DC1].
- Screen, window, system audio, mic, camera, separate tracks [DC2, DC3]. F9 pause, F10 stop [DC3].
- Default save location reported under Documents on C: [DC4, old]. Whether it can be changed, and whether export is required for an MP4: **unverified**. The founder's experience (large project files plus exports) is a first-hand observation to reproduce.

## Loom (cloud service)
- Starter free: 25 videos, 5-minute recordings, 720p [LM1, LM2]; Business US$18/user/month [LM1]. Removing Loom branding is paid [LM1].
- System audio listed on Starter [LM1]; pause/resume [LM3].
- Windows desktop app records H.264 HLS, 30 FPS, AAC 48 kHz mono; downloads are MP4 [LM4]. Account and cloud hosting are the model.

## ScreenPal
- Free: 15 minutes per recording, no watermark, no account to record, local save (MP4/AVI/FLV/GIF) [SP1].
- **System audio is paid** [SP1, SP2]. Solo from US$4/month [SP2].

## Bandicam (Windows; separate Mac product)
- Current free version: 5-minute recordings, no watermark on raw recordings, watermark on edited exports [BC1]. Older releases: 10 minutes with watermark [BC1]. Commercial use needs a business licence [BC1]. About US$33.26 per PC [BC2].
- System audio, mic, per-window audio capture, pause hotkey, webcam, AV1/HEVC/H.264, MP4/AVI, option to exclude its own windows [BC2, BC3]. Output folder is configurable [BC4].

## Camtasia (Windows 10/11, macOS 14+)
- Subscription; US$ tiers about 39 / 179.88 / 249 / 599 per year [CT6]. Watermark on trial and Starter exports [CT1, CT6].
- System audio, camera, mic, up to 4K60 [CT2]. No hard recording limit; 4 hours or less recommended [CT4].
- Recordings are TREC files editable only in Camtasia Editor [CT3]; getting an MP4 therefore means exporting (inference). GPU encoding documented for export [CT5].

## OpenScreen
Closest to our brief. Full audit: [OPENSCREEN_TECHNICAL_AUDIT.md](OPENSCREEN_TECHNICAL_AUDIT.md).

## Conclusion
Free, watermark-free, unlimited, account-free local recording **already exists** (OBS, ShareX, OpenScreen). It is table stakes, not a differentiator. See [PAIN_POINTS_AND_OPPORTUNITIES.md](../product/PAIN_POINTS_AND_OPPORTUNITIES.md).

## Hands-on testing still needed
Install each product on Windows 11 and record the same 10-minute script: file size/hour at defaults, extra files left behind, default folder and changeability, free-tier watermark (DemoCreator), pause behaviour, meeting audio on a headset that is not the default device, toolbar visibility in output, behaviour when the process is killed.

**Research gap:** usability issues were searched only for OBS, ShareX, OpenScreen and (thinly) DemoCreator. None were investigated for Loom, ScreenPal, Bandicam or Camtasia, so no claim about their usability is made.
