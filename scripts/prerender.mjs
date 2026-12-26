// Dibuja el HTML al compilar, incrusta el CSS y precarga lo que se ve primero.
import fs from 'node:fs';
const { render, bolsaPrincipal: bolsa } = await import('../dist-ssr/entry-server.js');
let html = fs.readFileSync('dist/index.html', 'utf8');
const assets = fs.readdirSync('dist/assets');
html = html.replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, f) => `<style>${fs.readFileSync('dist/' + f, 'utf8')}</style>`);
const fuentes = assets.filter(f => /^(bowlby-one|poppins|caveat)-latin-\d+-.*\.woff2$/.test(f))
  .map(f => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`);
const imagen = `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${bolsa.anchos.map(a => `/images/web/bolsa-sal-${a}.webp ${a}w`).join(', ')}" imagesizes="${bolsa.sizes}" />`;
html = html.replace('</title>', () => `</title>\n    ${[imagen, ...fuentes].join('\n    ')}`).replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
fs.writeFileSync('dist/index.html', html);
fs.rmSync('dist-ssr', { recursive: true });
console.log('HTML prerenderizado:', Math.round(html.length / 1024), 'KiB,', fuentes.length, 'fuentes precargadas');
