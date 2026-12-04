# Open questions

## Blockers before implementation
1. Approve the hybrid architecture ([ADR 0001](../decisions/0001-hybrid-architecture.md))?
2. Who builds it, and is C++ capacity available? Are the dates 7-18 December right?
3. ~~HEVC and application audio as P1?~~ Resolved in Phase 0.1: both P1.
4. Minimum Windows: 11 only, or 10 2004+ as best effort?
5. What test hardware (GPU vendors, headsets, webcam)?

## Before pushing / publishing
6. The GitHub repository is **public**: are these documents, including roadmap and monetisation, fine to publish?
7. Which licence for LayahFlow Capture (proprietary, MIT, other)? No LICENSE file yet, so default copyright applies.

8a. Initial `main` branch on GitHub, and the Claude co-author line in commit `96b51e3`: see [GIT_WORKFLOW.md](GIT_WORKFLOW.md).

## Before release
8. Code-signing certificate?
9. Product name check ("Capture" is generic) and icon.
10. Legal view on H.264/HEVC patents and recording-consent wording.

## Technical unknowns (resolved by spikes and benchmarks)
Helper standalone build; fragmented MP4 seeking; quality-mode support per GPU; process loopback on Windows 10; behaviour with minimised or resized windows; toolbar exclusion on Windows 10.

## Not verified in research
DemoCreator export/temporary-file behaviour and watermark conflict; many "?" cells in the matrix; ShareX recording docs; user feedback beyond public issues.
