# Development guidelines

1. Local-first; no network calls, cloud services or paid APIs.
2. Recording reliability before UI polish.
3. Never delete or overwrite a user's recording without explicit confirmation.
4. No silent fallbacks: device, encoder or codec changes are reported.
5. Validate at boundaries (IPC, helper events, paths, config).
6. Add a dependency only when the platform cannot do it; check its licence first (no GPL).
7. Idle app: no polling beyond what the visible screen needs; no background service.
8. Every claim of "supported" has a test row with a date and machine.
9. TypeScript strict. Commit lockfile. Small commits; branch from `main`; no force push.
10. Third-party code: keep notices, record origin commit.

## Toolchain (to install at implementation start, not now)
Node LTS, Visual Studio C++ Build Tools, Windows SDK, CMake, Ninja. Optional: ffprobe for test verification only (not shipped).
