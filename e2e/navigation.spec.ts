import { expect, test, type Page } from "@playwright/test";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "architecture", label: "Architecture" },
  { id: "contact", label: "Contact" },
] as const;

async function isDesktopNav(page: Page) {
  return page.getByRole("navigation", { name: "Primary" }).isVisible();
}

async function clickNav(page: Page, label: string) {
  if (await isDesktopNav(page)) {
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: label, exact: true })
      .click();
    return;
  }

  await page.getByRole("button", { name: /Open navigation/i }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: label, exact: true })
    .click();
}

async function expectActiveNav(page: Page, label: string) {
  if (await isDesktopNav(page)) {
    await expect(
      page
        .getByRole("navigation", { name: "Primary" })
        .getByRole("link", { name: label, exact: true }),
    ).toHaveAttribute("aria-current", "true");
    return;
  }

  await page.getByRole("button", { name: /Open navigation/i }).click();
  await expect(
    page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: label, exact: true }),
  ).toHaveAttribute("aria-current", "true");
  await page
    .getByRole("dialog", { name: /Navigate/i })
    .getByRole("button", { name: /Close navigation/i })
    .click();
}

async function expectSectionActive(page: Page, id: string, label: string) {
  await expect(page.locator(`#${id}`)).toBeVisible();
  await expect
    .poll(async () => {
      const top = await page.locator(`#${id}`).evaluate((element) => {
        return Math.round(element.getBoundingClientRect().top);
      });
      return top;
    })
    .toBeLessThan(180);
  if (id !== "home") {
    await expect
      .poll(async () => {
        const top = await page.locator(`#${id}`).evaluate((element) => {
          return Math.round(element.getBoundingClientRect().top);
        });
        return top;
      })
      .toBeGreaterThanOrEqual(0);
  } else {
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeLessThan(24);
  }
  await expect(page).toHaveURL(new RegExp(`#${id}$`));
  await expectActiveNav(page, label);
}

test.describe("portfolio navigation", () => {
  test("moves through every section and keeps the active item in sync", async ({
    page,
  }) => {
    await page.goto("/");
    await expectSectionActive(page, "home", "Home");

    for (const section of sections.slice(1)) {
      await clickNav(page, section.label);
      await expectSectionActive(page, section.id, section.label);
    }
  });

  test("returns Home from every section, including after refresh", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    for (const section of sections.slice(1)) {
      await page.goto(`/#${section.id}`);
      await expectSectionActive(page, section.id, section.label);
      await clickNav(page, "Home");
      await expectSectionActive(page, "home", "Home");
    }

    await page.goto("/#contact");
    await expectSectionActive(page, "contact", "Contact");
    await page.reload();
    await expectSectionActive(page, "contact", "Contact");
    await clickNav(page, "Home");
    await expectSectionActive(page, "home", "Home");
  });

  test("refresh restores every hashed section", async ({ page }) => {
    test.setTimeout(60_000);
    for (const section of sections) {
      await page.goto(`/#${section.id}`);
      await expectSectionActive(page, section.id, section.label);
      await page.reload();
      await expectSectionActive(page, section.id, section.label);
    }
  });

  test("supports browser back and forward", async ({ page }) => {
    await page.goto("/");
    await clickNav(page, "About");
    await expectSectionActive(page, "about", "About");
    await clickNav(page, "Contact");
    await expectSectionActive(page, "contact", "Contact");

    await page.goBack();
    await expectSectionActive(page, "about", "About");
    await page.goForward();
    await expectSectionActive(page, "contact", "Contact");
  });

  test("direct hash URLs land on the matching section", async ({ page }) => {
    for (const section of sections) {
      await page.goto(`/#${section.id}`);
      await expectSectionActive(page, section.id, section.label);
    }
  });

  test("clicking the current item still restores that section", async ({
    page,
  }) => {
    await page.goto("/#home");
    await expectSectionActive(page, "home", "Home");
    await page.evaluate(() => window.scrollTo(0, 2200));
    await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeGreaterThan(800);
    await clickNav(page, "Home");
    await expectSectionActive(page, "home", "Home");

    await clickNav(page, "Projects");
    await expectSectionActive(page, "projects", "Projects");
    await clickNav(page, "Projects");
    await expectSectionActive(page, "projects", "Projects");
  });

  test("manual scrolling updates the active navigation item", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#experience").scrollIntoViewIfNeeded();
    await expectActiveNav(page, "Experience");
    await expect(page).toHaveURL(/#experience$/);

    await page.locator("#contact").scrollIntoViewIfNeeded();
    await expectActiveNav(page, "Contact");
    await expect(page).toHaveURL(/#contact$/);
  });

  test("footer and hero links navigate to the correct sections", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "View projects" }).click();
    await expectSectionActive(page, "projects", "Projects");

    await page.getByRole("navigation", { name: "Footer" }).getByRole("link", {
      name: "Architecture",
      exact: true,
    }).click();
    await expectSectionActive(page, "architecture", "Architecture");

    await page.getByRole("link", { name: "Back to top" }).click();
    await expectSectionActive(page, "home", "Home");

    await page.getByRole("link", { name: "Get in touch" }).first().click();
    await expectSectionActive(page, "contact", "Contact");
  });

  test("mobile navigation reaches Contact and returns Home", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await clickNav(page, "Contact");
    await expectSectionActive(page, "contact", "Contact");
    await clickNav(page, "Home");
    await expectSectionActive(page, "home", "Home");
  });

  test("keeps layout stable across key viewports", async ({ page }) => {
    const viewports = [
      { width: 1920, height: 1080 },
      { width: 1440, height: 900 },
      { width: 1280, height: 800 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 360, height: 800 },
      { width: 320, height: 720 },
    ];

    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      await page.goto("/#contact");
      await expect(page.locator("#contact")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      );
      expect(overflow).toBe(false);
      await clickNav(page, "Home");
      await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeLessThan(24);
    }
  });
});
