# Systematic edge-case audit — 2026-10-13

LOCAL ONLY. This is a new systematic audit, separate from the earlier guide/copy maintenance on the same date. No commit, push, deployment, remote CI run, gallery/ranking-server changes or external services.

## Source inventory and authority

- Named repository `route-race`: VERIFIED inventory, clean starting main worktree; baseline HEAD `def9718ccbe42fbead58c7743c81b3d152791a78`.
- VERIFIED full reads: architecture.md > README.md, docs/decisions.md, package.json, .github/workflows/pages.yml, .gitattributes, .gitignore; all dist/src modules (app.js, ui.js, model.js, achievements.js, records.js, progress.js); all existing test files and relevant fixtures; tools/check.mjs and serve.mjs. No api-spec.md or requirements.md was present. User-supplied AGENTS instructions applied.
- VERIFIED current HTML control inventory; CSS PARTIAL (relevant responsive/focus/overflow selectors and source portions selected for browser QA, not a complete stylesheet audit). docs/verification.md PARTIAL: current/latest evidence and relevant prior coverage read, historical deployment sections not reverified. Favicon/Git internals/generated caches are inventoried, content NOT_INSPECTED.
- Existing ignored `tmp/output/playwright/qa-20261013/qa.cjs`: VERIFIED and reused as primary flow in tracked tools/edge-browser.cjs. New edge assertions extend it. Root output/playwright/implement-20261012/package.json VERIFIED exists (Playwright1.61.1); specified Chrome executable VERIFIED by actual launch. Other root QA tools only inventoried. Sibling repositories, gallery and ranking server NOT_INSPECTED/NOT_MODIFIED by this owner.
- Feature boundaries accounted for: 5 RR1 families and seed validation; 4 solvers, trace/frontier/ties, predict vs build, weights/costs, paint/endpoints, RRM1 import/export/copy, 32 undo, animation/reduced motion, independent witness/revalidation and erase.

## Executable boundary matrix

N = new pure test in test/edge.test.js; U = actual app callbacks in test/app.test.js with DOM/storage doubles; E = existing named tests retained; B = tools/edge-browser.cjs actual Chrome. All executed entries below VERIFIED/PASS; doubles/injection are labeled and do not establish physical-device or production evidence. `npm test` runs N/U/E; B is separate and NOT executed by the current CI workflow.

| Feature/boundary | Cases mapped to actual tests / observations | Evidence |
| --- | --- | --- |
| Inputs/dimensions/costs | Existing `strict invalid inputs reject holes, malformed endpoints, codes and options`, `minimum/maximum grids, unreachable and coincident weighted endpoints remain valid` cover 2x2/30x20, outside, empty/type/sparse and brush 2/99. NEW explicit NaN/+Inf/-Inf/0/100 cell rejection in `edge: RRM1 exact 8192 character limit accepts JSON whitespace but the next byte rejects`. | N + E |
| Independent oracle/determinism | NEW baseline PASS `edge: exhaustive tiny grids use an independent two-route oracle including no path and S=E`: all 32 assignments of two intermediate costs (-1/1/2/99) and goal 1/99; minimum from two hand-known possible routes, no production neighbors/path/oracle reused. Four strategies w1, terminal trace, repeat output and S=E cost 0. | N |
| Existing solver guarantees | Existing Bellman-Ford oracle tests: 600 seeded maps, 180 independent boards, 60 custom-cost boards; trace queue/tie/relaxation test and maximum 600-cell bound. w>1 remains without optimality/ratio guarantee. | E |
| No solution vs prediction/hints | NEW baseline PASS `edge: no path is unscorable even with hints while reachable equal-cost ties remain a comparison`: null prediction for disconnected map, equal-cost reachable answer no, no build witness for wrong dimensions. Hint eligibility is independently tested in existing `legal three-cell design earns a verified witness; no visited/import/example/hint credit`; model no-path test itself does not invoke a hint. | N + E |
| Malformed/oversize import/state | NEW baseline PASS exact 8192/8193 code length whitespace boundary. Existing `import rejects exact field, size, type, tile count, endpoint and cost boundary violations`. Existing UI test plus browser malformed RR1/RRM1 preserves exported full map/settings. Oversized actual UI textarea is limited to 8192; model outside limit exercised. | N + E + B |
| Keyboard/IME/focus | RED->GREEN named subtest `edge: composing Enter and arrows do not mutate map or cursor` inside actual app handler test. Browser synthetic IME Enter/arrow ignored; real Enter edits and undo restores; real keyboard three-cell build gap 10. | U + B |
| Undo/reset/restore/provenance | Existing actual UI test: import/undo 30x20, all settings, original map restart, max 32 snapshots, hints/import undo cannot restore independence, tools cannot earn completion. Browser one undo and blank/reset; editor is intentionally transient on reload. | E + B |
| Storage/denied/quota/readback/peers | NEW baseline PASS `edge: failed summary write retains a readable witness and all unrelated private records`; malformed summary untouched. Existing quota/denied/private witness revalidation/date preservation. Browser quota with successful UI design -> failed durable save and no summary; actual erase keeps peer fixture. | N + E + B |
| Repeat/terminal/async | New tiny-map invariant ends on goal-pop with no updates and unreachable frontier empty. Existing traces and pagehide lifecycle source inspected; reduced-motion and one-step browser checks. Clipboard deny fallback existing UI double. Real clipboard permission/BFCache/cross-tab/timing race NOT_RUN. | N + E / NOT_RUN |
| Mobile/UI/numerical outcome | Browser RR1-lure-0 w1=23/43, w2=23/45, w4=61/20 (cost/expansions); no-path all lanes; original independent build BFS29 vs Dijkstra19. 1440/390/320. No separate score; movement/scoring rules unchanged. | B |

