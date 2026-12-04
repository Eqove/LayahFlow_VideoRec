# Implementation plan and two-week sprint

**Not started.** Begins only after approval of [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) blockers.

Assumptions: one full-time developer with Electron/TypeScript and working C++ (AI-assisted); 10 working days; test hardware with at least two GPU vendors. If C++ is not available, this plan is not realistic.

Proposed dates: **Mon 2026-12-07 to Fri 2026-12-18**.

## Spikes (throwaway where possible)
| ID | Question | Day | Fail means |
|---|---|---|---|
| S1 | Does the pinned helper build alone and record screen + system + mic? | 1 | replan |
| S2 | Can we add loopback device choice and level events? | 2 | replan scope/date |
| S3 | Kill mid-recording: is the file playable and seekable? Repair method? | 2-3 | add remux/repair |
| S4 | Process loopback with meeting apps and browsers | 2 | defer app audio |

## Schedule
| Day | Work | Exit check |
|---|---|---|
| 1 | Scaffold app, secure IPC, S1 | helper records from a script |
| 2 | S2, S4; start S3 | **go/no-go on architecture** |
| 3 | Session state machine, journal, folder choice, source picker | record/stop from UI |
| 4 | Audio setup screen: devices, meters, summary | meeting audio verified on a headset |
| 5 | Pause, mute, toolbar, capture exclusion, shortcuts, tray; S4 decision | full control loop |
| 6 | Webcam; presets, resolution, FPS, encoder fallback | **feature check: apply cut order** |
| 7 | Disk monitoring, silence and device-loss warnings | fault cases pass |
| 8 | Recovery screen, test recording, minimal library | kill test passes |
| 9 | Installer, benchmarks, compatibility matrix, 3-hour soak | **feature freeze** at day start |
| 10 | Fix, release checklist, beta build | go/no-go |

There is little buffer. Webcam changes and the helper's size are the likeliest overruns; follow the cut order in [V1_SCOPE.md](../product/V1_SCOPE.md) at day 6. Slipping a week is better than shipping data loss.

Not in the sprint: all P2, and P1 unless its gate passes early.
