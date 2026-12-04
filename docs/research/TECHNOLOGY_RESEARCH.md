# Technology research

Accessed 2026-12-04; sources in [SOURCES.md](SOURCES.md). **Documented** means a page says so. **Prototype** means we must prove it.

## Capture
| Finding | Status |
|---|---|
| Windows.Graphics.Capture captures a display or window; cursor toggle from Windows 10 2004 [MS9] | Documented (search summary) |
| Border can be turned off with `IsBorderRequired` only on newer builds [MS9, OS3] | Documented; prototype per OS |
| `WDA_EXCLUDEFROMCAPTURE` hides own window from capture on Windows 10 2004+; older builds show it as `WDA_MONITOR`; not a security feature [MS4] | Documented; prototype with our toolbar |
| Electron `desktopCapturer` gives source lists and loopback audio [EL1] | Documented; not used for recording in the recommendation |
| `globalShortcut` registration fails silently if another app owns the key [EL2] | Documented; check the return value |

## Audio
| Finding | Status |
|---|---|
| Loopback captures the mix on a **render endpoint**, shared mode only; exclusive-mode streams are not captured [MS1] | Documented |
| Trusted drivers do not loop back DRM-protected content [MS1] | Documented |
| Process loopback includes/excludes a process tree, independent of endpoint; Microsoft lists minimum build **20348** [MS2, MS3] | Documented. OBS offers app audio from Windows 10 2004 [OBS2], so detect at runtime and test on Windows 10 |
| A target with no render streams yields silence, not an error [MS3] | Documented; must warn |
| Apps that play audio from a child or broker process may be missed [OBS8] | Reported; prototype with Chrome, Edge, Teams, Zoom |

## Encoding
| Finding | Status |
|---|---|
| Media Foundation H.264 encoder (Windows 7+), High profile from Windows 8 [MS5]; AAC-LC encoder: 16-bit 44.1/48 kHz, 96-192 kbps for stereo [MS8] | Documented |
| Microsoft's HEVC encoder: Windows 10+, Main profile, CBR or Quality only [MS6] | Documented; hardware MFT availability varies, prototype |
| Hardware MFTs expose NVENC, Quick Sync, AMF through drivers without vendor SDKs | General platform behaviour; prototype on each vendor |
| NVENC: H.264/HEVC; AV1 only on Ada and newer; concurrent-session cap on non-qualified GPUs [NV1] | Documented |
| Quality scales differ by vendor | Do not reuse one number across encoders |
| Fragmented MP4 sink: Windows 8+, needs seekable stream [MS7] | Documented; seek behaviour in players needs prototype |

## FFmpeg and libraries
- FFmpeg is LGPL 2.1+; enabling GPL parts such as libx264 makes the whole build GPL [FF1]. LGPL use needs dynamic linking, matching source and notices [FF1].
- libobs is GPL-2.0 and ShareX GPL-3.0 [LIC]: linking either would bind our product to GPL.

## Codec patents and playback
- H.264 and HEVC are patent-encumbered; pool terms changed recently [PL1, PL2] (secondary sources). Using OS or GPU-provided encoders may reduce exposure; **this is not established**. Get legal advice before any paid release.
- HEVC playback on Windows may need the HEVC Video Extensions, and browser support varies [HV1, HV2]. H.264 stays the default.
- AV1: needs recent hardware to encode efficiently [NV1]. Future only.

## Storage
Estimate: GB per hour ≈ total Mbps × 0.45. Node `fs.statfs` reports free space [OS5]. FAT32 external drives cap files at 4 GB (general filesystem limit), so detect the filesystem and warn.
