# ADR 0002 — Fragmented MP4, H.264 + AAC

- Status: **Proposed**
- Date: 2026-12-04

**Decision.** Write fragmented MP4 during capture and publish it as the final `.mp4`; H.264 default, HEVC optional later.

**Why.** Survives interruption without an export step; broadest playback.

**Open.** Seeking/editor compatibility of fragmented MP4 (spike S3). If poor, add a verified stream-copy remux after stop, as OBS does with its soft remux. MKV rejected for V1: weaker out-of-box playback.
