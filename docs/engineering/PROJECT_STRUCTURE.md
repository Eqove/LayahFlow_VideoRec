# Project structure

```
CLAUDE.md                   standing instructions for AI-assisted work
docs/                       source of truth (tracked)
src/main/                   Electron main: state, storage, helper lifecycle
src/preload/                typed bridge
src/renderer/               React UI and toolbar
src/shared/                 types and the helper protocol
native/windows/capture-helper/  C++ helper (vendored later, see ADR 0001)
tests/unit|integration|manual/
tests/fixtures/             small, intentionally tracked samples
```
Each folder holds a short README until code arrives. `package.json`, lockfile, `scripts/`, `assets/` and `packaging/` are created when first needed. There is no backend.
