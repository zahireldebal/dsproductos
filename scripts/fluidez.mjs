// Mide cuadros al cambiar de sabor con CPU 4x más lenta. Con `npm run preview`: node scripts/fluidez.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'chrome', headless: false, args: ['--window-position=-2000,0'] });
for (const [n, w, h, dsf] of [['movil', 390, 800, 3], ['escritorio', 1440, 900, 1]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
  await p.goto('http://localhost:4173', { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: 'Pausar' }).click();
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.evaluate(() => { window.__t = []; let a = performance.now(); const f = n => { window.__t.push(n - a); a = n; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  for (let i = 0; i < 7; i++) { await p.getByRole('button', { name: 'Sabor siguiente' }).click(); await p.waitForTimeout(900); }
  const t = (await p.evaluate(() => window.__t)).slice(2).sort((x, y) => x - y);
  console.log(n, 'fps medio', (1000 / (t.reduce((s, x) => s + x, 0) / t.length)).toFixed(0), '| p95', t[Math.floor(t.length * 0.95)].toFixed(0), 'ms | cuadros >50ms', t.filter(x => x > 50).length, 'de', t.length);
  await p.close();
}
await b.close();
