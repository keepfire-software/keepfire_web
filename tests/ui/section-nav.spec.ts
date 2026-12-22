import { expect, test, type Page } from "@playwright/test";

const sections = [
  ["How it helps", "how-it-helps"],
  ["Pricing", "pricing"],
  ["FAQ", "faq"],
] as const;

async function settledScrollY(page: Page) {
  let previous = -1;
  await expect
    .poll(async () => {
      const current = await page.evaluate(() => window.scrollY);
      const settled = current === previous;
      previous = current;
      return settled;
    }, { intervals: [150] })
    .toBe(true);
  return previous;
}

async function expectLanded(page: Page, id: string, pinned: boolean) {
  await expect(page).toHaveURL(new RegExp(`#${id}$`));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await settledScrollY(page);
  const position = await page.evaluate((targetId) => {
    const top = document.getElementById(targetId)!.getBoundingClientRect().top;
    const header = document.querySelector("header")!.getBoundingClientRect();
    const root = document.documentElement;
    return {
      top,
      headerTop: header.top,
      headerBottom: header.bottom,
      atPageEnd: window.scrollY + window.innerHeight >= root.scrollHeight - 2,
    };
  }, id);
  const edge = pinned ? position.headerBottom : 0;
  if (pinned) expect(position.headerTop).toBe(0);
  else expect(position.headerBottom).toBeLessThanOrEqual(0);
  expect(position.top).toBeGreaterThanOrEqual(edge - 1);
  // A section near the end may be unable to reach the top of a tall viewport.
  if (!position.atPageEnd) expect(position.top).toBeLessThanOrEqual(edge + 32);
}

for (const width of [320, 390, 768, 1440]) {
  test(`section links land correctly at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const nav = page.getByRole("navigation", { name: "Primary navigation" });

    for (const [label, id] of sections) {
      const link = nav.getByRole("link", { name: label, exact: true });
      // Phones have to return to the header; pinned headers stay reachable.
      if (width < 768) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      }
      const box = await link.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
      await link.click();
      await expectLanded(page, id, width >= 768);
      await page.screenshot({ path: testInfo.outputPath(`section-${id}-${width}.png`) });
    }
  });
}

test("section links work from the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const link = page.getByRole("link", { name: "Pricing", exact: true });
  await page.getByRole("link", { name: "How it helps", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expectLanded(page, "pricing", true);
});

test("scrolling is smooth unless reduced motion is requested", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

for (const width of [768, 1440]) {
  test(`pinned header does not cover sections with 200% text at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
    for (const [label, id] of sections) {
      await page.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await settledScrollY(page);
      const gap = await page.evaluate((targetId) =>
        document.getElementById(targetId)!.getBoundingClientRect().top -
        document.querySelector("header")!.getBoundingClientRect().bottom, id);
      expect(gap).toBeGreaterThanOrEqual(-1);
    }
  });
}

for (const width of [390, 1440]) {
  test(`section links work again after scrolling away at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const [label, id] of sections) {
      const link = page.getByRole("link", { name: label, exact: true });
      await link.click();
      await expectLanded(page, id, width >= 768);
      const landed = await page.evaluate(() => window.scrollY);

      // Phones return to the header to reach the link; desktop scrolls a bit.
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }),
        width < 768 ? 0 : landed - 300);
      await settledScrollY(page);
      await link.click();
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(landed - 2);
      await expectLanded(page, id, width >= 768);
    }
  });
}
