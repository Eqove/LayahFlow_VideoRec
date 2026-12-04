# Functional test cases

Status values: Not run / Pass / Fail, with date, build and machine. **All are Not run.** IDs map to [V1_SCOPE.md](../product/V1_SCOPE.md).

| ID | Req | Steps | Expected |
|---|---|---|---|
| F01 | 01 | Record each display, mixed DPI | correct display, correct size |
| F02 | 02 | Record a window; move, resize, cover, minimise, close it | no other windows leak; behaviour as stated; close finalises |
| F03 | 03 | Record from default and non-default output device | only the chosen device's sound |
| F04 | 04 | Mute and unmute mid-recording | silent span matches; sync kept |
| F05 | 05 | Toggle webcam; start with camera busy | overlay toggles; recording continues with warning |
| F06 | 06 | Pause/resume 20 times | no lost footage; timer and duration exclude pauses |
| F07 | 07 | Drag toolbar; inspect output on Win11 and Win10 | toolbar never visible where supported; unsupported OS warns |
| F08 | 08 | Use shortcuts with another app focused; create a conflict | work; conflict reported |
| F09 | 09 | First run; choose D: and external drive; change; unwritable folder | respected; clear error |
| F10 | 10 | Fill drive to thresholds | warning, then clean stop, playable file |
| F11 | 11 | Stop recording | exactly one new MP4, plays in Windows Media Player and VLC |
| F12 | 13 | Disable hardware encoder | software fallback, shown to user |
| F13 | 14 | Each preset × resolution × FPS | output matches (ffprobe) |
| F14 | 15 | Enable a silent mic | warning within the threshold |
| F15 | 16 | Run test recording | playback works; temp file removed |
| F16 | 17 | Play, reveal, delete | delete asks, goes to Recycle Bin |
| F17 | 18 | Monitor network during a session | no requests |
| F18 | — | Sleep, lock, unplug monitor, switch user mid-recording | no data loss; reason reported |
| F19 | — | Keyboard-only and screen-reader pass | all controls usable |
| F20 | — | 3-hour recording | playable, drift under 100 ms, memory stable |

Recovery cases: [STORAGE_AND_RECOVERY_TESTS.md](STORAGE_AND_RECOVERY_TESTS.md).
