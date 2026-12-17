import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const representatives = ["/", "/services", "/projects", "/demos", "/industries", "/contact", "/start-a-project", "/booking", "/roi-calculator"];
const productionBaseUrl = "http://127.0.0.1:3001";

function screenshotDirectory(width: number) {
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

async function overflowingElements(page: import("@playwright/test").Page) {
  return page.evaluate(() => Array.from(document.querySelectorAll("*")).filter((element) => {
    const box = element.getBoundingClientRect();
    return box.right > window.innerWidth + 1 || box.left < -1;
  }).slice(0, 5).map((element) => { const box = element.getBoundingClientRect(); return `${element.tagName}.${element.className} [${Math.round(box.left)},${Math.round(box.right)}] ${element.textContent?.trim().slice(0, 50)}`; }));
}

test("every sitemap URL renders without console errors or horizontal overflow", async ({ page, request }) => {
  const sitemap = await request.get(`${productionBaseUrl}/sitemap.xml`);
  expect(sitemap.ok()).toBeTruthy();
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  const uniqueUrls = Array.from(new Set(urls.filter((url) => url !== "/sitemap.xml")));
  expect(uniqueUrls.length).toBeGreaterThan(40);
  const failures: string[] = [];
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const url of uniqueUrls) {
    const errors: string[] = [];
    const handler = (message: { type(): string; text(): string }) => { if (message.type() === "error") errors.push(message.text()); };
    page.on("console", handler);
    const response = await page.goto(`${productionBaseUrl}${url}`, { waitUntil: "domcontentloaded" });
    const width = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    page.off("console", handler);
    if (!response?.ok() || !width || errors.length) failures.push(`${url}: status=${response?.status()} overflow=${!width} console=${errors.join(" | ")}`);
  }
  expect(failures, failures.join("\n")).toEqual([]);
});

test("representative public pages fit every required viewport and capture screenshots", async ({ page }) => {
  const root = path.join(process.cwd(), "artifacts", "screenshots");
  const failures: string[] = [];
  for (const width of widths) {
    const directory = path.join(root, screenshotDirectory(width));
    fs.mkdirSync(directory, { recursive: true });
    await page.setViewportSize({ width, height: 900 });
    for (const route of representatives) {
      const response = await page.goto(`${productionBaseUrl}${route}`, { waitUntil: "domcontentloaded" });
      const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
      const filename = `${route === "/" ? "home" : route.slice(1)}-${width}.png`;
      await page.screenshot({ path: path.join(directory, filename), fullPage: false });
      if (!response?.ok() || !fits) failures.push(`${route} at ${width}px: status=${response?.status()} overflow=${!fits} offenders=${(await overflowingElements(page)).join(", ")}`);
    }
  }
  expect(failures, failures.join("\n")).toEqual([]);
});
