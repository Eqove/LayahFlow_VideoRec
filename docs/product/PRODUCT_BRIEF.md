# Product brief — LayahFlow Capture

**Your screen. Your audio. Your files.**

A local-first Windows screen recorder under the LayahFlow ecosystem: pick what to capture, check that audio is really arriving, record, and get one compact, playable MP4 in a folder you chose.

Status: Phase 0 (planning). No application code exists.

## Principles
1. **Freedom** — no watermark, account, cloud or artificial time limit for basic local recording; no paid export.
2. **Control** — user picks sources, audio devices and storage location.
3. **Reliability** — audio diagnostics, recovery, predictable output.
4. **Efficiency** — good quality at managed file sizes.
5. **Simplicity** — usable MP4 with no editor or export step.

Not an OBS, Camtasia or video editor replacement.

## Audience (hypothesis)
Students, teachers, and professionals recording lectures, tutorials and meetings who are not video specialists.

## Known requirements (from the founder)
Windows desktop first; beta in about two weeks; basic recording free; user-controlled storage; no silent deletion; compact floating toolbar not visible in footage; honest audio capability reporting; file size is a first-class V1 concern; V1 needs no backend.

## Hypotheses to validate
| ID | Problem | Hypothesis | How to test |
|---|---|---|---|
| A | Watermarks, limits, accounts | Matters to users, but free tools already solve it | Interviews; matrix |
| B | Intermediate + export files confuse and waste space | One finalised MP4 is preferred | Reproduce DemoCreator; interviews |
| C | Files land in default C:/Documents folders | Choosing at first run is valued | Interviews, beta feedback |
| D | Recording controls get in the way | A compact toolbar that stays out of footage is enough | Usability test |
| E | Meeting audio is silently missing | Device choice, meters, warnings and a test recording prevent it | Compatibility matrix + beta |
| F | Files are too large | Content-aware quality settings cut size without harming text | Benchmarks |

## Unresolved
See [OPEN_QUESTIONS.md](../engineering/OPEN_QUESTIONS.md).

## Honest positioning
"Free with no watermark" is not a differentiator (OBS, ShareX, OpenScreen). The case for building rests on **audio you can trust, storage you can see, and files that are small and ready**, in a simpler product than those alternatives. If hands-on testing shows an existing tool already does this well, revisit.
