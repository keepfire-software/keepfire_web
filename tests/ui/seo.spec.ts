import { expect, test } from "@playwright/test";
import { siteConfig, topicPages } from "../../src/config/site";

const paths = ["/", ...topicPages.map(({ href }) => href)];

test("every page has unique, complete search metadata", async ({ page, request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const title = await page.title();
    const description = (await page.locator('meta[name="description"]').getAttribute("content"))!;
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeLessThanOrEqual(160);
    titles.add(title);
    descriptions.add(description);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).href).toBe(new URL(path, siteConfig.url).href);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", `${siteConfig.url}/og.png`);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(JSON.parse(json)["@context"]).toBe("https://schema.org");
    }
  }
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("sizes", "180x180");
  for (const image of ["/og.png", "/keepfire_logo.png"]) {
    expect((await request.get(image)).ok()).toBe(true);
  }
});

test("robots and sitemap use the production host", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${siteConfig.url}/sitemap.xml`);
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(urls).toEqual(paths.map((path) => new URL(path, siteConfig.url).href));
});

for (const { href } of topicPages) {
  for (const width of [320, 390, 768, 1440]) {
    test(`${href} is readable and usable at ${width}px`, async ({ page }, testInfo) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.setViewportSize({ width, height: 900 });
      await page.goto(href);
      await page.evaluate(() => document.fonts.ready);
      const expectFits = async () =>
        expect(await page.evaluate(() => {
          const limit = document.documentElement.clientWidth + 1;
          return [...document.querySelectorAll("header, main, footer, main *, footer *")]
            .filter((el) => el.getBoundingClientRect().right > limit)
            .map((el) => el.textContent?.slice(0, 60));
        })).toEqual([]);
      await expectFits();
      for (const link of await page.locator("header a, footer a, main section a, nav a").all()) {
        expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      }
      await page.screenshot({ path: testInfo.outputPath(`topic-${width}.png`), fullPage: true });
      await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
      await expectFits();
      expect(errors).toEqual([]);
    });
  }
}

test("landing pages are linked from the homepage footer only and link to each other", async ({ page }) => {
  await page.goto("/");
  for (const { href, label } of topicPages) {
    await expect(page.locator(`main a[href="${href}"]`)).toHaveCount(0);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: label })).toBeVisible();
  }
  await page.getByRole("contentinfo").getByRole("link", { name: "HVAC missed call recovery" }).click();
  await expect(page).toHaveURL(/\/hvac-missed-call-recovery$/);
  await page.getByRole("main").getByRole("link", { name: /unsold HVAC estimates/ }).click();
  await expect(page).toHaveURL(/\/hvac-estimate-follow-up$/);
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Pricing" }).click();
  await expect(page).toHaveURL(/\/#pricing$/);
  await expect(page.locator("#pricing")).toBeInViewport();
});
