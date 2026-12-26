import useEmblaCarousel from 'embla-carousel-react';
import { momentos } from '../data/textos';
import { Img, Mordida } from '../util';

export function Momentos() {
  const [ref, api] = useEmblaCarousel({ loop: true, dragFree: true, align: 'start' });
  return (
    <>
      <section aria-labelledby="t-momentos" className="diferida ondas bg-rojo pb-20 pt-14 text-white md:pt-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4">
          <div>
            <h2 id="t-momentos" className="titulo text-4xl md:text-6xl">Momentos DS</h2>
            <p className="font-mano text-3xl font-bold text-amarillo">arrastra y antójate</p>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => api?.scrollPrev()} className="pildora h-11 bg-crema text-marron">Anterior</button>
            <button type="button" onClick={() => api?.scrollNext()} className="pildora h-11 bg-crema text-marron">Siguiente</button>
          </div>
        </div>
        <div ref={ref} className="mt-8 cursor-grab overflow-hidden active:cursor-grabbing">
          <ul className="flex touch-pan-y items-start py-4">
            {momentos.map((m, i) => (
              <li key={m.foto} className={`mr-5 shrink-0 ${i % 3 === 0 ? 'w-[76%] sm:w-[360px]' : 'w-[64%] sm:w-[290px]'} ${i % 2 ? 'mt-10' : ''}`}>
                <a href={m.url} target="_blank" rel="noopener noreferrer" draggable={false} onFocus={() => api?.scrollTo(i)}
                  className={`block bg-crema p-2 text-marron shadow-xl ${i % 2 ? 'rotate-2' : '-rotate-1'}`}>
                  <Img nombre={m.foto} alt={m.alt} sizes="(min-width: 640px) 360px, 76vw" className="aspect-[4/5] w-full object-cover" />
                  <span className="block pt-2 font-mano text-2xl font-bold">{m.titulo}</span>
                  <span className="block pb-1 text-xs font-bold text-verde">Ver en Instagram</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Mordida color="var(--color-crema)" />
    </>
  );
}
