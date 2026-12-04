# LayahFlow Capture — repository instructions

## Product
Local-first Windows screen recorder. **Your screen. Your audio. Your files.**
Principles: freedom (no watermark, account, cloud or time limit; no paid export), control (sources, devices, folder), reliability (audio diagnostics, recovery), efficiency (storage use is a core requirement), simplicity (a usable MP4, no editor step).

Status: planning. No application code exists.

## Technical direction
| Decision | State |
|---|---|
| Own Electron + React + TypeScript app, reusing OpenScreen's C++ capture helper (v2.4.0) | **Proposed**, not approved ([ADR 0001](docs/decisions/0001-hybrid-architecture.md)) |
| Fragmented MP4, H.264 + AAC | **Proposed** ([ADR 0002](docs/decisions/0002-container-and-codec.md)) |
| H.264 hardware encoding and quality-based encoding P0; HEVC P1; AV1 P2 | Founder decision |
| System audio, output and mic selection, signal monitoring, silence detection, test recording P0; application audio P1 | Founder decision |
| No backend, no network calls in V1 | Founder requirement |

Change a state to approved only when the user says so.

## Scope and constraints
- V1 is [docs/product/V1_SCOPE.md](docs/product/V1_SCOPE.md). **Do not implement anything unapproved**, and no P1/P2 work without being asked.
- Do not start the sprint without the user's go-ahead. Day 2 go/no-go is strict ([plan](docs/engineering/IMPLEMENTATION_PLAN.md)).
- Reliability before UI polish. Never delete or overwrite a recording without confirmation.
- No GPL code. Keep third-party notices. Do not vendor OpenScreen code until approved.
- Never claim a capability is verified unless it was tested.

## Documentation
- Update existing documents in place; do not add parallel reports. Index: [docs/README.md](docs/README.md).
- Update affected docs in the same PR as the change. Cite sources with IDs from `docs/research/SOURCES.md`, with dates.

## Git and PR workflow (mandatory)
1. Before any task: check current branch and status. If not on `betadev`, switch safely or create it.
2. Commit on `betadev` only. Never commit or push to `main`.
3. Every meaningful change, documentation included, goes through a PR from `betadev` to `main`.
4. Never merge without the user's explicit approval. Never force-push or rewrite remote history. Preserve commits and branches.
5. Use the configured Git identity. **Never add Claude or Anthropic as author or co-author**, no attribution trailers, no artificial contributors, no global Git config changes.

Details and current bootstrap state: [docs/engineering/GIT_WORKFLOW.md](docs/engineering/GIT_WORKFLOW.md).

## Testing and review
Follow [DEVELOPMENT_GUIDELINES.md](docs/engineering/DEVELOPMENT_GUIDELINES.md) and [TEST_STRATEGY.md](docs/engineering/TEST_STRATEGY.md). Review the diff before opening a PR; state what was and was not tested.
