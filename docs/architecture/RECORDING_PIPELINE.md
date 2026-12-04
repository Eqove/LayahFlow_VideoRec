# Recording pipeline

```mermaid
flowchart LR
  WGC[WGC frames] --> COMP[scale + webcam overlay] --> NV12 --> VENC[H.264 MFT] --> MUX[fragmented MP4 sink]
  LB[WASAPI loopback] --> MIX[clock-driven mixer] --> AAC[AAC MFT] --> MUX
  MIC[WASAPI mic] --> MIX
  CAM[Media Foundation camera] --> COMP
  MIX --> LV[level events]
```

## Session states
`idle → preparing → recording ⇄ paused → finalising → completed | failed`. Only main changes state, from helper events. Stop has a timeout; on timeout the process is killed and the fragmented file goes to recovery.

## Timing
- One monotonic clock. Audio advances by time, not by packet arrival, with silence where a source has nothing: loopback delivers no packets while nothing plays [OS2].
- Constant frame rate output, repeating the last frame when the screen is still.
- Pause removes the interval from both streams.

## Commands and events (to be specified in `src/shared`)
Request: `schemaVersion, source, video{width,height,fps,preset}, audio{system{deviceId}, mic{deviceId}}, webcam?, outputPath`.
Commands: `pause, resume, stop` (exist upstream); `mute-mic, unmute-mic, webcam on/off` (new).
Events: `ready, recording-started, encoder-selection, warning, error, recording-stopped` (upstream); `levels` about 10 Hz, `stats` (frames dropped, bytes written) (new).
Main validates every event; unknown events are logged, not trusted.

## Backpressure
If encoding falls behind, drop video frames and count them; never drop audio. Warn when drops exceed 2% over 10 s (proposal).
