// Run each check from the app root in a fresh Playwright browser context.
import assert from "node:assert/strict";

export const checks = {
  async N03(page) {
    const solve = async () => {
      await page.locator("#clear").click();
      await page.locator("[data-mode=weight]").click();
      await page.locator("#map").focus();
      for (let i = 0; i < 4; i++) {
        await page.keyboard.press("ArrowRight");
        await page.keyboard.press("Space");
      }
      await page.locator("#run").click();
      await page.locator("#finish").click();
      assert.match(await page.locator("#feedback").innerText(), /설계 목표 달성/);
    };
    await solve();
    const peer = await page.context().newPage();
    await peer.goto(page.url());
    await peer.locator(".device-record summary").click();
    await peer.locator("#eraseRecord").click();
    await peer.locator("dialog[open] button").last().click();
    await page.bringToFront();
    const cleared = await page.locator("#recordStatus").textContent();
    await solve();
    await page.reload();
    assert.match(await page.locator("#recordStatus").textContent(), /1 \/ 1/);
    assert.match(cleared, /0 \/ 1/);
    assert.match(await peer.locator("#recordStatus").textContent(), /1 \/ 1/);
  },
  async G06(page) {
    const code = page.locator("#replayCode"), click = id => page.locator("#"+id).click();
    await code.fill("RR1-maze-2026");
    await click("replay");
    await click("sample");
    assert.equal(await code.inputValue(), "", "no RR1 code for defaultBoard");
    await click("finish");
    assert.match(await page.locator("#comparison").innerText(), /최소 비용: 19/);
    await click("undo");
    assert.equal(await code.inputValue(), "RR1-maze-2026");
    await click("clear");
    assert.equal(await code.inputValue(), "");
    await page.locator("details.map-sharing summary").click();
    await click("exportMap");
    const original = await page.locator("#mapCode").inputValue();
    await click("random");
    await page.locator("#mapCode").fill(original);
    await click("importMap");
    assert.equal(await code.inputValue(), "");
    await click("exportMap");
    assert.equal(await page.locator("#mapCode").inputValue(), original);
  },
};
