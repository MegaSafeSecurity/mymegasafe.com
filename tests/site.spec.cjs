const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

test("homepage uses the approved MEGA SAFE brand hierarchy", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero-brand")).toHaveText("MEGA SAFE");
  await expect(page.locator(".hero-sub")).toHaveText("SECURITY SERVICES SDN BHD");
  await expect(page.locator(".hero-actions a").first()).toContainText("Request a Proposal");
  await expect(page.getByRole("link", { name: /Explore Our Services/i })).toHaveCount(0);
});

test("KDN licence and SSM incorporation dates remain distinct", async ({ page }) => {
  await page.goto("/");
  const credentials = page.locator("#credentials .credentials-grid article");
  await expect(credentials.nth(0)).toContainText("KDN");
  await expect(credentials.nth(0)).toContainText("SINCE 2014");
  await expect(credentials.nth(2)).toContainText("SSM");
  await expect(credentials.nth(2)).toContainText("SINCE 2003");
});

test("Explore menu opens and links to the services page", async ({ page }) => {
  await page.goto("/");
  await page.locator(".explore-toggle").click();
  const servicesLink = page.locator("#explore-panel a[href='pages/our-services.html']");
  await expect(servicesLink).toBeVisible();
  await servicesLink.click();
  await expect(page).toHaveURL(/pages\/our-services\.html$/);
  await expect(page.locator("main h1")).toContainText("Our Services");
});

test("all corporate pages load with a main heading", async ({ page }) => {
  const routes = [
    "pages/our-company.html",
    "pages/our-services.html",
    "pages/management-organisation.html",
    "pages/our-office.html",
    "pages/projects-experience.html",
    "pages/vision-mission.html"
  ];
  for (const route of routes) {
    const response = await page.goto("/" + route);
    expect(response && response.status(), route).toBe(200);
    await expect(page.locator("main h1").first(), route).toBeVisible();
  }
});

test("mobile homepage has no horizontal overflow and visible form labels", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth
  }));
  expect(widths.content).toBeLessThanOrEqual(widths.viewport);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator("#quotation-form label").first()).toContainText("Name / Contact Person");
  expect(await page.locator("#quotation-form input[name='name']").getAttribute("required")).not.toBeNull();
});

test("quotation form blocks empty submissions using native validation", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: /Send via WhatsApp/i }).click();
  const isValid = await page.locator("#quotation-form input[name='name']").evaluate((input) => input.validity.valid);
  expect(isValid).toBe(false);
});

test("media lightbox opens and closes with Escape", async ({ page }) => {
  await page.goto("/pages/media.html");
  const trigger = page.locator("[data-lightbox]").first();
  await trigger.click();
  const dialog = page.locator("#lightbox");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});


test("footer social area contains only Instagram and Facebook", async ({ page }) => {
  await page.goto("/");
  const links = page.locator(".footer-links a");
  await expect(links).toHaveCount(2);
  await expect(links.nth(0)).toHaveAttribute("href", "https://www.instagram.com/mymegasafe.security/");
  await expect(links.nth(1)).toHaveAttribute("href", "https://www.facebook.com/profile.php?id=61595541728299");
  await expect(page.locator(".footer-links p")).toHaveText("Follow MEGA SAFE");
  await expect(links.nth(0).locator("svg")).toBeVisible();
  await expect(links.nth(1).locator("svg")).toBeVisible();
});