## Failures before / fixes after

Unchanged app + `node --test test/app.test.js`: new subtest `edge: composing Enter and arrows do not mutate map or cursor` expected exported map cell 102=1, actual 5. Child and parent failed (two Node FAIL counts, one defect). After composition guard, SAME command parent + child 2/2 PASS. Full suite reports 31 including that child, not 30 top-level tests.

Minimal fix: Ignore composing key events in the canvas editor before moving the cursor or painting. No legitimate assertion was relaxed. 4 new pure tests passed on unchanged production code; these are coverage additions, **not RED_GREEN**. Total 5 new executable Node tests: 1 genuine failing regressions, 4 baseline-passing additions (including UI sequence checks). Existing 26 tests retained.

The browser harness had trial issues with async-status readiness and a collapsed erase control; corrected waits/visible-control navigation without changing product expectations. Those are harness issues, not product bugs or additional RED_GREEN claims.

## Commands and local results

- `node --test test/edge.test.js`: baseline 4/4 PASS before app edits.
- `node --test test/app.test.js`: original failures described above; same regression test executable after fix PASS.
- `npm test`: 31/31 PASS, fail0. `npm run check`: PASS. No test/workflow/dependency command changed.
- `git diff --check`: PASS at final handoff. Only edited text normalized UTF-8 without BOM / CRLF.
- Browser: start own persistent loopback server using `node tools/serve.mjs 0`; use emitted URL, then `node tools/edge-browser.cjs http://127.0.0.1:<port>/`. It resolves the already-installed root Playwright package (optional PLAYWRIGHT_MODULE_PATH path override), launches isolated headless Chrome at the requested executable with --mute-audio, and closes its owned context/browser in finally. Stop the owned preview session after completion. It never uses the personal Chrome profile.
- Existing workflow runs npm test/check on Node22 and includes all new Node tests. Browser harness retained in tools/ and runnable locally; CI browser execution NOT_RUN/not configured. Remote CI/live deployment NOT_RUN.

## Browser and visual evidence

Primary flow 18 named checks plus additional edge assertions. w4 path cost 61 vs optimum23; independent three-cell build gap10. No-path feedback distinct from prediction disagreement.

Additional flows include the new input/lifecycle regression, malformed or oversized imports where available, cancellation where available, explicit Storage.setItem quota failure injection with unchanged raw-record readback, and actual own-record erase preserving synthetic echo-vault/peer-private fixtures. Storage denial/quota in Node are test doubles; browser quota is deliberately injected, not a claim that physical disk quota was exhausted.

Evidence folder (already ignored): `tmp/output/playwright/edge-20261013/`. Artifacts: startup-1440/390/320.png; final-viewport-1440/390/320.png; weighted-counterexample-1440.png; build-complete-1440.png / build-complete-390.png / build-complete-320.png; unreachable-320.png. browser-report.json contains local outcomes/page errors/console logs. Node evidence baseline-tests.txt, regression-before.txt, regression-after.txt, final-tests-check.txt is local only. Actual 1440x1000 / 390x844 / 320x844 views and relevant full result states captured; screenshots reviewed separately from numeric horizontal-fit checks. Pages intentionally scroll; no fixed-shell fit guarantee is claimed. Observed tested page errors/console errors/warnings0.

UI **behavior** changed; HTML/CSS/layout did not. Parent screenshot refresh review recommended at the primary/result capture states above; no gallery screenshot changed here.

Exploratory mobile emulation also exercised touch/tap and mixed controls in two short interaction bursts: touch painting/undo, stepping and a weighted counterexample; comparison-detail-1440/390/320.png. Observed exploratory page errors0; emulation is not physical mobile proof. Detailed chart/cost/terminal screenshots were separately reviewed at readable scale.

Runtime cleanup: final standalone harnesses closed their own Chrome/context in finally; exploratory contexts/browser explicitly closed. Four owned loopback listeners stopped after verification. An earlier interactive REPL timed out while a hidden erase control was being waited for; its initial handle was lost. Its process termination could not be independently confirmed from the reset REPL, so no ambiguous shared Chrome process was killed. Final self-closing CLI evidence supersedes that interrupted harness run.


## Decisions and integration limits

See D13 in decisions.md. Rules/versions, physics, mission predicates, scoring, storage keys/schemas/bounds/retention, 15-ID allowlist and separation of concerns retained. Browser fixtures use disposable contexts; no user records erased. Runtime code change is confined to dist/src/app.js.

Real IME/touch/clipboard permissions/BFCache/page-hidden timing/cross-tab RMW and every possible large weighted grid are NOT_RUN. Tiny-map exhaustive test is limited to the explicitly enumerated 32 maps. Bellman-Ford samples are not a proof for every seed. Pagehide cancellation is source/existing coverage, not new browser signoff.

All engines/devices/possible seeds or campaigns, measured learning efficacy, cross-origin gallery sharing and same-origin full gallery integration are NOT_RUN. Peer fixtures verify contract preservation, not sibling app UI integration. Shared storage is intentionally last-writer-wins; no atomic cross-tab or two-key transaction claim. No unsupported physics/logic/policy rule was repaired by changing its definition.

Changed files: dist/src/app.js; test/app.test.js; new test/edge.test.js; new tools/edge-browser.cjs; docs/decisions.md; docs/verification.md; new docs/edge-cases-20261013.md. All changes uncommitted. Parent integrates/reviews/releases; this report provides no deployed/live assertion.

