// capturas por sección: node scripts/secciones.mjs <ancho> <alto>
import { chromium } from 'playwright-core';
const [w, h] = process.argv.slice(2).map(Number);
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: w, height: h } });
await p.goto('http://localhost:4173', { waitUntil: 'networkidle' });
const nombres = ['campo', 'nombre', 'momentos', 'donde', 'negocio'];
const sel = ['#nosotros', 'main > section:nth-of-type(3)', '[aria-labelledby=t-momentos]', '#donde', '#negocio'];
for (let i = 0; i < sel.length; i++) {
  const el = p.locator(sel[i]);
  await el.evaluate(e => e.scrollIntoView({ behavior: 'instant' }));
  await p.waitForTimeout(1500);
  await el.screenshot({ path: `capturas/${nombres[i]}-${w}.png` });
}
await b.close();
