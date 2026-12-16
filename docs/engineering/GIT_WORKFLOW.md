# Git workflow

Rules are mandatory for every task, documentation included.

## Branches
- `main`: protected target. Changes arrive only by merged PR.
- `betadev`: all development.

## Each task
```powershell
git status -sb
```
```powershell
git switch betadev
```
Fetch and bring in `origin/main` with a merge (no rebase of pushed commits). Then commit on `betadev`, push it, and open or update the PR to `main`.

## Rules
No commits or pushes to `main`. No merge without the user's explicit approval. No force-push. Preserve commits and branches. Configured identity only; no AI authors, co-authors or attribution trailers. No global Git config changes.

## History
`main` was bootstrapped on 2026-12-04 and Phase 0 reached it through PR #1. Before the first push, with the owner's approval, the first two commits were recreated to remove an AI co-author line; file contents were unchanged. The repository is public.

## Tooling
GitHub CLI is not installed on the development machine. Open PRs in the web UI, or install and sign in to `gh`.
