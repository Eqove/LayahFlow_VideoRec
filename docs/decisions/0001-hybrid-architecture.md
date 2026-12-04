# ADR 0001 — Hybrid architecture

- Status: **Proposed** (awaiting founder approval)
- Date: 2026-12-04

**Context.** Two-week Windows beta; audio reliability and file size matter most; MIT OpenScreen already has a working Windows capture helper that links only system libraries.

**Decision.** Own Electron + React + TypeScript app. Vendor `electron/native/wgc-capture` from OpenScreen at the v2.4.0 commit `eb36b98b205b0b28e69935570f72267fd05b689c` into `native/windows/capture-helper/`, keeping its MIT notice, and extend it. Do not copy its UI, branding or editor.

**Consequences.** Faster start; we own a C++ fork; upstream fixes are ported by hand.

**Revisit if.** Spikes S1 or S2 fail, or no C++ capacity. Evaluation: [TECH_STACK_EVALUATION.md](../architecture/TECH_STACK_EVALUATION.md).
