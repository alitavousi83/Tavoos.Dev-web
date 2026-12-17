import fs from "node:fs/promises";

const results = JSON.parse(await fs.readFile("qa/report.json", "utf8"));

for (const r of results) {
  const a = r.above;
  console.log(`\n=== ${r.vp.name} (${r.vp.width}x${r.vp.height}) status=${r.status} overflowX=${a.doc.overflowX} docH=${a.doc.scrollH} ===`);
  console.log("hero", JSON.stringify(a.hero), "name", a.heroNameSize, JSON.stringify(a.heroName));
  console.log("headline", JSON.stringify(a.heroHeadline), "status", JSON.stringify(a.heroStatus));
  console.log("portrait", JSON.stringify(a.portrait), "img natural", a.portraitNatural);
  console.log("navLinks display:", a.navLinks, "cta", JSON.stringify(a.navCta));
  console.log("sections", JSON.stringify(a.sections));
  console.log("cards", JSON.stringify(a.socialCards));
  console.log("focusRows", JSON.stringify(a.focusRows));
  console.log("footerWord", JSON.stringify(a.footerWord), "scrollW", a.footerWordScroll);
  console.log("reveals", JSON.stringify(a.reveals), "->", JSON.stringify(r.scrolled));
  console.log("brokenImages", JSON.stringify(a.brokenImages));
  console.log("consoleErrors", JSON.stringify(r.consoleErrors));
  console.log("activeNav", JSON.stringify(r.activeNav));
  console.log("hover", JSON.stringify(r.hoverState));
  console.log("focus", JSON.stringify(r.focusState));
  console.log("reduced", JSON.stringify(r.reduced));
  console.log("styles", JSON.stringify(a.styles), "media", JSON.stringify(a.media));
  const external = a.links.filter((l) => l.external);
  console.log("external links", external.map((l) => `${l.href} target=${l.target} rel=${l.rel}`).join(" | "));
  const noBox = a.links.filter((l) => !l.box || l.box.w < 24 || l.box.h < 24);
  console.log("small links", JSON.stringify(noBox.map((l) => ({ t: l.text, h: l.href, b: l.box }))));
  console.log("fonts", a.fonts.join("; "));
}
