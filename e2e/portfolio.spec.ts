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

test("hero portrait stays separate from the architecture illustration", async ({
  page,
}) => {
  await page.goto("/");
  const portrait = page.getByRole("img", { name: "Portrait of Shubham Parab" });
  await expect(portrait).toBeVisible();
  await expect(
    page.locator("#home").getByRole("img", {
      name: /Isometric illustration of a layered enterprise system/i,
    }),
  ).toHaveCount(0);

  await page.locator("#architecture").scrollIntoViewIfNeeded();
  await expect(
    page.locator("#architecture").getByRole("img", {
      name: /Isometric illustration of a layered enterprise system/i,
    }),
  ).toBeVisible();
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

test("nexflow case study shows demonstration screenshots", async ({ page }) => {
  await page.goto("/projects/nexflow");
  await expect(
    page.getByRole("img", {
      name: /NEXFLOW dashboard from the product demonstration/i,
    }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Product screens" })).toBeVisible();
  await expect(page.getByRole("img", { name: /NEXFLOW light-theme dashboard/i })).toBeVisible();
  await page.getByRole("button", { name: "Projects", exact: true }).click();
  await expect(page.getByRole("img", { name: /NEXFLOW projects list/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /View demonstration/i })).toHaveAttribute(
    "href",
    /drive\.google\.com/,
  );
});

test("case study keeps projects active and sidebar navigation working", async ({
  page,
}) => {
  await page.goto("/#projects");
  await page.getByRole("link", { name: "Read case study" }).click();
  await expect(page).toHaveURL(/\/projects\/nexflow$/);
  await expect(page.getByRole("heading", { name: "NEXFLOW", exact: true })).toBeVisible();

  const desktopNav = page.getByRole("navigation", { name: "Primary" });
  if (await desktopNav.isVisible()) {
    await expect(
      desktopNav.getByRole("link", { name: "Projects", exact: true }),
    ).toHaveAttribute("aria-current", "true");
    await desktopNav.getByRole("link", { name: "About", exact: true }).click();
  } else {
    await page.getByRole("button", { name: /Open navigation/i }).click();
    await expect(
      page
        .getByRole("navigation", { name: "Mobile" })
        .getByRole("link", { name: "Projects", exact: true }),
    ).toHaveAttribute("aria-current", "true");
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "About", exact: true })
      .click();
  }

  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator("#about")).toBeVisible();

  await page.goto("/projects/nexflow");
  await page.getByRole("link", { name: /Back to projects/i }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeVisible();
});

test("contact form validates empty submission", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: /Send message/i }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByText("Enter a subject.")).toBeVisible();
  await expect(
    page.getByText("Write a message of at least 20 characters."),
  ).toBeVisible();
});

test("contact form sends once, then resets after success", async ({ page }) => {
  let requestCount = 0;
  await page.route("**/api/contact", async (route) => {
    requestCount += 1;
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ message: "Message sent." }),
    });
  });

  await page.goto("/#contact");
  await page.getByRole("textbox", { name: "Name" }).fill("Alex Recruiter");
  await page.getByRole("textbox", { name: "Email" }).fill("alex@example.com");
  await page.getByRole("textbox", { name: "Subject" }).fill("Full Stack role");
  await page
    .getByRole("textbox", { name: "Message" })
    .fill("We would like to discuss a Full Stack Developer opportunity.");

  const sendButton = page.getByRole("button", { name: /Send message/i });
  await sendButton.dblclick();
  await expect(page.getByRole("button", { name: /Sending/i })).toBeDisabled();
  await expect(page.getByText("Message sent. I will reply by email.")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Name" })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "Subject" })).toHaveValue("");
  await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("");
  await expect(page.getByText("Enter your name.")).toHaveCount(0);
  expect(requestCount).toBe(1);
});

test("signature cursor appears for fine pointers and stays off on touch layouts", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await expect(page.locator(".signature-cursor")).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveClass(/has-signature-cursor/);
    return;
  }

  await expect(page.locator(".signature-cursor")).toHaveCount(1);
  await expect
    .poll(async () => {
      await page.mouse.move(240, 180);
      await page.mouse.move(280, 210);
      return page.locator("html").evaluate((node) => node.classList.contains("has-signature-cursor"));
    })
    .toBe(true);
  await expect(page.locator(".signature-cursor")).toHaveAttribute("data-visible", "true");
  await page.getByRole("link", { name: "View projects" }).hover();
  await expect(page.locator(".signature-cursor")).toHaveAttribute("data-mode", "button");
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
