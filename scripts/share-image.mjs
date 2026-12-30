// Capture the real, reduced-motion hero at link-preview size using a local build.
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto("http://127.0.0.1:" + (process.env.PORT || "3001"));
  await page.locator(".network-control").waitFor({ state: "attached" });
  await page.addStyleTag({
    content: `
    .site-header, .hero-actions, .hero-skip { display: none }
    .hero-layout { min-height: 630px; padding: 52px 0 }
    .hero-art { width: 54%; top: 50%; right: -4% }
    .hero-copy h1 { font-size: 84px; margin-top: 50px }
    .hero-description {font-size: 21px; max-width:500px; text-wrap: pretty}
    .hero-copy img { width: 276px; height: auto }
  `,
  });
  await page.evaluate(async () => {
    const logo = document.querySelector(".nav-logo").cloneNode();
    logo.removeAttribute("srcset");
    logo.src = "/zeconic-logo.png";
    document.querySelector(".hero-copy").prepend(logo);
    await Promise.all([
      logo.decode(),
      document.querySelector(".hero-art img").decode(),
      document.fonts.ready,
    ]);
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
  });
  await page.locator(".studio-hero").screenshot({
    path: fileURLToPath(
      new URL("../public/zeconic-share.jpg", import.meta.url),
    ),
    quality: 94,
  });
} finally {
  await browser.close();
}
