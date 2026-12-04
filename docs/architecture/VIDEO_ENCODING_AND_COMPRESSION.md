# Video encoding and compression

**Storage efficiency is a core product requirement**, not a later optimisation. All numbers here are **provisional**: preset values are not locked until measured on real recordings, and calculations alone do not validate them. No file-size claim may be published before that.

| Item | Priority |
|---|---|
| H.264 hardware encoding (software fallback) | **P0** |
| Quality-based encoding | **P0** |
| HEVC | P1 |
| AV1 | P2 |

## Codec policy
- **H.264 High** is the default: widest playback.
- **HEVC** (P1): offer only if a hardware HEVC encoder passes a probe recording; warn that playback may need extensions [HV1, HV2]. Do not promise "smaller"; measure at equal quality.
- **AV1**: P2.
- Audio: AAC-LC 48 kHz stereo, 128 kbps default (MF encoder offers 96-192 [MS8]).

## Encoder selection
Probe at startup and record 1 s: hardware MFT (NVENC / Quick Sync / AMF through the driver) → Microsoft software H.264. Show which one is in use. On hardware failure before the first frame, fall back; after it, finalise and report. A copy path that works on one GPU may fail on another: keep the CPU copy path as default until proven [OS2].

## Rate control
Screen content is often static, so a fixed bitrate wastes space; upstream measured hardware CBR spending 16.9 Mbps against 1.95 Mbps for VBR on a still desktop (one machine) [OS2].
1. Preferred: quality-based mode where the encoder honours it (CQP/ICQ/CQ equivalents via Media Foundation), with a bitrate ceiling.
2. Fallback: VBR with the mean below.
CRF is an x264/x265 concept and is not available here. Verify the actual mode from output bitrate, not from the API's success code.

Quality-based encoding is P0. The reused helper currently hard-codes bitrate and uses unconstrained VBR ([audit](../research/OPENSCREEN_TECHNICAL_AUDIT.md)), so this is new work. If a GPU does not honour a quality mode, use capped VBR on that machine, report which mode is active, and record it in the benchmarks.

## Presets (provisional, 1080p30)
GB/hour below is arithmetic from the targets, not a measurement.
| Preset | Video avg (Mbps) | Ceiling | Estimated GB/hour incl. audio |
|---|---|---|---|
| Compact | 2.5 | 5 | ~1.2 |
| Balanced (default) | 5 | 10 | ~2.3 |
| High | 10 | 20 | ~4.6 |

720p: about 0.6× these. 1440p about 1.7×, 4K about 3× (original resolution). 60 FPS about 1.5×. Static content should land far below the average; fast motion may hit the ceiling. For comparison, OpenScreen targets 18 Mbps at 1080p (about 8 GB/hour if fully spent) [OS3].

## Protecting quality
- Never upscale. Prefer original resolution for text-heavy content; downscaling blurs small text more than a lower bitrate does (verify).
- Keyframe every 2 s (seek and recovery).
- BT.709 with correct range tagging; check colour against the source.
- Even dimensions; handle odd-sized windows and mid-recording window resize by letterboxing into the starting size.

## Not doing
Post-recording re-compression, mid-recording codec or resolution changes, per-app bitrate heuristics. "Adaptive" in V1 means quality/VBR mode only.

## Benchmark matrix
Each content type is a scripted 5-minute recording. Run per encoder (NVENC, Quick Sync, AMF, Microsoft software) and preset. Log runs in [ENCODING_AND_QUALITY_BENCHMARKS.md](../qa/ENCODING_AND_QUALITY_BENCHMARKS.md).

| Content | File size | Text clarity | Visual quality | CPU / GPU | Playback |
|---|---|---|---|---|---|
| 1. Documents, small text | MB/5 min | 10 pt legible at 100% | colour fringes, blur | average % | all players below |
| 2. Code editor | MB/5 min | thin glyphs and coloured syntax | scrolling smear | average % | all |
| 3. PowerPoint | MB/5 min | slide text, fine lines | transitions | average % | all |
| 4. Scrolling website | MB/5 min | legible while and after scrolling | judder, blocking | average % | all |
| 5. Webcam overlay on slides | MB/5 min | slide text unaffected | face detail, noise | average % | all |
| 6. Fast motion video | MB/5 min | captions legible | blocking, banding | average % and drops | all |

Players: Windows Media Player, VLC, Chrome, Edge, plus seeking in each. Quality: side-by-side viewing, and VMAF or SSIM against a lossless reference where practical.

**To lock a preset:** every content type passes legibility and playback on at least two GPU vendors, and its measured MB/5 min is recorded.
