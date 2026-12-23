import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function goToProjects(page: import("@playwright/test").Page) {
  const desktopLink = page.getByRole("navigation", { name: "Primary" }).getByRole("link", {
    name: "Projects",
  });
  if (await desktopLink.isVisible()) {
    await desktopLink.click();
    return;
  }

  await page.getByRole("button", { name: /Open navigation/i }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Projects" }).click();
}

test("homepage presents identity and working navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Shubham Parab/i })).toBeVisible();
  await goToProjects(page);
  await expect(page.locator("#projects")).toBeInViewport();
});

test("resume download and project links are real", async ({ page }) => {
  await page.goto("/");
  const resume = page.getByRole("link", { name: /Download resume/i }).first();
  await expect(resume).toHaveAttribute("href", "/assets/documents/Shubham-Parab-Resume.pdf");

  await expect(page.getByRole("link", { name: /View demonstration/i })).toHaveAttribute(
    "href",
    /drive\.google\.com/,
  );
  await expect(page.getByRole("link", { name: /Visit live website/i })).toHaveAttribute(
    "href",
    "https://www.uvxcel.com/",
  );
});

test("contact form validates empty submission", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: /Send message/i }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
});

test("theme switcher can select light theme", async ({ page }) => {
  await page.goto("/");
  const openNav = page.getByRole("button", { name: /Open navigation/i });
  if (await openNav.isVisible()) {
    await openNav.click();
  }
  const light = page.getByRole("radio", { name: /Light theme/i }).locator("visible=true");
  await light.click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
});

test("mobile navigation opens and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: /Open navigation/i }).click();
  await expect(page.getByRole("dialog", { name: /Navigate/i })).toBeVisible();
  await page.getByRole("dialog", { name: /Navigate/i }).getByRole("button", { name: /Close navigation/i }).click();
  await expect(page.getByRole("dialog", { name: /Navigate/i })).toHaveCount(0);
});

test("homepage has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact ?? ""),
  );
  expect(serious).toEqual([]);
});
