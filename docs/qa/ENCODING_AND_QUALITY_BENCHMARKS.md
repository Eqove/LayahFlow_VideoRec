# Encoding and quality benchmarks

**No results yet.**

## What to run
Content types, metrics and pass rule: [benchmark matrix](../architecture/VIDEO_ENCODING_AND_COMPRESSION.md#benchmark-matrix). Vary preset, 720p/1080p/original and 30/60 FPS. HEVC later against H.264.

Also record: GB/hour, peak bitrate, rate-control mode actually seen, memory, dropped frames, keyframe interval.

## Quality
- Side-by-side at 100% zoom: 10 pt text, thin lines, coloured text, scrolling.
- Objective score (VMAF/SSIM) against a lossless reference, using ffmpeg as a **dev-only** tool.
- Listening check for speech and music.

## Acceptance (proposed)
Balanced: all 10 pt text legible; static clips well under the preset average; motion clip within the ceiling; CPU under 15% with hardware encoder. Compare size and legibility with OBS and OpenScreen defaults on the same clips before making any "smaller files" statement.

| Date | Machine | Encoder | Settings | Content | MB/5 min | CPU % | GPU % | Drops | Text OK? | Plays/seeks? |
|---|---|---|---|---|---|---|---|---|---|---|
