import { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import { productos, type Producto } from '../data/productos';
import { Img, wa } from '../util';
import { Pieza } from './Ingredientes';

const ESPERA = 6000;
export const TAMANO_BOLSA = '(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 68vw';
declare const MINI: 'mini-sal';
// posición de las vecinas antes de que el carrusel arranque
const REPOSO: Record<number, React.CSSProperties> = { 1: { transform: 'translateY(8%) rotate(11deg) scale(.66)' }, 6: { transform: 'translateY(8%) rotate(-11deg) scale(.66)' } };
const POSICIONES = [
  { left: '8%', top: '12%', w: 'w-16 md:w-28', fuerza: 34, giro: -20 },
  { left: '80%', top: '8%', w: 'w-12 md:w-24', fuerza: -26, giro: 24 },
  { left: '13%', top: '68%', w: 'w-11 md:w-20', fuerza: -18, giro: 40 },
  { left: '77%', top: '62%', w: 'w-16 md:w-32', fuerza: 44, giro: -12 },
];

function Flotante({ p, i, x, y }: { p: (typeof POSICIONES)[number] & { tipo: Producto['ingredientes'][number] }; i: number; x: MotionValue<number>; y: MotionValue<number> }) {
  const tx = useTransform(x, v => v * p.fuerza);
  const ty = useTransform(y, v => v * p.fuerza);
  return (
    <m.div className={`absolute ${p.w}`} style={{ left: p.left, top: p.top, x: tx, y: ty }}>
      <m.div initial={{ scale: 0, opacity: 0, rotate: p.giro - 60 }} animate={{ scale: 1, opacity: 1, rotate: p.giro }} exit={{ scale: 0, opacity: 0 }}
        transition={{ type: 'spring', duration: 0.7, bounce: 0.35, delay: i * 0.04 }} className="drop-shadow-lg">
        <Pieza tipo={p.tipo} i={i} />
      </m.div>
    </m.div>
  );
}

const Flecha = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;

export function Hero() {
  // en el servidor no hay preferencias: se aplican después de hidratar
  const preferencia = useReducedMotion();
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  const reducido = montado && !!preferencia;
  const [ref, api] = useEmblaCarousel({ loop: true, align: 'center', duration: reducido ? 0 : 28 });
  const [sel, setSel] = useState(0);
  const [andando, setAndando] = useState(true);
  const [encima, setEncima] = useState(false);
  const [enfocado, setEnfocado] = useState(false);
  const bolsas = useRef<(HTMLDivElement | null)[]>([]);
  const giros = useRef<(HTMLDivElement | null)[]>([]);
  const miniaturas = useRef<HTMLDivElement>(null);
  const p = productos[sel];
  const autoplay = andando && !reducido;

  const acomodar = useCallback(() => {
    if (!api) return;
    const marco = api.rootNode().getBoundingClientRect();
    // primero se lee todo y luego se escribe, para no forzar reflujos
    const rects = api.slideNodes().map(n => n.getBoundingClientRect());
    rects.forEach((r, i) => {
      const d = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - marco.left - marco.width / 2) / r.width));
      const lejos = Math.min(Math.abs(d), 1);
      const el = bolsas.current[i];
      if (el) {
        el.style.transform = `translateY(${lejos * 8}%) rotate(${d * 11}deg) scale(${1 - lejos * 0.34})`;
        el.style.opacity = String(1 - lejos * 0.15);
      }
    });
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const elegir = () => setSel(api.selectedScrollSnap());
    const parar = () => setAndando(false);
    api.on('select', elegir).on('scroll', acomodar).on('reInit', acomodar).on('resize', acomodar).on('pointerDown', parar);
    acomodar();
    return () => { api.off('select', elegir).off('scroll', acomodar).off('reInit', acomodar).off('resize', acomodar).off('pointerDown', parar); };
  }, [api, acomodar]);

  // entrada con giro leve y rebote
  const primera = useRef(true);
  useEffect(() => {
    if (primera.current) { primera.current = false; return; }
    const el = giros.current[sel];
    if (el && !reducido) el.animate([{ transform: 'rotate(-9deg) scale(.9)' }, { transform: 'rotate(3deg) scale(1.03)', offset: .55 }, { transform: 'rotate(-1deg) scale(.99)', offset: .8 }, { transform: 'none' }], { duration: 650, easing: 'ease-out' });
    const fila = miniaturas.current;
    const activa = fila?.children[sel] as HTMLElement | undefined;
    if (fila && activa) fila.scrollTo({ left: activa.offsetLeft - fila.clientWidth / 2 + activa.clientWidth / 2, behavior: reducido ? 'auto' : 'smooth' });
  }, [sel, reducido]);

  useEffect(() => {
    if (!api || !autoplay || encima || enfocado) return;
    const t = setTimeout(() => { if (!document.hidden) api.scrollNext(); else setSel(s => s); }, ESPERA);
    return () => clearTimeout(t);
  }, [api, autoplay, encima, enfocado, sel]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 80, damping: 18 }), y = useSpring(my, { stiffness: 80, damping: 18 });

  const ir = (accion: () => void) => { setAndando(false); accion(); };
  const pausaHover = { onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setEncima(true); }, onPointerLeave: () => setEncima(false) };

  return (
    <m.section id="sabores" aria-roledescription="carrusel" aria-label="Sabores DS"
      className="relative flex h-[calc(100svh-64px)] max-h-[960px] min-h-[660px] flex-col overflow-hidden pb-9"
      initial={false} animate={{ backgroundColor: p.fondo, color: p.tinta }} transition={{ duration: 0.45 }}
      onPointerMove={e => { if (reducido || e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}
      onFocus={e => setEnfocado(!(e.target as HTMLElement).dataset.pausa && (e.target as HTMLElement).matches(':focus-visible'))}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setEnfocado(false); }}
      onKeyDown={e => { if (!api) return; if (e.key === 'ArrowRight') { e.preventDefault(); ir(() => api.scrollNext()); } if (e.key === 'ArrowLeft') { e.preventDefault(); ir(() => api.scrollPrev()); } }}>
      <div aria-hidden className="rayos pointer-events-none absolute inset-0" />

      <h1 className="relative z-10 pt-3 text-center font-mano text-3xl font-bold md:text-4xl">
        Yo quiero <span className="underline decoration-wavy decoration-2 underline-offset-4">DE ESE</span>
        <span className="sr-only">: tostones de plátano y chips de yuca Productos DS</span>
      </h1>

      <div className="relative min-h-0 flex-1" {...pausaHover}>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[6%] grid grid-cols-[100%] overflow-hidden md:top-[14%]">
          <AnimatePresence initial={false}>
            <m.span key={p.id} className="titulo justify-self-center whitespace-nowrap [grid-area:1/1]" style={{ fontSize: `min(${124 / p.gigante.length}vw, ${92 / p.gigante.length}rem)` }}
              initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 0.24 }} exit={{ y: -60, opacity: 0 }} transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}>
              {p.gigante}
            </m.span>
          </AnimatePresence>
        </div>

        <div ref={ref} className="relative h-full cursor-grab overflow-hidden active:cursor-grabbing">
          <div className="flex h-full touch-pan-y">
            {productos.map((q, i) => (
              <div key={q.id} className="relative h-full min-w-0 shrink-0 grow-0 basis-[70%] sm:basis-[46%] lg:basis-[30%]"
                role="group" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${productos.length}: ${q.nombre}`} aria-hidden={i !== sel}>
                <div ref={el => { bolsas.current[i] = el; }} style={REPOSO[i]} className="absolute inset-x-[3%] inset-y-[3%] will-change-transform">
                  <div ref={el => { giros.current[i] = el; }} className="flex size-full items-center justify-center">
                    <Img nombre={q.foto} alt={`Bolsa de ${q.nombre}, color ${q.color}`} eager fetchPriority={i === 0 ? 'high' : 'low'} sizes={TAMANO_BOLSA} className="h-full w-full object-contain" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden className="pointer-events-none absolute inset-0">
          <AnimatePresence>
            {p.ingredientes.map((tipo, i) => <Flotante key={`${p.id}-${i}`} p={{ ...POSICIONES[i], tipo }} i={i} x={x} y={y} />)}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-3 px-4 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-8" {...pausaHover}>
        <div className="text-center lg:text-left" aria-live={autoplay ? 'off' : 'polite'}>
          <div className="flex h-7 justify-center lg:justify-start">{p.nuevo && <span className="pildora bg-amarillo text-marron">{p.nuevo}</span>}</div>
          <h2 className="titulo mt-1 flex h-[2.1em] items-end justify-center text-[1.45rem] md:text-3xl lg:justify-start">{p.nombre}</h2>
          <p className="mx-auto mt-1 h-[3.2em] max-w-md text-sm leading-[1.6] md:text-base lg:mx-0">{p.descripcion}</p>
          <div className="mt-2 flex items-center justify-center gap-5 lg:justify-start">
            <a className="boton" style={{ background: p.boton, color: p.botonTinta }} target="_blank" rel="noopener noreferrer"
            href={wa(`¡Hola, Productos DS! Quiero comprar al mayor para mi negocio: ${p.nombre}.`)}>Pedir al mayor</a>
            <a href="#donde" className="py-3 text-sm font-bold underline underline-offset-4">Búscalo en tiendas</a>
          </div>
        </div>

        <div className="min-w-0">
          <div ref={miniaturas} className="relative flex justify-center gap-1 overflow-x-auto px-1 py-2 sm:gap-2 [scrollbar-width:none] lg:justify-end">
            {productos.map((q, i) => (
              <button key={q.id} type="button" onClick={() => ir(() => api?.scrollTo(i))} aria-label={`Ver ${q.nombre}`} aria-current={i === sel}
                className={`flex size-11 shrink-0 sm:size-14 items-center justify-center overflow-hidden rounded-xl border-[3px] sm:rounded-2xl transition-transform ${i === sel ? '-translate-y-1 border-amarillo' : 'border-white/70'}`} style={{ background: q.fondo }}>
                <Img nombre={q.foto.replace('bolsa-', 'mini-') as typeof MINI} alt="" eager sizes="56px" className="h-[88%] w-auto object-contain" />
              </button>
            ))}
          </div>
          <div className="flex items-center justify-center gap-3 lg:justify-end">
            {[['Sabor anterior', 'M15 5l-7 7 7 7', () => api?.scrollPrev()], ['Sabor siguiente', 'M9 5l7 7-7 7', () => api?.scrollNext()]].map(([t, d, f]) => (
              <button key={t as string} type="button" aria-label={t as string} onClick={() => ir(f as () => void)} className="flex size-11 items-center justify-center rounded-full bg-crema text-marron shadow-md active:scale-95"><Flecha d={d as string} /></button>
            ))}
            {!reducido && (
              <button type="button" data-pausa="1" onClick={() => setAndando(a => !a)} className="pildora h-11 border-2 border-current">
                {andando ? 'Pausar' : 'Reproducir'}
              </button>
            )}
          </div>
        </div>
      </div>
    </m.section>
  );
}
