// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
  async U01(page) {
    const seed = x => page.evaluate(async offset => {
      const {defaultBoard, paint} = await import("./src/model.js");
      const {buildWitness} = await import("./src/achievements.js");
      const {saveAchievement} = await import("./src/records.js");
      let board = defaultBoard();
      board.cells.fill(1);
      for (let i = offset; i < offset + 3; i++) board = paint(board, i, 5, "weight");
      const witness = buildWitness(board);
      if (!saveAchievement(localStorage, witness, new Date().toISOString()).saved) throw Error("save");
      return witness;
    }, x);
    await seed(4);
    await page.reload();
    await page.click(".device-record summary");
    await page.click("#eraseRecord");
    const next = await seed(8);
    const confirm = page.getByRole("button", {name:"전체 삭제"});
    await confirm.click();
    const read = () => page.evaluate(() => JSON.parse(localStorage.getItem("route-race-achievement-v1"))?.build);
    await page.waitForFunction(() => /바뀌|0 \/ 1/.test(document.querySelector("#recordStatus").textContent));
    assert.deepEqual(await read(), next);
    assert.match(await page.innerText("#recordStatus"), /바뀌/);
    await page.click("#eraseRecord");
    await confirm.click();
    await page.waitForFunction(() => !localStorage.getItem("route-race-achievement-v1"));
  },
  async S02(page) {
    await page.evaluate(async()=>{
      const {defaultBoard,paint}=await import("./src/model.js");
      const {buildWitness}=await import("./src/achievements.js");
      let board=defaultBoard();
      board.cells.fill(1);
      for(const x of [4,5,6])board=paint(board,x,5,"weight");
      localStorage.setItem("route-race-achievement-v1",JSON.stringify({version:1,build:buildWitness(board)}));
    });
    await page.reload();
    await page.click(".device-record summary");
    const snapshot=()=>page.evaluate(()=>JSON.stringify(localStorage));
    const saved=await snapshot();
    for(const selector of ["#eraseRecord"]) {
      const opener=page.locator(selector).first();
      for (const escape of [true,false]) {
        // Model touch activation without implicit focus on WebKit.
        await opener.evaluate(el=>{document.activeElement.blur();el.click();});
        const dialog=page.locator("dialog[open]");
        await dialog.waitFor();
        if (escape) await page.keyboard.press("Escape");
        else await dialog.getByRole("button",{name:"취소",exact:true}).click();
        await dialog.waitFor({state:"detached"});
        assert.equal(await opener.evaluate(el=>el===document.activeElement),true);
        assert.ok(await snapshot()===saved,"Cancellation must leave the stored result intact");
      }
    }
  },
  async K15(page) {
    await page.click(".map-sharing summary");
    await page.click("#exportMap");
    const original = await page.inputValue("#mapCode");
    await page.press("#map","ArrowRight");
    await page.press("#map","Space");
    await page.click("#exportMap");
    const edited = await page.inputValue("#mapCode");
    assert.notEqual(edited,original);
    await page.fill("#mapCode",original);
    await page.evaluate(() => Object.defineProperty(navigator,"clipboard",{value:{
      writeText: async value => {window.copiedMap=value;}
    }}));
    await page.click("#copyMap");
    assert.equal(await page.evaluate(()=>window.copiedMap),edited);
    assert.equal(await page.inputValue("#mapCode"),original);
    await page.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw Error("blocked");};});
    await page.click("#copyMap");
    assert.equal(await page.inputValue("#mapCode"),original);
    assert.equal(await page.inputValue("#copyFallback"),edited);
    assert.ok(await page.isVisible("#copyFallback"));
    await page.click("#importMap");
    await page.click("#exportMap");
    assert.equal(await page.inputValue("#mapCode"),original);
  },
  async J11(page) {
    await page.locator("#map").press("ArrowRight");
    await page.keyboard.press("Space");
    assert.ok(await page.isEnabled("#undo"));
    await page.fill("#replayCode","RR1-maze-2026");
    await page.click("#undo");
    assert.equal(await page.inputValue("#replayCode"), "RR1-maze-2026");
  },
  async I09(page) {
    const map = page.locator("#map");
    const values = async () => [await page.inputValue("#weight"), await page.inputValue("#terrainCost")];
    await page.click("#sample");
    await page.click(".map-sharing summary");
    await page.click("#exportMap");
    const original = await page.inputValue("#mapCode");
    await page.click("[data-mode=weight]");
    await map.press("ArrowRight");
    await map.press("ArrowRight");
    await map.press("Space");
    await page.selectOption("#weight","4");
    await page.fill("#terrainCost","55");
    await page.locator("#terrainCost").press("Tab");
    await page.click("#undo");
    assert.deepEqual(await values(), ["4","55"]);
    await page.click("#importMap");
    assert.deepEqual(await values(), ["2","5"]);
    await page.click("#undo");
    assert.deepEqual(await values(), ["4","55"]);
    await page.selectOption("#weight","2");
    await page.fill("#terrainCost","5");
    await page.locator("#terrainCost").press("Tab");
    await page.click("#exportMap");
    assert.equal(await page.inputValue("#mapCode"), original);
  },
};
