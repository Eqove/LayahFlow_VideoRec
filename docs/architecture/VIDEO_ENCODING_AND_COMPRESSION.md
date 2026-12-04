# Video encoding and compression

All numbers are **starting hypotheses** to be tuned with [ENCODING_AND_QUALITY_BENCHMARKS.md](../qa/ENCODING_AND_QUALITY_BENCHMARKS.md). No file-size claim may be published before that.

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

## Presets (1080p30 targets)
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
Post-recording re-compression, mid-recording codec or resolution changes, per-app bitrate heuristics. "Adaptive" in V1 means VBR/quality mode only.
