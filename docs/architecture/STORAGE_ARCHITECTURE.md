# Storage and recovery

## Locations
| Data | Where |
|---|---|
| Recordings and in-progress files | the user's folder |
| Settings, session journal, logs | `%APPDATA%\LayahFlow Capture` |
| Test recordings | OS temp, deleted after the dialog |

## Write protocol
1. Pre-check: folder exists, writable (create a probe file), free space above floor, filesystem (warn on FAT32 4 GB limit, network share).
2. Journal entry written atomically (temp + rename): id, path, start, settings.
3. Helper writes fragmented MP4 to `<name>.recording.mp4` in the destination.
4. Stop: finalise, check it opens and has duration, rename to `<name>.mp4`, mark journal complete.
5. Any compatibility remux (if spike S3 shows fragmented files seek badly) writes a second file, verifies it, then replaces. It needs free space equal to the recording; if short, keep the fragmented file.

One finished file; the temporary name exists only while recording or awaiting recovery.

## Recovery
- On launch, journal entries not marked complete, and `*.recording.mp4` files in the folder, are offered for recovery.
- Recovery writes a new file and keeps the original until the new one is verified and the user agrees.
- Nothing is deleted automatically, including zero-length or unreadable files (they are listed).
- Missing drive: keep the journal entry and say which drive is needed.

Expected loss after a kill or power cut is about the last fragment (~1 s upstream) plus OS write cache. **Unverified**; see [STORAGE_AND_RECOVERY_TESTS.md](../qa/STORAGE_AND_RECOVERY_TESTS.md).

## Disk monitoring
Check free space every 5 s. Time left = free ÷ measured byte rate (estimate before start). Warn and stop thresholds: [PRODUCT_REQUIREMENTS.md](../product/PRODUCT_REQUIREMENTS.md). Stop early enough to finalise.

## Paths
Absolute paths only, validated in main; handle long paths, Unicode, spaces; never overwrite; warn if the folder is inside a cloud-sync directory (syncing a growing file is a risk).
