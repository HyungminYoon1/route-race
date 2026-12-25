// Run each check on a freshly loaded app in an isolated Playwright context.
import assert from "node:assert/strict";

export const checks = {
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
