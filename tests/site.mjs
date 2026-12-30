// Exercise the rendered site against a local production build. No live email.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium, firefox, webkit } from "playwright-core";

const require = createRequire(import.meta.url);
const url = "http://127.0.0.1:" + (process.env.PORT || "3001");
const engine = process.env.TEST_BROWSER || "chrome";
assert(
  ["chrome", "webkit", "firefox"].includes(engine),
  "Invalid TEST_BROWSER",
);
const browser =
  engine === "chrome"
    ? await chromium.launch({ channel: "chrome" })
    : await (engine === "webkit" ? webkit : firefox).launch();
// macOS WebKit uses Option-Tab to include links and buttons in tab order.
const nextLink =
  engine === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
console.log("Testing", engine, browser.version());
const exceptions = [];
const routes = [
  "",
  "services",
  "portfolio",
  "about",
  "pricing",
  "contact",
  "missing-page",
];
async function pageFor(
  width,
  reducedMotion = "reduce",
  javaScriptEnabled = true,
) {
  const page = await browser.newPage({
    viewport: { width, height: width < 760 ? 844 : 870 },
    isMobile: width < 760 && engine !== "firefox",
    hasTouch: width < 760,
    reducedMotion,
    javaScriptEnabled,
  });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (err) => exceptions.push(err.message));
  // All valid submissions are intercepted. Individual scenarios replace the response.
  await page.route("**/api/contact", (route) => route.abort());
  // Keep third-party launcher content out of the first-party accessibility scan.
  await page.route("https://www.chatbase.co/embed.min.js", (route) =>
    route.abort(),
  );
  return page;
}
async function open(page, path = "") {
  const response = await page.goto(url + "/" + path);
  assert.equal(response.status(), path === "missing-page" ? 404 : 200);
  await page.evaluate(() => document.fonts.ready);
}
async function audit(page, label) {
  if (!(await page.evaluate(() => !!window.axe)))
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const violations = await page.evaluate(async () => {
    const result = await window.axe.run({
      runOnly: {
        type: "tag",
        values: [
          "wcag2a",
          "wcag2aa",
          "wcag21a",
          "wcag21aa",
          "wcag22aa",
          "best-practice",
        ],
      },
    });
    return result.violations.map((v) => [
      v.id,
      v.nodes.map((node) => node.target.join(" ")),
    ]);
  });
  assert.deepEqual(violations, [], label + " accessibility");
}
async function reviewRoutes(width) {
  const page = await pageFor(width);
  try {
    for (const path of routes) {
      await open(page, path);
      assert.equal(await page.locator("main h1").count(), 1);
      if (path !== "missing-page") {
        const base = "https://websolutions.zeconic.com";
        const canonical = path ? base + "/" + path : base;
        assert.equal(
          await page.locator("link[rel=canonical]").getAttribute("href"),
          canonical,
        );
        assert.equal(
          await page.locator('meta[property="og:url"]').getAttribute("content"),
          canonical,
        );
        assert.equal(
          await page
            .locator('meta[property="og:title"]')
            .getAttribute("content"),
          await page.title(),
        );
        assert.equal(
          await page
            .locator('meta[property="og:image"]')
            .getAttribute("content"),
          base + "/zeconic-share.jpg",
        );
      }
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth === innerWidth,
        ),
        "Overflow on " + path + " at " + width,
      );
      const missing = await page.evaluate(() =>
        Array.from(document.querySelectorAll('main a[href^="#"]'))
          .filter((a) => !document.getElementById(a.hash.slice(1)))
          .map((a) => a.hash),
      );
      assert.deepEqual(missing, []);
      if (path === "services") {
        const sizes = await page
          .locator(".chapter-visual")
          .evaluateAll((items) =>
            items.map((item) => [item.clientWidth, item.clientHeight]),
          );
        assert.equal(sizes.length, 3);
        assert(
          sizes.every(([w, h]) => w > 200 && h > 200),
          "All three demos need space on " + width,
        );
      }
      await audit(page, path + " at " + width);
    }
    console.log(
      "Passed route, link preview, heading, anchor, overflow and axe checks at",
      width,
    );
  } finally {
    await page.close();
  }
}
async function inquiry() {
  const page = await pageFor(390);
  try {
    const get = (selector) => page.locator(selector);
    await open(page);
    await get('[aria-label="Open menu"]').focus();
    await page.keyboard.press("Enter");
    await get("#mobile-nav").waitFor();
    await page.keyboard.press(nextLink);
    await get('#mobile-nav a[href="/"]:focus').waitFor();
    await page.keyboard.press("Escape");
    await get('[aria-label="Open menu"]:focus').waitFor();
    await get('[aria-label="Open menu"]').click();
    await page.mouse.click(2, 600);
    await get("#mobile-nav").waitFor({ state: "hidden" });
    console.log("Passed mobile menu, Escape, focus return and outside click");
    for (const [anchor, type] of [
      ["web-development", "website"],
      ["ai-chatbots", "ai-chatbot"],
      ["social-media", "social-media"],
    ]) {
      await open(page);
      await get('main a[href="/services#' + anchor + '"]').click();
      await page.waitForURL("**/services#" + anchor);
      await page.waitForFunction((id) => {
        const top = document
          .getElementById(id)
          ?.querySelector("h2")
          ?.getBoundingClientRect().top;
        return top > 75 && top < 360;
      }, anchor);
      await get("#" + anchor + " .studio-button").click();
      await page.waitForURL("**/contact?service=" + type);
      assert.equal(
        await get('[name="projectType"]:checked').inputValue(),
        type,
      );
    }
    await open(page, "pricing");
    const tabs = get('[role="tab"]');
    await tabs.first().focus();
    await page.keyboard.press("ArrowRight");
    await get("table").waitFor();
    assert.equal(await get("tbody tr").count(), 7);
    await page.keyboard.press("ArrowRight");
    await page.getByRole("heading", { name: "Starter" }).waitFor();
    await page.keyboard.press("Home");
    const expectPlan = async (name) =>
      page.getByRole("heading", { name, exact: true }).waitFor();
    await expectPlan("Starter");
    await get('[type="checkbox"]').nth(1).check();
    await expectPlan("Growth");
    await get('[type="checkbox"]').nth(3).check();
    await expectPlan("Pro");
    await tabs.nth(1).click();
    await tabs.first().click();
    await expectPlan("Pro");
    await page.getByRole("link", { name: "Get Pro quote" }).click();
    await page.waitForURL("**/contact?plan=Pro*");
    assert.equal(
      await get("link[rel=canonical]").getAttribute("href"),
      "https://websolutions.zeconic.com/contact",
    );
    const draft = await get("#contact-message").inputValue();
    assert(
      draft.includes("Pro") &&
        draft.includes("editor") &&
        draft.includes("chatbot"),
    );
    assert.equal(
      await get('[name="projectType"]:checked').inputValue(),
      "website",
    );
    await get('[value="social-media"]').check();
    assert.equal(await get("#contact-message").inputValue(), "");
    await get('[value="website"]').check();
    assert.equal(await get("#contact-message").inputValue(), draft);
    let requests = 0;
    const submissions = [];
    await page.route("**/api/contact", async (route) => {
      requests++;
      submissions.push(route.request().postDataJSON());
      await new Promise((r) => setTimeout(r, 300));
      await route.fulfill(
        requests === 1
          ? {
              status: 500,
              json: { ok: false, error: "Simulated delivery failure" },
            }
          : { status: 200, json: { ok: true } },
      );
    });
    await get("#contact-name").fill("  ");
    await get("#contact-email").fill("test@example.com");
    assert.equal(await get("form").evaluate((f) => f.checkValidity()), false);
    await get("#contact-name").fill("Example");
    const submit = get("form .form-actions button[type=submit]");
    const configured = (await submit.innerText()).includes("Send message");
    await submit.click();
    if (configured) {
      await get("fieldset[disabled]").first().waitFor();
      await get("form [role=alert]").waitFor();
      assert.equal(await get("#contact-message").inputValue(), draft);
      await get('form button[value="draft"]').click();
    }
    const draftLink = get(".email-draft a");
    await draftLink.waitFor();
    const mail = new URL(await draftLink.getAttribute("href"));
    assert.equal(mail.protocol, "mailto:");
    assert.equal(mail.pathname, "info@zeconic.com");
    assert(mail.searchParams.get("body").includes(draft.trim()));
    assert(mail.searchParams.get("body").includes("test@example.com"));
    assert.equal(await get(".message-sent").count(), 0);
    await audit(page, "email draft");
    await page.getByRole("button", { name: "Edit details" }).click();
    assert.equal(await get("#contact-message").inputValue(), draft);
    assert.equal(await get("#contact-name").inputValue(), "Example");
    if (configured) {
      await submit.click();
      await get(".message-sent").waitFor();
      assert.equal(requests, 2);
      assert.deepEqual(submissions[0], submissions[1]);
      assert.equal(submissions[0].message, draft);
      await get(".message-sent button").click();
      assert.equal(await get("#contact-name").inputValue(), "");
      assert.equal(await get("[name=projectType]:checked").count(), 0);
    } else {
      await get("#contact-message").fill(
        "Long inquiry & details. ".repeat(190),
      );
      await submit.click();
      await draftLink.waitFor();
      assert(!(await draftLink.getAttribute("href")).includes("body="));
      assert((await get(".email-draft textarea").inputValue()).length > 4500);
      assert.equal(requests, 0);
    }
    await open(page, "contact?plan=Growth&needs=editor,unrecognized,editor");
    assert(
      !(await get("#contact-message").inputValue()).includes("unrecognized"),
    );
    await get("#contact-message").fill("Please keep this note.");
    await get('[value="ai-chatbot"]').check();
    assert.equal(
      await get("#contact-message").inputValue(),
      "Please keep this note.",
    );
    console.log(
      "Passed service links, scope changes, keyboard tabs, prefill, draft and",
      configured ? "failed delivery, retry and reset" : "offline copy fallback",
    );
  } finally {
    await page.close();
  }
}
async function examples() {
  const page = await pageFor(1366);
  try {
    await open(page);
    const get = (s) => page.locator(s);
    await page.keyboard.press(nextLink);
    await page.keyboard.press("Enter");
    await get("main:focus").waitFor();
    await get(".chat-prompts button").nth(1).click();
    await get(".chat-answer a[href*=editor]").waitFor();
    await get(".chat-title button").click();
    assert.equal(await get(".chat-answer").count(), 0);
    await get(".service-choice button").last().click();
    await get('[aria-label="Next sample post"]').click();
    assert.match(await get(".post-tools").innerText(), /2 of 3/);
    await get(".service-choice button").first().click();
    await get(".preview-tools button").nth(1).click();
    await get(".preview-stage .is-mobile").waitFor();
    await get(".preview-tools button").last().click();
    await get("dialog[open]").waitFor();
    const viewport = get(".dialog-viewport");
    const fits = () =>
      viewport.evaluate(
        (el) =>
          el.scrollWidth <= el.clientWidth + 1 &&
          el.scrollHeight <= el.clientHeight + 1,
      );
    assert(await fits());
    await get("dialog [aria-label='Desktop']").click();
    await get("dialog .is-desktop").waitFor();
    await page.setViewportSize({ width: 320, height: 700 });
    assert(await fits());
    await get('dialog [aria-label="Zoom in"]').click();
    assert(!(await fits()));
    await get('dialog [aria-label="Fit preview to window"]').click();
    assert(await fits());
    await audit(page, "Narrow project viewer");
    await page.keyboard.press("Escape");
    await get("dialog[open]").waitFor({ state: "detached" });
    const trigger = get('.preview-tools [aria-haspopup="dialog"]:focus');
    await trigger.waitFor();
    await page.keyboard.press("Enter");
    await get("dialog[open]").waitFor();
    await get('dialog [aria-label="Close preview"]').click();
    await trigger.waitFor();
    await page.setViewportSize({ width: 1366, height: 870 });
    await open(page, "about");
    await get(".structure button").click();
    assert.equal(await get(".structure").getAttribute("data-frame"), "true");
    console.log(
      "Passed keyboard skip, chat example, posts, device viewer, modal and drawing",
    );
  } finally {
    await page.close();
  }
}
async function motion() {
  const page = await pageFor(1366, "no-preference");
  try {
    await open(page);
    const get = (s) => page.locator(s);
    await get(".network-control").click();
    await get('[aria-label="Play background animation"]').click();
    await page.locator(".hero-skip").click();
    await page.waitForFunction(
      () =>
        Math.abs(document.querySelector("#work").getBoundingClientRect().top) <
        2,
    );
    await get(".work-heading a").focus();
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press(nextLink);
      await page.waitForFunction((i) => {
        const a = document.querySelectorAll(".work-item")[i];
        const { left, right } = a.getBoundingClientRect();
        return a === document.activeElement && left >= 0 && right <= innerWidth;
      }, i);
    }
    for (const stage of ["Design", "Build", "Launch", "Discovery"]) {
      await get(".process-selector")
        .getByRole("button", { name: stage })
        .click();
      await page.waitForFunction(
        (label) =>
          document.querySelector(".process-selector [aria-pressed=true]")
            ?.innerText === label,
        stage,
      );
      await page.waitForFunction(
        () =>
          getComputedStyle(
            document.querySelector('.process-step[data-current="true"] > div'),
          ).opacity === "1",
      );
    }
    for (const width of [959, 768, 390, 320, 1366]) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForFunction(
        () => document.documentElement.scrollWidth === innerWidth,
      );
      if (width < 960) {
        await page.waitForFunction(
          () =>
            document.querySelector(".work-track").getBoundingClientRect()
              .left >= -1,
        );
      }
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await get(".network-control").waitFor({ state: "hidden" });
    await get(".work-controls").waitFor({ state: "hidden" });
    assert.equal(await get(".process-visual").isVisible(), false);
    await page.waitForFunction(
      () => !document.documentElement.classList.contains("lenis"),
    );
    console.log(
      "Passed pause, keyboard gallery, timeline controls and reduced motion",
    );
  } finally {
    await page.close();
  }
}
async function fallbacks() {
  const page = await pageFor(390, "reduce", false);
  try {
    // With scripting disabled, Firefox never resolves document.fonts.ready.
    // Only native HTML navigation and the email fallback are needed here.
    await page.goto(url + "/");
    assert(await page.locator('nav[aria-label="Site links"]').isVisible());
    await page.goto(url + "/contact");
    assert(await page.locator("main form").isHidden());
    assert(await page.locator("main noscript a").isVisible());
    console.log("Passed no-script navigation and email");
  } finally {
    await page.close();
  }
}

async function returnHome() {
  for (const width of [1366, 390]) {
    const page = await pageFor(width, "no-preference");
    try {
      await open(page, "contact");
      await page.locator(".nav-logo").first().click();
      await page.waitForURL(url + "/");
      await page.locator("#hero-title").waitFor();
      // Let the browser finish any unintended native smooth scroll.
      await page.waitForTimeout(650);
      assert.equal(
        await page.evaluate(() => scrollY),
        0,
        "Logo should return to the hero",
      );
    } finally {
      await page.close();
    }
  }
  console.log("Passed desktop and mobile return to the hero");
}

try {
  for (const test of [
    examples,
    inquiry,
    motion,
    fallbacks,
    returnHome,
    () => reviewRoutes(1366),
    () => reviewRoutes(390),
  ]) {
    try {
      await test();
    } catch (e) {
      console.error(e);
      process.exitCode = 1;
    }
  }
  assert.deepEqual(exceptions, []);
} finally {
  await browser.close();
}