test("responsive layouts fit common phone, tablet and desktop widths without zoom", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth
    }));
    expect(dimensions.document, `document overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body, `body overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("corporate typography uses Plus Jakarta Sans, Inter and JetBrains Mono", async ({ page }) => {
  await page.goto("/");
  const heading = await page.locator(".hero h1").evaluate((element) => getComputedStyle(element).fontFamily);
  const body = await page.locator(".hero-copy").evaluate((element) => getComputedStyle(element).fontFamily);
  const label = await page.locator(".eyebrow").first().evaluate((element) => getComputedStyle(element).fontFamily);
  expect(heading).toContain("Plus Jakarta Sans");
  expect(body).toContain("Inter");
  expect(label).toContain("JetBrains Mono");
  const fontLink = page.locator('link[href*="Plus+Jakarta+Sans"][href*="JetBrains+Mono"]');
  await expect(fontLink).toHaveCount(1);
  await expect(page.locator('link[rel="preconnect"][href="https://fonts.gstatic.com"]')).toHaveAttribute("crossorigin", "");
});

test("company information rows and quotation form fit narrow mobile screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    table: document.querySelector(".info-table")?.getBoundingClientRect().width,
    form: document.querySelector(".quotation-form")?.getBoundingClientRect().width
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.table).toBeLessThanOrEqual(dimensions.viewport);
  await page.locator("#quotation-form").scrollIntoViewIfNeeded();
  expect(await page.locator("#quotation-form").evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
});


test("security coverage presents eight vector-illustrated responsive sector cards", async ({ page }) => {
  await page.goto("/pages/sector.html");
  const cards = page.locator("#sector .coverage-card");
  await expect(cards).toHaveCount(8);
  await expect(page.locator("#sector .coverage-heading h2")).toContainText("Ready for the environments");
  await expect(cards.nth(0)).toContainText("Public facilities, ministries");
  await expect(cards.nth(7)).toContainText("Corporate functions, VIP escort");
  await expect(page.locator("#sector .coverage-card svg")).toHaveCount(8);
  await expect(page.locator("#sector .coverage-card").first()).not.toContainText(/[🏛🏢🏭🏗🏨🏬🏘🎪]/);
  await page.setViewportSize({ width: 430, height: 844 });
  const cardRows = await page.locator("#sector .coverage-card").evaluateAll((els) => els.slice(0, 2).map((el) => Math.round(el.getBoundingClientRect().top)));
  expect(cardRows[0]).toBe(cardRows[1]);
});

test("website source does not contain insecure HTTP resource URLs", async () => {
  const root = path.resolve(__dirname, "..");
  const sourceFiles = [
    "index.html",
    "pages/our-company.html",
    "pages/our-services.html",
    "pages/management-organisation.html",
    "pages/our-office.html",
    "pages/projects-experience.html",
    "pages/vision-mission.html",
    "styles.css",
    "navigation-upgrade.css",
    "typography-fix.css",
    "script.js",
    "home.css"
  ];
  const insecureFiles = sourceFiles.filter((file) =>
    /http:\/\//i.test(fs.readFileSync(path.join(root, file), "utf8"))
  );
  expect(insecureFiles).toEqual([]);
});


test("security coverage uses one gold index and no legacy coloured decoration", async ({ page }) => {
  await page.goto("/pages/sector.html");
  await expect(page.locator("#sector .coverage-index")).toHaveText(["01","02","03","04","05","06","07","08"]);
  const firstCard = page.locator("#sector .coverage-card").first();
  const styles = await firstCard.evaluate((card) => ({
    indexDisplay: getComputedStyle(card.querySelector(".coverage-index")).display,
    indexBackground: getComputedStyle(card.querySelector(".coverage-index")).backgroundColor,
    ruleDisplay: getComputedStyle(card.querySelector(".coverage-card-rule")).display,
    iconBackground: getComputedStyle(card.querySelector(".sector-icon")).backgroundImage
  }));
  expect(styles.indexDisplay).toBe("block");
  expect(styles.indexBackground).toBe("rgba(0, 0, 0, 0)");
  expect(styles.ruleDisplay).toBe("none");
  expect(styles.iconBackground).not.toBe("none");
  for (const [width, columns] of [[1440,4],[768,2],[375,1]]) {
    await page.setViewportSize({ width, height: 900 });
    const actual = await page.locator("#sector .coverage-grid").evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length);
    expect(actual, `coverage columns at ${width}px`).toBe(columns);
  }
});


test("five top-nav items and drawer anchors all resolve", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(".icon-menu a")).toHaveCount(5);
  const broken = await page.locator('a[href^="#"]').evaluateAll((els) => els.map((e) => e.getAttribute("href")).filter((h) => !document.querySelector(h)));
  expect(broken).toEqual([]);
  await page.locator(".explore-toggle").click();
  await expect(page.locator("#explore-panel")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#explore-panel")).toBeHidden();
});

