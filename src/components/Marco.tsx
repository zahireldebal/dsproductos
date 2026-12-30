import { useEffect, useState } from 'react';
import { marca } from '../data/textos';
import { Img, wa } from '../util';

const enlaces = [['Sabores', '#sabores'], ['Nosotros', '#nosotros'], ['Dónde comprar', '#donde']];

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 bg-crema shadow-[0_2px_0_rgb(59_33_21/.12)]">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3">
        <a href="#sabores" className="flex shrink-0 items-center gap-2">
          <Img nombre="logo-productos-ds" alt="Productos DS C.A., ir al inicio" eager sizes="48px" className="size-12" />
        </a>
        <nav aria-label="Principal" className="hidden gap-7 font-bold md:flex">
          {enlaces.map(([t, h]) => <a key={h} href={h} className="py-3 hover:text-verde">{t}</a>)}
        </nav>
        <details className="relative ml-auto md:hidden" onClick={e => { if ((e.target as HTMLElement).tagName === 'A') e.currentTarget.open = false; }}>
          <summary className="pildora h-11 cursor-pointer list-none border-2 border-marron">Menú</summary>
          <nav aria-label="Principal móvil" className="absolute right-0 top-13 w-52 rounded-2xl bg-crema p-2 shadow-2xl">
            {enlaces.map(([t, h]) => <a key={h} href={h} className="block rounded-xl px-4 py-3 font-bold">{t}</a>)}
          </nav>
        </details>
        <a href="#negocio" className="boton shrink-0 bg-verde px-4! text-sm text-white">Quiero vender DS</a>
      </div>
    </header>
  );
}

/** WhatsApp siempre a mano; se oculta en el hero, el formulario y el footer, que ya lo tienen. */
export function BotonFlotante() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const zonas = [...document.querySelectorAll('#sabores, #negocio, footer')];
    const enVista = new Set<Element>();
    const obs = new IntersectionObserver(es => {
      es.forEach(e => (e.isIntersecting ? enVista.add(e.target) : enVista.delete(e.target)));
      setVisible(enVista.size === 0);
    }, { rootMargin: '-64px 0px -30% 0px' });
    zonas.forEach(z => obs.observe(z));
    return () => obs.disconnect();
  }, []);
  if (!visible) return null;
  return (
    <a href={wa('¡Hola, Productos DS! Quiero comprar al mayor para mi negocio.')} target="_blank" rel="noopener noreferrer"
      className="boton fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 border-2 border-crema bg-verde text-white">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden><path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.2-4.4A9 9 0 1 1 21 12Z" /></svg>
      Ventas al mayor
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-marron px-4 py-14 text-crema">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <Img nombre="logo-productos-ds" alt="" sizes="80px" className="size-20" />
          {marca.bio.map(t => <p key={t} className="mt-2">{t}</p>)}
          <p className="mt-2 font-bold text-amarillo">Ventas solo al mayor</p>
        </div>
        <ul className="space-y-3">
          <li><a className="underline underline-offset-4" href={wa('¡Hola, Productos DS!')} target="_blank" rel="noopener noreferrer">WhatsApp {marca.telefono}</a></li>
          <li><a className="underline underline-offset-4" href={marca.instagram} target="_blank" rel="noopener noreferrer">Instagram @productosdsca</a></li>
        </ul>
        <div>
          <p className="font-bold">{marca.nombre}</p>
          <p>RIF {marca.rif}</p>
          <p>{marca.ubicacion}</p>
          <p>Dirección: {marca.direccion}</p>
        </div>
      </div>
    </footer>
  );
}
