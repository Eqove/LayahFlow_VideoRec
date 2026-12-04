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

## Bootstrap (state on 2026-12-04)
The GitHub repository has **no commits**, so there is no `main` and no PR can be opened. Nothing has been pushed. Pushing `betadev` first would make it the default branch.

**Recommended:** the owner creates `main` on GitHub (add an initial README in the web UI). Then, on `betadev`:
```powershell
git fetch origin
```
```powershell
git merge origin/main --allow-unrelated-histories
```
Resolve the README by keeping the project's version, push `betadev`, open the PR. Everything is then reviewed, with no history rewritten. The merge is needed because the two histories share no commit.

**Alternative:** the owner personally pushes the Phase 0 commit as the first `main` (`git push origin 96b51e3:refs/heads/main`). Simpler, but Phase 0 reaches `main` without a PR.

## Before the first push
Commit `96b51e3` carries a `Co-Authored-By: Claude` line, created before this rule. Pushing it as is would publish Claude as a co-author. Rewording it is possible only while unpushed, changes the hashes of it and later commits, and needs the owner's explicit approval.

Also note the repository is public.

## Tooling
GitHub CLI is not installed on the development machine. Open PRs in the web UI, or install and sign in to `gh`.
