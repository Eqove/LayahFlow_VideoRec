# Implementation plan and two-week sprint

**Not started.** Begins only after approval of [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) blockers.

Assumptions: one full-time developer with Electron/TypeScript and working C++ (AI-assisted); 10 working days; test hardware with at least two GPU vendors. If C++ is not available, this plan is not realistic.

Proposed dates: **Mon 2026-12-07 to Fri 2026-12-18**.

## Day 2 go/no-go (strict)
Days 1-2 are verification only. Install the toolchain beforehand. Full implementation does not start until every item passes with recorded evidence.

| # | Must be shown | Pass evidence |
|---|---|---|
| G1 | Pinned helper builds from a clean checkout | build log, binary runs |
| G2 | Screen recording works (display and window) | files plus ffprobe output |
| G3 | System audio and microphone are captured | audible playback, both present |
| G4 | A chosen **non-default** output device can be captured | signal from that device only |
| G5 | MP4 plays and seeks; after killing the process it is playable or repairable | player checks, seconds lost |
| G6 | Encoding and file-size measurements exist | at least documents and fast-motion clips: MB/5 min, encoder, rate-control mode, CPU/GPU |

**If any item fails:** stop, write the result into this file, and put a revised architecture or date to the founder. Options: narrow the scope, extend the schedule, or the reduced browser-capture fallback in [TECH_STACK_EVALUATION.md](../architecture/TECH_STACK_EVALUATION.md). Do not continue on hope.

Alongside the gate: process-loopback spike for application audio (P1). It does not block the gate; decide by day 5.

## Schedule
| Day | Work | Exit check |
|---|---|---|
| 1 | G1-G3 | helper records from a script |
| 2 | G4-G6 | **go/no-go** |
| 3 | App scaffold, secure IPC, session state, journal, folder choice, source picker | record/stop from UI |
| 4 | Audio setup: devices, level events, meters, summary | meeting audio checked on a headset |
| 5 | Pause, mute, toolbar, capture exclusion, shortcuts, tray; app-audio decision | full control loop |
| 6 | Webcam burn-in and toggle; quality mode, presets, resolution, FPS, fallback | **feature check: apply cut order** |
| 7 | Disk monitoring, silence and device-loss warnings | fault cases pass |
| 8 | Recovery screen, test recording, minimal library | kill test passes |
| 9 | Installer, full benchmarks, compatibility matrix, 3-hour soak | **feature freeze** at day start |
| 10 | Fix, release checklist, beta build | go/no-go |

There is no buffer: scaffolding moved to day 3 to protect the gate, and the [audit](../research/OPENSCREEN_TECHNICAL_AUDIT.md) shows five helper changes. Webcam and rate control are the likeliest overruns; apply the cut order in [V1_SCOPE.md](../product/V1_SCOPE.md) at day 6. Slipping is better than shipping data loss. Each day's work reaches `main` only through a PR ([GIT_WORKFLOW.md](GIT_WORKFLOW.md)).

Not in the sprint: all P2, and P1 unless its gate passes early.
