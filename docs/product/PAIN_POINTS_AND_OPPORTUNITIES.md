# Pain points and opportunities

Evidence: [COMPETITOR_RESEARCH.md](../research/COMPETITOR_RESEARCH.md), [USER_FEEDBACK.md](../research/USER_FEEDBACK.md). Each problem is assessed on its own.

| Problem | What exists | Remaining opportunity | Evidence strength | Limits we cannot remove |
|---|---|---|---|---|
| A. Watermarks and limits | Several free tools have none; many commercial free tiers limit | Low as a differentiator; required as baseline | Strong | — |
| B. Extra files | OBS writes MP4 directly; Camtasia uses TREC; OpenScreen opens an editor | Medium: simple "one file in your folder" | Medium; founder experience unreproduced | Temporary files are needed for crash safety |
| C. Storage control | OBS, Bandicam, OpenScreen allow a folder | Medium: first-run choice, free space, time-remaining, warnings | Medium | Network and removable drives can vanish mid-write |
| D. Controls | OpenScreen HUD, Bandicam exclusion | Low-medium: smaller, simpler, excluded on more builds | Weak | Exclusion needs Windows 10 2004+ |
| E. Audio reliability | Meters in OBS/OpenScreen; per-app capture is beta or absent | **High**: choose the actual output device, meter everything, warn, test, state what is captured | Medium (public reports, founder) | DRM audio, exclusive-mode apps, some subprocess audio, hardware faults |
| F. File size | Codec options exist but need expertise; OpenScreen targets 18 Mbps at 1080p | **High**: compact defaults with a visible GB/hour estimate | Medium; savings **unmeasured** | Quality/size trade-off depends on content and GPU |

## Where to compete
E and F first, C and B as the experience around them. A and D are hygiene.

## What would change our mind
- OBS or OpenScreen defaults prove already small and reliable for lectures and meetings.
- Interviews show people do not check audio even when offered.
- Encoding benchmarks show no meaningful saving without visible text damage.
