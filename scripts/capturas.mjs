// Uso: npm run preview (en otra terminal) y luego node scripts/capturas.mjs
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ channel: 'chrome' });
for (const [w, h] of [[375, 740], [768, 1024], [1440, 900]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errores = [];
  page.on('console', m => m.type() === 'error' && errores.push(m.text()));
  page.on('pageerror', e => errores.push(e.message));
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `capturas/hero-${w}.png` });
  // recorrer para disparar apariciones y lazy loading
  for (let y = 0; y < await page.evaluate(() => document.body.scrollHeight); y += h / 2) { await page.evaluate(v => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(700);
  await page.screenshot({ path: `capturas/pagina-${w}.png`, fullPage: true });
  const info = await page.evaluate(() => ({ scrollX: document.documentElement.scrollWidth - innerWidth, alto: document.body.scrollHeight, rotas: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src) }));
  console.log(w, JSON.stringify(info), 'errores:', errores.length ? errores : 0);
  await page.close();
}
await browser.close();
