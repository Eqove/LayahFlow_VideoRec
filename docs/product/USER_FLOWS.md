# User flows

## First run
1. Welcome (one screen, no account).
2. Choose recording folder; show free space; refuse unwritable folders.
3. Pick mic and output device; speak and play something; meters move.
4. Offer the 10-second test recording.

## Record
1. Main screen: source, audio, webcam, preset, folder, free space, "Capturing: …" summary.
2. Start → window hides, toolbar appears.
3. Pause/resume, mute, webcam toggle from toolbar or shortcuts.
4. Stop → "Saving…" → result card: file name, size, duration, Play, Show in folder.

## Test audio
Record 10 s → play back → shows peak level per source → "Heard both?" → if not, link to device choice. Test files go to a temp folder and are deleted when the dialog closes.

## Warnings during recording
| Event | Behaviour |
|---|---|
| Silent source | toolbar badge + message; recording continues |
| Device unplugged | continue with silence, badge, reselect |
| Low disk | warning, then stop and finalise at floor |
| Drive removed | stop, keep what was written, explain |
| Source window closed | stop and finalise |
| Sleep requested | block idle sleep while recording; on forced suspend, finalise on resume |

## Recovery on launch
Interrupted recording found → "A recording from <time> did not finish." → Recover (repair into a new file, original kept until the new one plays) / Show file / Later.

## Change folder
Settings → Change → pick → applies to new recordings; old files stay and the library says where they are.
