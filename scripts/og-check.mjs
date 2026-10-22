// Renders public/og-check-en.png and og-check-nl.png, the share images of /check/.
// Usage: node scripts/og-check.mjs   (uses Playwright's WebKit, no server needed)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { webkit } from "playwright";
import en from "../content/check-en.mjs";
import nl from "../content/check-nl.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUB = join(ROOT, "public");
const font = (file) => `data:font/woff2;base64,${readFileSync(join(PUB, "fonts", file)).toString("base64")}`;

function html(t) {
  const [line1, lead, em] = t.hero.title;
  const fixes = t.get.items.map((item, i) => `<li><b>${i + 1}</b><span>${item.title}</span></li>`).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Newsreader;src:url(${font("newsreader-500.woff2")});font-weight:500}
@font-face{font-family:Newsreader;src:url(${font("newsreader-500-italic.woff2")});font-weight:500;font-style:italic}
@font-face{font-family:"Mona Sans";src:url(${font("mona-sans.woff2")});font-weight:200 900}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;background:#f4f4f2;overflow:hidden}
body{font-family:"Mona Sans",sans-serif;color:#4a4a47;position:relative}
h1{position:absolute;left:72px;top:72px;width:560px;font-family:Newsreader,serif;font-weight:500;color:#0f0f0e;font-size:70px;line-height:1.02;letter-spacing:-.028em}
h1 em{font-style:italic;color:#f2541a}
.foot{position:absolute;left:72px;bottom:62px;display:flex;align-items:center;gap:18px;font-size:25px;color:#0f0f0e;font-weight:600}
.pill{background:#f2541a;color:#0f0f0e;border-radius:999px;padding:12px 24px;font-size:24px}
.url{font:500 20px ui-monospace,Menlo,monospace;color:#6f6f6a}
.card{position:absolute;right:64px;top:96px;width:450px;background:#fbfbfa;border-radius:18px;border-top:3px solid #f2541a;box-shadow:0 0 0 1px rgba(15,15,14,.1),0 30px 60px -30px rgba(15,15,14,.5)}
.bar{display:flex;justify-content:space-between;padding:16px 24px;font:500 17px ui-monospace,Menlo,monospace;color:#6f6f6a;border-bottom:1px solid rgba(15,15,14,.1)}
.bar span:last-child{color:#c2410c;font-weight:600}
ol{list-style:none}
li{display:flex;align-items:center;gap:18px;padding:24px;font-family:Newsreader,serif;font-weight:500;color:#0f0f0e;font-size:30px;line-height:1.12;letter-spacing:-.01em}
li+li{border-top:1px solid rgba(15,15,14,.1)}
li b{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:999px;background:#f2541a;font:700 20px "Mona Sans",sans-serif}
</style></head><body>
<h1>${line1} ${lead} <em>${em}</em></h1>
<div class="card"><p class="bar"><span>${t.get.label}</span><span>48h</span></p><ol>${fixes}</ol></div>
<div class="foot"><span class="pill">${t.lang === "nl" ? "Gratis" : "Free"}</span><span>Omar Nassar</span><span class="url">harness.omardev.xyz${t.path.replace(/\/$/, "")}</span></div>
</body></html>`;
}

const browser = await webkit.launch();
for (const t of [en, nl]) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html(t), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  await page.screenshot({ path: join(PUB, `og-check-${t.lang}.png`) });
  console.log("wrote", `public/og-check-${t.lang}.png`);
  await page.close();
}
await browser.close();
