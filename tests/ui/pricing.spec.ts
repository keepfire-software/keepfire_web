import { freeAssessmentHref } from "../../src/config/site";
import { expect, test, type Page } from "@playwright/test";

async function expectContentFits(page: Page) {
  const overflow = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll("header, main, footer, main *")]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && (rect.left < -1 || rect.right > width + 1);
      })
      .map((element) => `${element.tagName}: ${element.textContent?.trim().slice(0, 70)}`);
  });
  expect(overflow, "Content must fit without horizontal clipping").toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual((await page.evaluate(() => document.documentElement.clientWidth)) + 1);
}

for (const width of [320, 390, 768, 1440]) {
  test(`pricing is readable and usable at ${width}px`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("NOW SELECTING OUR FIRST 5 HVAC COMPANIES")).toBeVisible();
    const price = page.getByRole("complementary", { name: "Launch pricing", exact: true });
    await expect(price.getByText("$500", { exact: true })).toBeVisible();
    await expect(price.locator("s")).toHaveText("$1,000");
    await expect(price.locator("s")).toHaveCSS("text-decoration-line", "line-through");
    await expect(price.getByText("$0", { exact: true })).toBeVisible();
    await expect(price.getByText(/first 5 customers/)).toBeVisible();
    await expect(price.getByText(/within 30 days of going live.*refund your first subscription payment and any implementation fee paid/)).toBeVisible();
    for (const card of [price, page.getByRole("complementary", { name: "Launch pricing summary" })]) {
      await expect(card.getByText(/Up to 15 active users and one agreed phone integration/)).toBeVisible();
      await expect(card.getByText(/Additional numbers quoted individually/)).toBeVisible();
      await expect(card.getByText("Staff text alert functionality is included in your subscription. Phone and messaging usage charges are billed separately at cost each month and are nonrefundable.")).toBeVisible();
    }
    await expect(page.getByText(/21 days|normal call usage.*included|first month upfront/i)).toHaveCount(0);
    await expectContentFits(page);

    await expect(
      page.getByRole("heading", { name: "What Keepfire brings to your shop" }),
    ).toBeVisible();
    const included = page.getByRole("list").filter({ hasText: "Launch support" }).first();
    for (const item of [
      "Callback, estimate, and customer follow-up",
      "Clear ownership of outstanding work",
      "Phone integration and staff text alerts",
      "Done-for-you setup and configuration",
      "Owner onboarding and team training",
      "Launch support",
    ]) {
      await expect(included.getByText(item, { exact: true })).toBeVisible();
    }
    const summary = page.getByRole("complementary", {
      name: "Launch pricing summary",
      exact: true,
    });
    await expect(summary.getByText("$500", { exact: true }).first()).toBeVisible();
    await expect(summary.getByText("/ month")).toBeVisible();
    await expect(summary.locator("s")).toContainText("$1,000");
    await expect(summary.locator("s")).toHaveCSS("text-decoration-line", "line-through");
    await expect(summary.getByText(/Waived for our first 5 customers/i)).toBeVisible();
    await expect(summary.getByText("Month-to-month from go-live")).toBeVisible();
    await expect(summary.getByText(/within 30 days of going live.*refund your first subscription payment and any implementation fee paid/)).toBeVisible();
    await expect(summary.getByText(/recovered/).first()).toBeVisible();
    await expect(summary.getByText(/At a 50% gross margin/)).toBeVisible();
    await expectContentFits(page);

    const calls = page.getByRole("link", { name: /Book a.*free assessment/ });
    expect(await calls.count()).toBeGreaterThanOrEqual(3);
    for (const link of await calls.all()) {
      await expect(link).toHaveAttribute("href", freeAssessmentHref);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
      expect(box!.width).toBeGreaterThanOrEqual(44);
      await expect(link).toHaveCSS("border-radius", "5px");
      await expect(link).toHaveCSS("text-transform", "none");
    }

    const question = page.locator("summary").first();
    await question.focus();
    await expect(question).toBeFocused();
    await expect(question).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page.locator("details").first()).toHaveAttribute("open", "");
    await expect(page.locator("details").first().locator("p")).toBeVisible();
    await expectContentFits(page);
    await question.click();
    await expect(page.locator("details").first()).not.toHaveAttribute("open");

    for (const [label, detail] of [
      ["What will it cost?", /\$500 a month from go-live.*phone charges.*\$1,000 setup fee/],
      ["How does the 30-day refund work?", /within 30 days.*first month.*setup fee.*Phone charges aren’t refundable/],
      ["Can I keep my phone number?", /Usually, yes.*phone provider/],
      ["Can I cancel anytime?", /Cancel through Stripe.*end of your paid month/],
    ] as const) {
      const faq = page.locator("details").filter({ hasText: label });
      await faq.locator("summary").click();
      await expect(faq.locator("p")).toBeVisible();
      await expect(faq.locator("p")).toHaveText(detail);
      await expectContentFits(page);
      await faq.locator("summary").click();
    }

    const setup = page.locator("details").filter({ hasText: "How does setup work?" });
    await setup.locator("summary").click();
    await expect(setup.locator("p")).toHaveText([
      /free assessment/,
      /connect the agreed integrations/,
      /Your subscription begins when you go live.*within 30 days of going live.*nonrefundable/,
    ]);
    await expectContentFits(page);
    await setup.screenshot({ path: testInfo.outputPath(`setup-faq-${width}.png`) });
    await setup.locator("summary").click();

    await page.screenshot({ path: testInfo.outputPath(`pricing-${width}.png`), fullPage: true });
    await page.addStyleTag({ content: "html { font-size: 200% !important; }" });
    await page.screenshot({ path: testInfo.outputPath(`pricing-${width}-large-text.png`), fullPage: true });
    await expectContentFits(page);
    expect(errors).toEqual([]);
  });
}
