# Encoding and quality benchmarks

**No results yet.**

## Clips (scripted, 5 minutes each)
Static document with small text · code editor typing and scrolling · slide lecture with webcam · browser video / fast motion · video call grid.

## Matrix
Encoder (NVENC, Quick Sync, AMF, Microsoft software) × preset × 720p/1080p/original × 30/60. HEVC later against H.264.

## Record
File size, GB/hour, average and peak bitrate, rate-control mode actually seen, CPU, GPU, memory, dropped frames, keyframe interval.

## Quality
- Side-by-side at 100% zoom: 10 pt text, thin lines, coloured text, scrolling.
- Objective score (VMAF/SSIM) against a lossless reference, using ffmpeg as a **dev-only** tool.
- Listening check for speech and music.

## Acceptance (proposed)
Balanced: all 10 pt text legible; static clips well under the preset average; motion clip within the ceiling; CPU under 15% with hardware encoder. Compare size and legibility with OBS and OpenScreen defaults on the same clips before making any "smaller files" statement.

| Date | Machine | Encoder | Settings | Clip | MB/5 min | CPU % | Drops | Text OK? |
|---|---|---|---|---|---|---|---|---|
