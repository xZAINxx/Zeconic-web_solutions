// Read-only smoke check. Never submit a valid inquiry or a chat message.
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright-core";

const site = "https://websolutions.zeconic.com";
const base = process.argv.includes("--local")
  ? "http://127.0.0.1:" + (process.env.PORT || 3001)
  : site;
const routes = [
  "",
  "/services",
  "/pricing",
  "/about",
  "/portfolio",
  "/contact",
];

async function read(path) {
  const res = await fetch(base + path, {
    signal: AbortSignal.timeout(15000),
    redirect: "error",
  });
  assert.equal(res.status, 200, path + " returned " + res.status);
  return res.text();
}

async function ready() {
  const stop = Date.now() + (process.argv.includes("--wait") ? 300000 : 0);
  for (;;) {
    try {
      const home = await read("/");
      assert(
        home.includes('id="hero-title"') && home.includes("zeconic-mark.webp"),
        "The domain is still serving a different homepage.",
      );
      return;
    } catch (err) {
      if (Date.now() >= stop) throw err;
      console.log("Waiting for the redesigned homepage on", base);
      await delay(10000);
    }
  }
}

await ready();
const sitemap = await read("/sitemap.xml");
assert((await read("/robots.txt")).includes(site + "/sitemap.xml"));
for (const path of routes) {
  const url = site + path;
  const html = await read(path || "/");
  assert(
    sitemap.includes("<loc>" + url + "</loc>"),
    url + " missing from sitemap",
  );
  assert(
    html.includes('rel="canonical" href="' + url + '"'),
    url + " canonical",
  );
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, url + " heading");
}
console.log(
  "Passed all six pages, canonical links, sitemap and robots on",
  base,
);

// An empty body cannot reach the provider on this release.
const invalid = await fetch(base + "/api/contact", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: "{}",
  redirect: "error",
  signal: AbortSignal.timeout(15000),
});
assert.equal(invalid.status, 400);
assert.equal((await invalid.json()).ok, false);

const browser = await chromium.launch({ channel: "chrome" });
let deliveryReady = true;
try {
  for (const width of [1366, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      isMobile: width === 390,
      hasTouch: width === 390,
    });
    page.setDefaultTimeout(18000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.name));
    await page.route("**/api/contact", (route) => route.abort());
    await page.goto(base + "/contact?plan=Growth&needs=editor,analytics");
    const notes = page.locator("#contact-message");
    const original = await notes.inputValue();
    assert(original.includes("Growth") && original.includes("analytics"));
    const action = await page.locator(".form-actions button").innerText();
    deliveryReady &&= action.includes("Send message");
    const launch = page.getByRole("button", { name: "Chat with Zenix" });
    await launch.press("Enter");
    const dialog = page.locator("#chatbase-bubble-window");
    const composer = dialog.frameLocator("iframe").locator("textarea").first();
    await composer.waitFor();
    assert(await composer.isEditable(), "Chat composer is unavailable");
    await composer.focus();
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.locator("#contact-chat:focus").waitFor();
    assert.equal(await notes.inputValue(), original);
    await page.locator(".site-header .nav-logo").click();
    await page.waitForURL(base + "/");
    await page.locator("#chatbase-bubble-button").waitFor();
    await page.waitForTimeout(650);
    assert.equal(await page.evaluate(() => scrollY), 0);
    assert.equal(
      await page.locator('script[src*="chatbase.co/embed"]').count(),
      1,
    );
    assert.deepEqual(errors, []);
    console.log(
      width + "px passed quote, chat, Escape, focus and home navigation.",
    );
    await page.close();
  }
} finally {
  await browser.close();
}
assert(
  deliveryReady,
  "Contact is using email drafts. Check Vercel Production delivery settings and redeploy.",
);
console.log(
  "The form is configured and the chat composer opens. Confirm receipt and a real reply separately.",
);
