# Product requirements (V1)

Priorities and IDs: [V1_SCOPE.md](V1_SCOPE.md). Thresholds marked * are proposals to tune.

## Platform
- Windows 11 is the primary target; Windows 10 2004 (19041)+ best effort. x64 only.
- Works offline. Standard user rights; no admin needed to record.

## Capture (P0-01, 02, 05)
- User picks a display or window from thumbnails.
- If the captured window closes or the display disconnects: stop and finalise, say why.
- Minimised window: tell the user frames may freeze (behaviour to be verified).
- Protected video may record black; documented, not worked around.

## Audio (P0-03, 04, 15, 16)
- Separate toggles for system audio and microphone, each with a device list and live meter **before and during** recording.
- Summary line before start, for example: "Capturing: all sounds from Speakers (Realtek) + Microphone (USB)".
- Warn if an enabled source stays below -60 dBFS* for 10 s*. For system audio word it as "no sound detected yet".
- Device removed: keep recording, fill silence, show a persistent warning, offer reselect. Never switch silently.
- Never claim that all audio can be captured.

## Controls (P0-06, 07, 08)
- Toolbar: record state, timer, pause, stop, mic mute, webcam toggle, warning indicator. Draggable; position remembered.
- Default shortcuts*: Ctrl+Shift+R start/stop, Ctrl+Shift+P pause, Ctrl+Shift+M mute. Remappable is P1.
- Tray icon can always stop a recording.

## Storage (P0-09, 10, 11, 17)
- First run requires choosing a folder (a suggestion is prefilled, never silently used).
- Folder cannot change during a recording. Existing files are never moved.
- Filename: `LayahFlow_YYYY-MM-DD_HH-mm-ss.mp4`; never overwrite.
- Show free space and estimated hours at the current preset.
- Warn below 5 GB* or 15 minutes* remaining; stop and finalise below 1 GB*.
- The app never deletes a recording except on an explicit confirmed user action (to Recycle Bin).

## Reliability (P0-12)
- A crash, kill or power loss should lose at most the last few seconds* (to be verified).
- On launch, detect interrupted recordings and offer recover / show / keep.

## Encoding (P0-13, 14)
- See [VIDEO_ENCODING_AND_COMPRESSION.md](../architecture/VIDEO_ENCODING_AND_COMPRESSION.md).
- Show estimated GB/hour next to each preset, labelled as an estimate and based on measured recordings once available.

## Non-functional*
- Recording 1080p30 on a mid-range laptop with hardware encoder: CPU under 15%, memory under 500 MB, dropped frames under 0.5%.
- 3-hour recording completes with audio/video drift under 100 ms.
- Controls keyboard-accessible, labelled for screen readers, state not shown by colour alone.

## Beta acceptance
All P0 tests in [FUNCTIONAL_TEST_CASES.md](../qa/FUNCTIONAL_TEST_CASES.md) pass on at least two machines with different GPU vendors; no known data-loss bug.
