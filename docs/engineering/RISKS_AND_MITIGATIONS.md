# Risks and mitigations

L/I: likelihood and impact (H/M/L), judgement.

| Risk | L | I | Mitigation |
|---|---|---|---|
| Two weeks too short | H | H | spikes, day 2 and 6 gates, cut order |
| Insufficient C++/Media Foundation skill | M | H | confirm before start; fallback in tech evaluation |
| Helper hard to extend (large files) | M | H | S1, S2; keep changes narrow |
| Meeting audio missing | M | H | device choice, meters, warnings, matrix |
| Hardware encoder quirks | H | M | probe, software fallback, CPU copy path |
| Hardware VBR produces large files | M | H | quality mode, ceilings, benchmarks |
| Fragmented MP4 seeks badly | M | M | S3, verified remux |
| Stop hangs or file lost | L | H | timeouts, fragmented writing, journal |
| A/V drift in long recordings | M | H | clock-driven mixer, soak test |
| Process loopback unreliable | H | L | P1 with gate |
| Little differentiation from free tools | M | H | validate audio and size claims; interviews |
| Codec patent exposure | ? | H | legal advice before commercial release |
| Licence breach on reuse | L | H | keep MIT notice; no GPL code; audit before release |
| Smart App Control blocks unsigned helper and installer (observed 2026-12-16, [results](IMPLEMENTATION_PLAN.md#feasibility-results-2026-12-16)) | H | H | decide signing before beta; blocks development on PCs that have it on |
| Unsigned installer warnings (SmartScreen) | H | M | signing decision |
| No second GPU vendor to test | M | M | recruit beta testers; label untested |
| Public repository exposes strategy | H | L-M | founder decides before push |
