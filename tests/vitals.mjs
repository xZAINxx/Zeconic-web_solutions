// A lab sample of the local production build. Results are per visit, never
// field percentiles. Only the test browser receives the web-vitals script.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";

const origin = "http://127.0.0.1:" + (process.env.PORT || "3001");
const library = await readFile(
  new URL(
    "../node_modules/web-vitals/dist/web-vitals.iife.js",
    import.meta.url,
  ),
  "utf8",
);
const init =
  library +
  `
  window.scores = {};
  for (const key of ["LCP", "CLS", "INP"]) {
    webVitals["on" + key](metric => { scores[key] = metric.value; },
      { reportAllChanges: true, durationThreshold: 16 });
  }
`;
const paths = [
  "/",
  "/services",
  "/portfolio",
  "/about",
  "/pricing",
  "/contact",
  "/",
  "/",
];
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});

async function sample(profile, path) {
  const mobile = profile !== "desktop";
  const slow = profile === "constrained-phone";
  const page = await browser.newPage({
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1366, height: 870 },
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: slow ? 2 : 1,
    reducedMotion: "no-preference",
  });
  try {
    page.setDefaultTimeout(18000);
    if (slow) {
      const session = await page.context().newCDPSession(page);
      await session.send("Network.enable");
      await session.send("Network.setCacheDisabled", { cacheDisabled: true });
      await session.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 1600000 / 8,
        uploadThroughput: 750000 / 8,
        connectionType: "cellular4g",
      });
      await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    }
    await page.addInitScript({ content: init });
    const response = await page.goto(origin + path, { timeout: 60000 });
    assert.equal(response.status(), 200);
    await page.waitForTimeout(slow ? 1200 : 950);
    const press = (selector) => {
      const item = page.locator(selector).first();
      return mobile ? item.tap() : item.click();
    };
    if (mobile) {
      await press('[aria-label="Open menu"]');
      await page.waitForTimeout(300);
      await press('[aria-label="Close menu"]');
    }
    switch (path) {
      case "/":
        await press(".network-control");
        await page.waitForTimeout(260);
        await press(".network-control");
        break;
      case "/services":
        await press("summary");
        break;
      case "/portfolio":
        await press('.preview-tools [aria-label="Mobile"]');
        break;
      case "/about":
        await press(".structure button");
        break;
      case "/pricing":
        await press('input[type="checkbox"]');
        await page.waitForTimeout(200);
        await page.getByRole("tab", { name: "Compare" }).click();
        break;
      case "/contact":
        await press("#contact-name");
        await page.keyboard.type("Example", { delay: 80 });
        break;
    }
    // Give Event Timing entries a chance to arrive before ending this visit.
    await page.waitForTimeout(750);
    if (!(await page.evaluate(() => Number.isFinite(window.scores.INP)))) {
      await page.keyboard.press("Tab");
      await page.keyboard.press("Shift+Tab");
      await page.waitForTimeout(500);
    }
    const { LCP, INP, CLS } = await page.evaluate(() => window.scores);
    assert(
      [LCP, INP, CLS].every(Number.isFinite),
      "Incomplete sample for " + profile + " " + path,
    );
    console.log(
      [profile, path, Math.round(LCP), Math.round(INP), CLS.toFixed(6)].join(
        ",",
      ),
    );
  } finally {
    await page.close();
  }
}

try {
  console.log("profile,route,LCP_ms,INP_ms,CLS");
  for (const profile of ["desktop", "phone", "constrained-phone"]) {
    for (const path of paths) await sample(profile, path);
  }
} finally {
  await browser.close();
}
