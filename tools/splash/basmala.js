// Draws the splash basmala (Al-Fatiha 1:1) from the KFGQPC QPC V2 page 1
// font, black on transparent, so the app can tint it to any theme.
//
//   node tools/splash/basmala.js <p1.woff2 or p1.ttf> assets/images/basmala.png
//
// The glyph codes are the code_v2 values of verse 1:1 in the QUL V2
// word-by-word script. The font file is read as is.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const GLYPHS = 'ﱁﱂﱃﱄ';

async function main([font, out]) {
  if (!font || !out) throw new Error('usage: basmala.js <font> <out.png>');
  const data = fs.readFileSync(font).toString('base64');
  const type = font.endsWith('.ttf') ? 'truetype' : 'woff2';
  const html = `<!doctype html><style>
    @font-face { font-family: p1; src: url(data:font/${type};base64,${data}) format('${type}'); }
    html, body { margin: 0; background: transparent; }
    span { font: 200px/1.6 p1; color: #000; display: inline-block; padding: 0 24px; direction: rtl; }
  </style><span>${GLYPHS}</span>`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const span = await page.$('span');
  await span.screenshot({ path: path.resolve(out), omitBackground: true });
  await browser.close();
}

main(process.argv.slice(2)).catch((e) => {
  console.error(e.message);
  process.exit(1);
});
