# Feasibility harness

Runs gates G1, G2, G3, G5 and the size measurements against the **unmodified** OpenScreen helper. G4 and the rate-control part of G6 need helper changes and are not covered. Results go in [IMPLEMENTATION_PLAN.md](../../../docs/engineering/IMPLEMENTATION_PLAN.md).

**Not yet run end to end.** `analyze.mjs` and `playcheck.mjs` were checked on a synthetic file, and the scenes rendered headlessly.

## Test PC
- Windows 10 2004+ x64, a real GPU, speakers (not headphones, for the microphone check) and a microphone; webcam optional.
- Smart App Control already off. Do not change security settings for this test.
- Node 22+, `ffmpeg` and `ffprobe` on PATH, Microsoft Edge. No compiler needed.
- Close private windows and notifications: the screen and microphone are recorded. Keep the PC awake and on mains power (about 20 minutes).

## Steps
On the build PC:
```powershell
powershell -ExecutionPolicy Bypass -File tests\manual\feasibility\pack.ps1
```
Copy `.tmp\feasibility\layahflow-feasibility.zip` to the test PC, check its hash against the one `pack.ps1` printed, unpack it, then in that folder:
```powershell
powershell -ExecutionPolicy Bypass -File harness\run.ps1
```
Add `-Webcam "<camera name>"` for the webcam take. `-ExecutionPolicy Bypass` applies to that one process and lets the local script run.

Bring back the new folder under `results\`. It contains screen and audio recordings, so share it privately and never commit it.