test("removals, copy, pills, images and console are correct", async ({ page, context }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && !/fonts\.g/.test(m.location().url) && errors.push(m.text()));
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText(/Paid-up|601,000|Board of directors|Thein Phin/);
  await expect(page.locator("[data-copy], .numbered")).toHaveCount(0);
  await page.locator(".pills").getByText("Industrial", { exact: true }).click();
  expect(await page.evaluate(() => new FormData(document.querySelector("#quotation-form")).get("premises"))).toBe("Industrial");
  const broken = await page.locator("img[src]:not([src=''])").evaluateAll(async (els) => (await Promise.all(els.map(async (i) => { i.loading = "eager"; try { await i.decode(); return null; } catch { return i.src; } }))).filter(Boolean));
  expect(broken).toEqual([]);
  expect(errors).toEqual([]);
});

test("moved sections have their own pages with working links, images and social icons", async ({ page }) => {
  for (const name of ["director-message", "sector", "projects-experience", "media", "our-company", "our-office", "our-services", "vision-mission", "management-organisation"]) {
    const res = await page.goto(`/pages/${name}.html`);
    expect(res.status(), name).toBe(200);
    await expect(page.locator(".footer-socials svg"), name).toHaveCount(2);
    const links = await page.locator("a[href], img[src]:not([src=''])").evaluateAll((els) => els.map((e) => e.href || e.src).filter((u) => u.startsWith(location.origin)));
    for (const url of new Set(links)) expect((await page.request.get(url.split("#")[0])).status(), url).toBe(200);
  }
  await page.goto("/");
  for (const id of ["director-message", "sector", "projects-preview", "media"]) await expect(page.locator(`#${id}`)).toHaveCount(0);
});

test("media orbit carousel rotates without errors or overflow", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/pages/media.html");
    const current = page.locator("#orbit [data-current]");
    const first = await current.getAttribute("src");
    await page.getByRole("button", { name: "Next image" }).click();
    await expect(current).not.toHaveAttribute("src", first);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
  await page.locator("#orbit").screenshot({ path: `/tmp/orbit.png`, animations: "disabled" });
  expect(errors).toEqual([]);
});

test("subpage menu is tidy and works", async ({ page }) => {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const name of ["vision-mission", "our-company", "management-organisation", "our-services", "our-office"]) {
      await page.goto(`/pages/${name}.html`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), name).toBeLessThanOrEqual(0);
      await page.locator(".explore-toggle").click();
      await expect(page.locator("#explore-panel .pages a")).toHaveCount(5);
      await page.screenshot({ path: `/tmp/menu${width}.png` });
      await page.keyboard.press("Escape");
      await expect(page.locator("#explore-panel")).toBeHidden();
    }
  }
});

test("every page has button effects and ripple cleans up", async ({ page }) => {
  for (const url of ["/", "/pages/our-office.html", "/pages/media.html"]) {
    await page.goto(url);
    await expect(page.locator('link[href$="fx.css"]')).toHaveCount(1);
    await page.locator("#site-header .header-cta").dispatchEvent("pointerdown");
    await expect(page.locator(".ripple")).toHaveCount(1);
    await expect(page.locator(".ripple")).toHaveCount(0);
  }
});

test("SEO files, canonical and structured data are valid on every page", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(urls).toHaveLength(10);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  for (const url of urls) {
    await page.goto(new URL(url).pathname);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator("h1"), url).toHaveCount(1);
    JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  }
});

test("new homepage sections work and fit all target viewports", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [width, height] of [[360,800],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1440,900],[1920,1080]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}`).toBeLessThanOrEqual(0);
    await expect(page.locator(".mobile-bar")).toBeVisible({ visible: width < 768 });
    await page.locator(".hero-photo img").evaluate((i) => i.decode());
    await page.screenshot({ path: `/tmp/home-${width}.png`, animations: "disabled" });
  }
  await page.locator("#faq summary").first().click();
  await expect(page.locator("#faq details p").first()).toBeVisible();
  expect(errors).toEqual([]);
});
