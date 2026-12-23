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
};
