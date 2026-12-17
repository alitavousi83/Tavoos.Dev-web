import fs from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";

const CHROME =
  process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const URL = process.env.QA_URL || "http://127.0.0.1:5173/";
const OUT = path.resolve("qa");

const viewports = [
  { name: "mobile-320", width: 320, height: 700, isMobile: true, hasTouch: true },
  { name: "mobile-390", width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: "mobile-360", width: 360, height: 800, isMobile: true, hasTouch: true },
  { name: "tablet-768", width: 768, height: 1024, isMobile: true, hasTouch: true },
  { name: "tablet-1024", width: 1024, height: 768, isMobile: true, hasTouch: true },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "wide-1920", width: 1920, height: 1080 },
];

const rect = `(el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; }`;

async function measure(page) {
  return page.evaluate((rectSrc) => {
    const getRect = eval(rectSrc);
    const q = (s) => document.querySelector(s);
    const cs = (el, prop) => (el ? getComputedStyle(el).getPropertyValue(prop) : null);

    const links = [...document.querySelectorAll("a")].map((a) => ({
      text: (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 48),
      href: a.getAttribute("href"),
      target: a.getAttribute("target"),
      rel: a.getAttribute("rel"),
      external: /^https?:/.test(a.getAttribute("href") || ""),
      box: getRect(a),
    }));

    return {
      viewport: { w: innerWidth, h: innerHeight },
      doc: {
        clientW: document.documentElement.clientWidth,
        scrollW: document.documentElement.scrollWidth,
        scrollH: document.documentElement.scrollHeight,
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      },
      hero: getRect(q(".hero")),
      heroName: getRect(q(".hero__name")),
      heroNameSize: cs(q(".hero__name"), "font-size"),
      heroHeadline: getRect(q(".hero__headline")),
      heroStatus: getRect(q(".hero__status")),
      portrait: getRect(q(".portrait")),
      portraitImg: getRect(q(".portrait__image img")),
      portraitNatural: (() => { const i = q(".portrait__image img"); return i ? [i.naturalWidth, i.naturalHeight] : null; })(),
      navLinks: cs(q(".nav__links"), "display"),
      navCta: getRect(q(".nav__cta")),
      sections: {
        about: getRect(q("#about")),
        focus: getRect(q("#focus")),
        socials: getRect(q("#connect")),
        footer: getRect(q(".footer")),
      },
      socialCards: [...document.querySelectorAll(".social-card")].map(getRect),
      focusRows: [...document.querySelectorAll(".focus-row")].map(getRect),
      footerWord: getRect(q(".footer__word")),
      footerWordScroll: (() => { const el = q(".footer__word"); return el ? el.scrollWidth : null; })(),
      fonts: [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`),
      brokenImages: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src),
      links,
      reveals: {
        total: document.querySelectorAll(".reveal").length,
        visible: document.querySelectorAll(".reveal.is-visible").length,
      },
      styles: {
        bodyBg: cs(document.body, "background-color"),
        bodyColor: cs(document.body, "color"),
        socialBg: cs(q(".social-card"), "background-color"),
        socialBorder: cs(q(".social-card"), "border-color"),
      },
      media: {
        reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
        mobileNavHidden: cs(q(".nav__links"), "display") === "none",
      },
    };
  }, rect);
}

async function runViewport(browser, vp) {
  const page = await browser.newPage();
  await page.setViewport({
    width: vp.width,
    height: vp.height,
    deviceScaleFactor: 1,
    isMobile: Boolean(vp.isMobile),
    hasTouch: Boolean(vp.hasTouch),
  });

  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));

  const response = await page.goto(URL, { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 1200));

  const above = await measure(page);

  await page.screenshot({ path: path.join(OUT, `${vp.name}-hero.png`) });

  // Walk the page so every IntersectionObserver reveal fires.
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 500));
  });

  const scrolled = await measure(page);
  await page.screenshot({ path: path.join(OUT, `${vp.name}-full.png`), fullPage: true });

  // Active section state after landing on About.
  await page.evaluate(() => {
    const el = document.querySelector("#about");
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 80);
  });
  await new Promise((r) => setTimeout(r, 700));
  const activeNav = await page.evaluate(
    () => [...document.querySelectorAll(".nav__link")].map((a) => ({
      label: a.textContent.trim(),
      active: a.classList.contains("is-active"),
      current: a.getAttribute("aria-current"),
    })),
  );

  // Hover the first social card.
  await page.evaluate(() => {
    const el = document.querySelector("#connect");
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 200);
  });
  await new Promise((r) => setTimeout(r, 500));
  const card = await page.$(".social-card");
  if (card) await card.hover();
  await new Promise((r) => setTimeout(r, 700));
  const hoverState = await page.evaluate(() => {
    const el = document.querySelector(".social-card");
    const cs = getComputedStyle(el);
    return {
      bg: cs.backgroundColor,
      color: cs.color,
      transform: cs.transform,
      shadow: cs.boxShadow,
      ctaBg: getComputedStyle(el.querySelector(".social-card__cta")).backgroundColor,
      ghostColor: getComputedStyle(el.querySelector(".social-card__ghost")).color,
    };
  });

  // Keyboard focus ring on the skip link.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.keyboard.press("Tab");
  const focusState = await page.evaluate(() => {
    const el = document.activeElement;
    const cs = getComputedStyle(el);
    return {
      tag: el?.tagName,
      cls: el?.className,
      text: (el?.textContent || "").trim().slice(0, 30),
      outline: cs.outline,
      outlineOffset: cs.outlineOffset,
      rect: (() => { const r = el.getBoundingClientRect(); return { y: Math.round(r.y), h: Math.round(r.height) }; })(),
    };
  });

  // Reduced motion pass.
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.reload({ waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  const reduced = await page.evaluate(() => {
    const el = document.querySelector(".reveal");
    const hero = document.querySelector(".hero__name-word");
    return {
      revealOpacity: getComputedStyle(el).opacity,
      revealTransform: getComputedStyle(el).transform,
      heroAnimation: getComputedStyle(hero).animationDuration,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });

  await page.close();
  return {
    vp,
    status: response?.status(),
    consoleErrors,
    above,
    scrolled: { overflowX: scrolled.doc.overflowX, reveals: scrolled.reveals, scrollH: scrolled.doc.scrollH },
    activeNav,
    hoverState,
    focusState,
    reduced,
    screenshots: [`qa/${vp.name}-hero.png`, `qa/${vp.name}-full.png`],
  };
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ["--hide-scrollbars", "--force-device-scale-factor=1"],
  });

  const results = [];
  for (const vp of viewports) {
    results.push(await runViewport(browser, vp));
  }

  await browser.close();
  await fs.writeFile(path.join(OUT, "report.json"), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
