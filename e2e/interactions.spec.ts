import { expect, test, type Page } from "@playwright/test";

async function waitForClientShell(page: Page) {
  await expect(page.locator("#main-content")).toBeVisible();
  await expect(
    page
      .getByRole("button", { name: "Open navigation" })
      .or(page.getByRole("radio", { name: "Dark theme" })),
  ).toBeVisible();
}

async function openPalette(page: Page) {
  await waitForClientShell(page);
  await page.keyboard.press("Control+K");
  await expect(page.getByRole("dialog", { name: "Command palette" })).toBeVisible();
}

test("skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/");
  await waitForClientShell(page);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await expect(page).toHaveURL(/#main-content$/);
});

test("technology tabs, skill selection, and keyboard switching work", async ({
  page,
}) => {
  await page.goto("/#skills");
  await page.getByRole("tab", { name: "Backend" }).click();
  await expect(page.getByRole("tab", { name: "Backend" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.locator("#skills").getByRole("button", { name: "Java", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Java", exact: true })).toBeVisible();
  await expect(page.getByText("Used with Spring Boot for NEXFLOW")).toBeVisible();

  await page.getByRole("tab", { name: "Frontend" }).click();
  await page.getByRole("tab", { name: "Frontend" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Backend" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("about disclosure and experience tooltips open and close", async ({
  page,
}) => {
  await page.goto("/#about");
  await waitForClientShell(page);
  const approach = page.getByRole("button", { name: "Working approach" });
  await expect(approach).toBeVisible();
  await approach.click();
  await expect(approach).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("My work sits between interface quality")).toBeVisible();
  await approach.click();
  await expect(approach).toHaveAttribute("aria-expanded", "false");

  await page.goto("/#experience");
  await waitForClientShell(page);
  await expect
    .poll(async () =>
      page.locator("#experience").evaluate((element) =>
        Math.round(element.getBoundingClientRect().top),
      ),
    )
    .toBeLessThan(180);
  const rbac = page.getByRole("button", { name: "What RBAC means" });
  await rbac.click();
  await expect(rbac).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("tooltip")).toContainText("Role-based access control");
});

test("project filters show the matching work", async ({ page }) => {
  await page.goto("/#projects");
  await page.getByRole("button", { name: "Flagship" }).click();
  await expect(page.getByRole("heading", { name: "NEXFLOW", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "UVXCEL Corporate Website" })).toHaveCount(0);

  await page.getByRole("button", { name: "Live website" }).click();
  await expect(page.getByRole("heading", { name: "UVXCEL Corporate Website" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "NEXFLOW", exact: true })).toHaveCount(0);

  await page.getByRole("button", { name: "Resume", exact: true }).click();
  await expect(page.getByRole("heading", { name: /DMS Workflow/ })).toBeVisible();

  await page.getByRole("group", { name: "Filter projects" }).getByRole("button", {
    name: "All",
    exact: true,
  }).click();
  await expect(page.getByRole("heading", { name: "NEXFLOW", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "UVXCEL Corporate Website" })).toBeVisible();
});

test("architecture filters and node selection update the details panel", async ({
  page,
}) => {
  await page.goto("/#architecture");
  if ((page.viewportSize()?.width ?? 0) >= 1024) {
    const heights = await page.evaluate(() => {
      const aside = document.querySelector("#architecture .architecture-aside");
      const stage = document.querySelector("#architecture .architecture-stage");
      if (!(aside instanceof HTMLElement) || !(stage instanceof HTMLElement)) {
        return null;
      }
      return {
        aside: Math.round(aside.getBoundingClientRect().height),
        stage: Math.round(stage.getBoundingClientRect().height),
        bottomDelta: Math.abs(
          Math.round(aside.getBoundingClientRect().bottom) -
            Math.round(stage.getBoundingClientRect().bottom),
        ),
      };
    });
    expect(heights).not.toBeNull();
    expect(heights?.bottomDelta).toBeLessThanOrEqual(2);
    expect(Math.abs((heights?.aside ?? 0) - (heights?.stage ?? 0))).toBeLessThanOrEqual(2);
  }
  await page.getByRole("button", { name: "Services", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Identity and organization" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "All layers" }).click();
  await page.getByRole("button", { name: /Redis Prepared locally/ }).click();
  await expect(page.getByRole("heading", { name: "Redis", exact: true })).toBeVisible();
  await expect(
    page.getByText("Application services do not use a Redis client yet."),
  ).toBeVisible();

  const status = page.getByRole("button", { name: "Implemented status" });
  await status.click();
  await expect(status).toHaveAttribute("aria-expanded", "true");
});

test("command palette navigates, copies, and closes", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await openPalette(page);
  await page.getByLabel("Search commands").fill("architecture");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#architecture$/);

  await openPalette(page);
  await page.getByLabel("Search commands").fill("zzzz-no-match");
  await expect(page.getByText("No matching commands.")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Command palette" })).toHaveCount(0);

  await openPalette(page);
  await page.getByRole("option", { name: "Copy email" }).click();
  await expect(page.getByText("Email copied")).toBeAttached();
});

test("contact copy buttons write clipboard values", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Copy Email" }).click();
  await expect(page.getByRole("button", { name: "Email copied" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(
    "shubhamp.jobs@gmail.com",
  );

  await page.getByRole("button", { name: "Copy Phone number" }).click();
  await expect(page.getByRole("button", { name: "Phone number copied" })).toBeVisible();
});

test("contact form shows API and network failures without sending mail", async ({
  page,
}) => {
  await page.goto("/#contact");
  await page.getByRole("textbox", { name: "Name" }).fill("Alex Recruiter");
  await page.getByRole("textbox", { name: "Email" }).fill("alex@example.com");
  await page.getByRole("textbox", { name: "Subject" }).fill("Full Stack role");
  await page
    .getByRole("textbox", { name: "Message" })
    .fill("We would like to discuss a Full Stack Developer opportunity.");

  await page.route("**/api/contact", async (route) => {
    await route.fulfill({
      status: 502,
      contentType: "application/json",
      body: JSON.stringify({ message: "The email provider rejected the message." }),
    });
  });
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("The email provider rejected the message.")).toBeVisible();
  await page.unroute("**/api/contact");

  await page.route("**/api/contact", async (route) => {
    await route.abort("failed");
  });
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("Network error. Please try again or email directly."),
  ).toBeVisible();
});

test("themes persist and system theme can be selected", async ({ page }) => {
  await page.goto("/");
  const openNav = page.getByRole("button", { name: /Open navigation/i });
  if (await openNav.isVisible()) {
    await openNav.click();
  }

  await page.getByRole("radio", { name: /Light theme/i }).locator("visible=true").click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).not.toHaveClass(/dark/);

  if (await openNav.isVisible()) {
    await openNav.click();
  }
  await page.getByRole("radio", { name: /System theme/i }).locator("visible=true").click();
  await expect(
    page.getByRole("radio", { name: /System theme/i }).locator("visible=true"),
  ).toHaveAttribute("aria-checked", "true");
});

test("case study carousel, gallery, tabs, and accordions work", async ({ page }) => {
  await page.goto("/projects/nexflow");
  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(page.getByText("Organization · 2 / 8")).toBeVisible();
  await page.getByRole("region", { name: "NEXFLOW product screens" }).focus();
  await page.keyboard.press("End");
  await expect(page.getByText(/8 \/ 8/)).toBeVisible();
  await page.keyboard.press("Home");
  await expect(page.getByText("Dashboard · 1 / 8")).toBeVisible();

  await page.getByRole("button", { name: "Enlarge Dashboard" }).click();
  await expect(page.getByRole("dialog", { name: "Dashboard" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await page.getByRole("dialog", { name: "Dashboard" }).getByRole("button", {
    name: "Close",
    exact: true,
  }).click();
  await expect(page.getByRole("dialog", { name: "Dashboard" })).toHaveCount(0);

  await page.getByRole("button", { name: "Enlarge Dashboard" }).click();
  await expect(page.getByRole("dialog", { name: "Dashboard" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Dashboard" })).toHaveCount(0);

  await page.getByRole("tab", { name: "Engineering" }).click();
  await expect(
    page.getByRole("button", { name: "Technology decisions" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Security considerations" }).click();
  await expect(
    page.getByRole("button", { name: "Security considerations" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("tab", { name: "Learnings" }).click();
  await expect(page.getByRole("tab", { name: "Learnings" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("resume download starts and external links keep safe new-tab attributes", async ({
  page,
}) => {
  await page.goto("/");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: /Download resume/i }).first().click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Shubham-Parab-Resume.pdf");

  for (const name of ["LinkedIn profile", "GitHub profile"]) {
    const link = page.getByRole("link", { name }).first();
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

test("404 page returns home", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Return home" }).click();
  await expect(page.getByRole("heading", { name: /Shubham Parab/i })).toBeVisible();
});

test("reduced motion hides the signature cursor", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".signature-cursor")).toHaveCount(0);
});

test("homepage loads only the active theme hero image", async ({ page }) => {
  const imageRequests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "image" || request.url().includes("/_next/image")) {
      imageRequests.push(request.url());
    }
  });

  await page.goto("/");
  await expect(
    page.getByRole("img", {
      name: /Abstract illustration of layered interface/i,
    }),
  ).toBeVisible();

  expect(imageRequests.some((url) => url.includes("dark%2Fhero-composition") || url.includes("dark/hero-composition"))).toBe(true);
  expect(imageRequests.some((url) => url.includes("light%2Fhero-composition") || url.includes("light/hero-composition"))).toBe(false);
  expect(imageRequests.some((url) => url.includes("light%2Fhero-atmosphere") || url.includes("light/hero-atmosphere"))).toBe(false);

  const openNav = page.getByRole("button", { name: /Open navigation/i });
  if (await openNav.isVisible()) {
    await openNav.click();
  }
  await page.getByRole("radio", { name: /Light theme/i }).locator("visible=true").click();
  await expect
    .poll(() =>
      imageRequests.some(
        (url) =>
          url.includes("light%2Fhero-composition") || url.includes("light/hero-composition"),
      ),
    )
    .toBe(true);
});

test("case study gallery prioritizes the first slides and learnings stay direct", async ({
  page,
}) => {
  const imageRequests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "image" || request.url().includes("/_next/image")) {
      imageRequests.push(request.url());
    }
  });

  await page.goto("/projects/nexflow");
  await expect(page.getByRole("img", { name: /NEXFLOW light-theme dashboard/i })).toBeVisible();
  expect(
    imageRequests.some((url) => url.includes("calendar.webp") || url.includes("calendar")),
  ).toBe(false);
  expect(
    imageRequests.some(
      (url) =>
        url.includes("nexflow-logo-light") || url.includes("nexflow-logo-light.webp"),
    ),
  ).toBe(false);

  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(page.getByRole("img", { name: /NEXFLOW organization overview/i })).toBeVisible();

  await page.getByRole("tab", { name: "Learnings" }).click();
  await expect(
    page.getByText("Enterprise platforms need explicit service ownership"),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Learnings" })).toHaveCount(0);
});
