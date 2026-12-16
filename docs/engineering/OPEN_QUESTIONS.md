# Open questions

## Blockers before implementation
0. **Which test environment?** Smart App Control blocks the unsigned helper and stays on for the primary PC. Another Windows PC, or a signing certificate? ([results](IMPLEMENTATION_PLAN.md#feasibility-results-2026-12-16))
1. Approve the hybrid architecture ([ADR 0001](../decisions/0001-hybrid-architecture.md))?
2. Who builds it, and is C++ capacity available? What are the new dates?
3. ~~HEVC and application audio as P1?~~ Resolved in Phase 0.1: both P1.
4. Minimum Windows: 11 only, or 10 2004+ as best effort?
5. What test hardware (GPU vendors, headsets, webcam)?

## Publishing
6. The documents, including roadmap and monetisation, are now in the **public** repository. Should any be moved?
7. Which licence for LayahFlow Capture (proprietary, MIT, other)? No LICENSE file yet, so default copyright applies.

## Before release
8. Code-signing certificate? (now also affects development, see 0)
9. Product name check ("Capture" is generic) and icon.
10. Legal view on H.264/HEVC patents and recording-consent wording.

## Technical unknowns (resolved by spikes and benchmarks)
Helper standalone build; fragmented MP4 seeking; quality-mode support per GPU; process loopback on Windows 10; behaviour with minimised or resized windows; toolbar exclusion on Windows 10.

## Not verified in research
DemoCreator export/temporary-file behaviour and watermark conflict; many "?" cells in the matrix; ShareX recording docs; user feedback beyond public issues.
