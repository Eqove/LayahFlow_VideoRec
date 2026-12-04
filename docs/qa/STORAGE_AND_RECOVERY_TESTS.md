# Storage and recovery tests

**All Not run.**

| ID | Action during recording | Expected |
|---|---|---|
| R01 | Kill UI/main process | helper finalises, or file recoverable at next launch |
| R02 | Kill capture helper | UI reports; file recoverable |
| R03 | Power off / hard reset | recoverable; measure seconds lost |
| R04 | Fill the disk | stops before full; playable |
| R05 | Disk filled by another program suddenly | no crash; recoverable |
| R06 | Unplug external drive | clear message; recoverable when reconnected |
| R07 | Make folder read-only / delete folder | clear error; no silent redirect |
| R08 | Stop hangs (injected) | timeout, kill, recovery |
| R09 | Kill during finalise or remux | original intact |
| R10 | FAT32 target past 4 GB | warned beforehand; no corruption |
| R11 | Cloud-synced or network folder | warning; behaviour recorded |
| R12 | Same-second filenames, Unicode and long paths | no overwrite |
| R13 | Corrupt journal / settings file | app starts; files still found |
| R14 | Recovery itself fails | original kept; user told |

For each recovered file check: opens, duration, seeking, audio present, in sync.
