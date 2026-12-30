// Pruebas funcionales. Con `npm run preview` corriendo: node scripts/probar.mjs
import { chromium } from 'playwright-core';
const URL = 'http://localhost:4173';
const b = await chromium.launch({ channel: 'chrome' });
let fallos = 0;
const ok = (c, t) => { console.log(c ? 'OK   ' : 'FALLA', t); if (!c) fallos++; };
const errores = [];
const nueva = async (opts = {}) => {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  await ctx.route(/wa\.me|instagram\.com/, r => r.fulfill({ body: 'externo' }));
  const p = await ctx.newPage();
  p.on('console', m => m.type() === 'error' && errores.push(m.text()));
  p.on('pageerror', e => errores.push(e.message));
  await p.goto(URL, { waitUntil: 'networkidle' });
  return p;
};
const p = await nueva();
const nombre = () => p.locator('#sabores h2').innerText();
const alto = () => p.locator('#sabores').evaluate(e => e.offsetHeight);
const espera = ms => p.waitForTimeout(ms);
const sig = p.getByRole('button', { name: 'Sabor siguiente' });

const a = await nombre(); await p.mouse.move(5, 5); await espera(6800);
ok(await nombre() !== a, 'autoplay avanza a los 6 s');
await p.locator('#sabores [aria-label="Sabores DS"], #sabores').first().hover({ position: { x: 700, y: 350 } });
const h = await nombre(); await espera(6800); ok(await nombre() === h, 'hover detiene el autoplay'); await p.mouse.move(5, 5);
await p.getByRole('button', { name: 'Ver Tostones de plátano con sal' }).click(); await espera(900);
const h0 = await alto(); const vistos = [];
for (let i = 0; i < 8; i++) { vistos.push(await nombre()); ok(await alto() === h0, `altura estable en ${vistos[i]}`); await sig.click(); await espera(900); }
ok(new Set(vistos).size === 7 && vistos[7] === vistos[0], 'flechas: recorre 7 sabores y vuelve al primero');
await p.mouse.move(5, 5); const q = await nombre(); await espera(6800); ok(await nombre() === q, 'tras interactuar queda detenido');
await p.getByRole('button', { name: 'Reproducir' }).click(); await p.mouse.move(5, 5); await espera(6800); ok(await nombre() !== q, 'botón Reproducir reanuda');
await p.getByRole('button', { name: 'Pausar' }).click();
await sig.focus(); const k = await nombre(); await p.keyboard.press('ArrowRight'); await espera(900); const k2 = await nombre();
await p.keyboard.press('ArrowLeft'); await espera(900); ok(k2 !== k && await nombre() === k, 'teclado: flechas izquierda y derecha');
const d = await nombre(); await p.mouse.move(900, 350); await p.mouse.down(); await p.mouse.move(450, 350, { steps: 8 }); await p.mouse.up(); await espera(1200);
ok(await nombre() !== d, 'arrastre cambia de sabor');
const href = await p.getByRole('link', { name: 'Pedir al mayor' }).getAttribute('href');
ok(href.startsWith('https://wa.me/584247540609?text=') && decodeURIComponent(href).includes(await nombre()), 'CTA menciona el sabor activo');

await p.getByLabel('Tu nombre').fill('Ana Peña'); await p.getByLabel('Nombre del negocio').fill('Bodegón La Niña & Hijos');
await p.getByRole('textbox', { name: 'Ciudad' }).fill('Mérida'); await p.getByLabel('Tipo de comercio').selectOption('Bodegón');
const [pop] = await Promise.all([p.context().waitForEvent('page'), p.getByRole('button', { name: 'Enviar por WhatsApp' }).click()]);
await pop.waitForLoadState(); const t = decodeURIComponent(pop.url());
ok(t.startsWith('https://wa.me/584247540609') && ['Ana Peña', 'Bodegón La Niña & Hijos', 'Mérida', 'Tipo de comercio: Bodegón'].every(s => t.includes(s)), 'formulario abre WhatsApp con el mensaje');
ok(await p.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length) === 0, 'no guarda datos');
ok(await p.locator('#donde h3').allInnerTexts().then(x => x.join() === 'Caracas'), 'aliados: abre en Caracas');
await p.getByRole('button', { name: 'Valencia', exact: true }).click();
ok(await p.locator('#donde h3').allInnerTexts().then(x => x.join() === 'Valencia'), 'filtro por ciudad');
ok((await p.locator('[aria-labelledby=t-momentos] a').evaluateAll(l => l.every(e => e.href.includes('instagram.com/p/')))), 'momentos enlazan a su post');

const m = await nueva({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true });
const antes = await m.locator('#sabores h2').innerText();
const cdp = await m.context().newCDPSession(m);
const toque = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: 240 }] });
await toque('touchStart', 300);
for (let x = 280; x >= 80; x -= 20) { await toque('touchMove', x); await m.waitForTimeout(16); }
await toque('touchEnd');
await m.waitForTimeout(1200); ok(await m.locator('#sabores h2').innerText() !== antes, 'swipe táctil');
await m.getByText('Menú').click(); await m.getByRole('navigation', { name: 'Principal móvil' }).getByText('Dónde comprar').click();
ok(m.url().endsWith('#donde'), 'menú móvil');

const r = await nueva({ reducedMotion: 'reduce' });
const rr = await r.locator('#sabores h2').innerText(); await r.waitForTimeout(6800);
ok(await r.locator('#sabores h2').innerText() === rr, 'reduced motion: sin autoplay');

const f = await nueva();
const flot = f.getByRole('link', { name: 'Ventas al mayor', exact: true });
ok(await flot.count() === 0, 'botón flotante oculto en el hero');
await f.locator('#donde').evaluate(e => e.scrollIntoView({ behavior: 'instant' })); await f.waitForTimeout(500);
ok(await flot.isVisible(), 'botón flotante visible al bajar');

ok(errores.length === 0, 'consola sin errores ' + errores.join(' | '));
console.log('fallos:', fallos);
await b.close();
