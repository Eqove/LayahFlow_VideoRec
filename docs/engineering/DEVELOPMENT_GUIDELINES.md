# Development guidelines

1. Local-first; no network calls, cloud services or paid APIs.
2. Recording reliability before UI polish.
3. Never delete or overwrite a user's recording without explicit confirmation.
4. No silent fallbacks: device, encoder or codec changes are reported.
5. Validate at boundaries (IPC, helper events, paths, config).
6. Add a dependency only when the platform cannot do it; check its licence first (no GPL).
7. Idle app: no polling beyond what the visible screen needs; no background service.
8. Every claim of "supported" has a test row with a date and machine.
9. TypeScript strict. Commit lockfile. Small commits; work on `betadev`; no force push.
10. Third-party code: keep notices, record origin commit.

## Git workflow (every task)
Check branch and status first. Work and commit on `betadev` only, push it, and open a PR to `main`. Never commit or push to `main`, never merge without the user's explicit approval, never force-push. Use the configured Git identity, with no AI author or co-author lines. Full steps: [GIT_WORKFLOW.md](GIT_WORKFLOW.md).

## Review and testing
- Each PR states what changed, what was tested (machine, date, result) and what was not.
- Review the diff before asking for merge. Capture, audio, encoding and storage changes need a hardware run.
- Non-trivial logic ships with a test ([TEST_STRATEGY.md](TEST_STRATEGY.md)).
- Update the affected document in the same PR.

## Toolchain (to install at implementation start, not now)
Node LTS, Visual Studio C++ Build Tools, Windows SDK, CMake, Ninja. Optional: ffprobe for test verification only (not shipped).
