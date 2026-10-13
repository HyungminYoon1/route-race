import test from "node:test";
import assert from "node:assert/strict";
import { ALGORITHMS, solve, exportMap, importMap, challengeBoard, predictionFact } from "../dist/src/model.js";
import { buildWitness } from "../dist/src/achievements.js";
import { saveAchievement, readAchievement, RECORD_KEY } from "../dist/src/records.js";
import { PROGRESS_KEY } from "../dist/src/progress.js";

test("edge: exhaustive tiny grids use an independent two-route oracle including no path and S=E", () => {
  for (const a of [-1, 1, 2, 99]) for (const b of [-1, 1, 2, 99]) for (const end of [1, 99]) {
    const board = { width: 2, height: 2, cells: [99, a, b, end], start: 0, end: 3 };
    const possible = [a, b].filter(c => c !== -1);
    const cost = possible.length ? Math.min(...possible) + end : null;
    for (const algorithm of ALGORITHMS) {
      const result = solve(board, algorithm, { weight: 1 });
      assert.equal(result.found, cost !== null);
      assert.equal(result.steps, cost === null ? null : 2);
      if (algorithm !== "bfs") assert.equal(result.cost, cost);
      assert.equal(result.trace.at(-1).current, result.visited.at(-1));
      if (!result.found) assert.deepEqual(result.trace.at(-1).frontier, []);
      assert.deepEqual(solve(board, algorithm, { weight: 1 }), result);
      const same = solve({ ...board, end: 0 }, algorithm);
      assert.equal(same.cost, 0); assert.deepEqual(same.path, [0]);
      assert.deepEqual(same.trace[0].updates, []);
    }
  }
});

test("edge: RRM1 exact 8192 character limit accepts JSON whitespace but the next byte rejects", () => {
  const board = { width: 2, height: 2, cells: [1, 99, -1, 2], start: 0, end: 3 };
  const code = exportMap(board, 2, 4);
  assert.deepEqual(importMap(code + " ".repeat(8192 - code.length)), { board, terrainCost: 2, weight: 4 });
  assert.throws(() => importMap(code + " ".repeat(8193 - code.length)));
  for (const bad of [NaN, Infinity, -Infinity, 0, 100]) {
    const invalid = { ...board, cells: [1, bad, -1, 2] };
    assert.throws(() => solve(invalid, "astar"));
  }
});

test("edge: no path is unscorable even with hints while reachable equal-cost ties remain a comparison", () => {
  const board = { width: 2, height: 2, cells: [1, -1, -1, 1], start: 0, end: 3 };
  const results = ALGORITHMS.map(a => solve(board, a));
  for (const id of ["trap", "maze", "bottleneck", "lure", "mixed"]) assert.equal(predictionFact(id, results), null);
  board.cells.fill(1);
  assert.equal(predictionFact("trap", ALGORITHMS.map(a => solve(board, a))).answer, "no");
  assert.equal(buildWitness(board), null);
});

test("edge: failed summary write retains a readable witness and all unrelated private records", () => {
  const board = challengeBoard("trap", 0);
  board.cells.fill(1); board.start = 101; board.end = 118;
  for (const i of [104, 105, 106]) board.cells[i] = 5;
  const witness = buildWitness(board);
  const data = new Map([["peer-private", "keep"], [PROGRESS_KEY, "{"]]);
  const local = { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
  assert.deepEqual(saveAchievement(local, witness, "2026-10-13T00:00:00.000Z"), { saved: true, summary: false });
  assert.equal(readAchievement(local), witness);
  assert.ok(data.has(RECORD_KEY)); assert.equal(data.get(PROGRESS_KEY), "{");
  assert.equal(data.get("peer-private"), "keep");
});
