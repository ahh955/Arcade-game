# OJOL LANGIT verification

## Implemented

49 game files, authored from scratch as small ES modules plus HTML/CSS. No libraries, external assets, fetch calls, or external resources in game/. Canvas 2D at 1280×720; synthesized WebAudio. Vendor and LICENSE unchanged.

The six systems are gravity inversion (250 ms cooldown, physical travel, warm/cool scene), thirty seeded delivery routes (six difficulty tiers, gaps, bridges, stars), twelve illustrated obstacle types and title field guide, risk-weighted coins and clean-flip/near-miss combos up to x8, three lives with 1.5-second invincibility and fall death, and an endless moving-gate practice room with timing feedback. The receipt uses packages ×100 + stars ×25 + coins × final combo.

## Passed here

- `node --check` on every game JavaScript file.
- `node verification/simulate.mjs`: deterministic generation; all thirty level definitions; twelve obstacle definitions; physical ceiling/floor travel; flip cooldown; combo; coin pickup; three-star grading; package delivery; exact score formula; three-hit death; invincibility; falling into gaps; practice timing and immunity; all thirty deliveries reaching victory; every render scene executes with finite coordinates against an instrumented Canvas API.
- `node verification/controls.mjs`: exercises the actual main.js loop and registered keyboard handlers using a Node DOM/Canvas shim. Title → Enter → running; natural coin pickup; Space → ceiling → floor; P pause/resume; R reset; normal level 1 completion with three hearts; forced three-hit game over; instant R restart; L practice; Enter back to play.
- Vendor SHA-256 remains `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

These are simulation/control/render-call checks, not a Chromium playtest or visual inspection.

## Blocked by the execution environment

1. `node serve.ts` cannot bind: `listen EPERM: operation not permitted 0.0.0.0:8080`.
2. Playwright is available, but Chromium cannot start inside this harness. The supplied sandbox launcher fails with `unshare: Operation not permitted`; direct Chromium fails on restricted socket operations, finally `FATAL:content/browser/sandbox_host_linux.cc:41 ... shutdown: Operation not permitted`. No browser page was reached. Therefore zero console errors, image quality, and browser behavior are not certified.
3. No screenshots were fabricated. `screenshots/` is empty. All four requested JPEG captures and their visual inspections remain pending.
4. `main.ts` correctly exits 1 with `Expected 4 screenshots, found 0`. Dossier staging, byte-identical independent outputs, reconstructed-dossier equality, and dossier size are pending real captures.
5. The requested local commit fails at `git add -A`: `Unable to create .../.git/index.lock: Read-only file system`. No second commit exists. Initial commit is `e9ec8ed`.

No pushes or submissions were attempted. No game feature was cut; browser/screenshot/dossier verification and commit remain incomplete due to the harness restrictions. Ordinary Chrome blocks ES-module file URLs unless launched with `--allow-file-access-from-files`; the normal supported launch is `node serve.ts` and http://localhost:8080. The capture script supplies that local-file flag.

## Finish in an environment that permits browser launch and Git writes

```sh
node verification/simulate.mjs
node verification/controls.mjs
# Playwright must be installed or supplied via PLAYWRIGHT_MODULE.
# CHROMIUM_PATH may point to another local Chromium executable.
node verification/playtest.mjs
# Open and inspect all four captured JPEGs for visual legibility.
MAKEFUN_OUTPUT_DIR=./out node main.ts
MAKEFUN_OUTPUT_DIR=./out-verify node main.ts
sha256sum out/dossier.json out-verify/dossier.json
node verification/dossier.mjs out out-verify
# scratch/ has already been removed.
git add -A
git -c user.name=ahh955 -c user.email=131808415+ahh955@users.noreply.github.com commit -m "OJOL LANGIT: gravity-flip arcade game"
```

`verification/playtest.mjs` captures only real browser renders, checks all four JPEG sizes, runs the level-one route with keyboard flips, forces damage through the game's collision system, and rejects any console or page error. Update this report after successful browser/visual/staging/commit checks.
