// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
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
