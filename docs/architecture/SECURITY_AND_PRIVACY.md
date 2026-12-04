# Security and privacy

## Privacy
- Recordings stay on the machine. V1 makes **no network requests**: no account, telemetry, crash upload or auto-update.
- Logs hold no window titles, file contents or audio; user can open and delete them. Diagnostics are exported only by the user.
- Visible recording indicator (toolbar + tray) at all times. No hidden or silent recording mode.
- Recording other people may require notice or consent depending on place and organisation [CON]; show a one-time reminder. Not legal advice.
- The toolbar's capture exclusion is not a security feature [MS4].

## Electron hardening
`contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`; strict CSP; load only bundled files; block navigation and new windows; validate every IPC argument and sender in main; keep Electron current.

## Native helper
Spawn by absolute path with no shell; pass JSON, never command strings; validate output path; run as the user; no listening sockets.

## Supply chain and secrets
Lockfile committed; few dependencies; ship third-party notices (OpenScreen MIT, Electron/Chromium). No secrets are needed, so there is no `.env`. Signing certificates never enter the repository.
