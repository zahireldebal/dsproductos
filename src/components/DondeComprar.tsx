import { useState } from 'react';
import { nacional, zonas } from '../data/aliados';
import { Mordida } from '../util';

export function DondeComprar() {
  const [filtro, setFiltro] = useState('Caracas');
  const visibles = filtro === 'Todas' ? zonas : zonas.filter(z => z.zona === filtro);
  return (
    <>
      <section id="donde" className="diferida bg-crema px-4 pb-24 pt-12 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="titulo text-4xl text-verde md:text-6xl">Dónde comprar</h2>
          <p className="mt-3 max-w-xl text-lg">Productos DS vende solo al mayor. Tu bolsa la consigues en estas tiendas.</p>
          <div className="mt-6 flex flex-col gap-2 rounded-[2rem_0.5rem_2rem_0.5rem] bg-lima p-6 md:flex-row md:items-center md:gap-8 md:p-8">
            <p className="titulo text-4xl text-marron md:text-5xl">{nacional.nombre}</p>
            <p className="text-lg font-bold">{nacional.texto}</p>
          </div>
          <p className="mt-10 font-mano text-3xl font-bold">Y también con nuestros aliados. Elige tu zona:</p>
          <div role="group" aria-label="Filtrar aliados por ciudad" className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 py-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {[...zonas.map(z => z.zona), 'Todas'].map(z => (
              <button key={z} type="button" aria-pressed={filtro === z} onClick={() => setFiltro(z)}
                className={`pildora min-h-11 shrink-0 border-2 border-verde ${filtro === z ? 'bg-verde text-white' : 'text-verde'}`}>{z}</button>
            ))}
          </div>
          <div className={`mt-6 gap-8 ${filtro === 'Todas' ? 'md:columns-2 lg:columns-3' : 'max-w-md'}`} aria-live="polite">
            {visibles.map(z => (
              <div key={z.zona} className="mb-8 break-inside-avoid">
                <h3 className="titulo border-b-4 border-amarillo pb-2 text-xl">{z.zona}</h3>
                <ul>
                  {z.aliados.map(([nombre, ig]) => (
                    <li key={ig} className="border-b border-marron/15 py-2">
                      <span className="block font-bold">{nombre}</span>
                      <a className="break-all text-sm text-verde underline-offset-2 hover:underline" href={`https://www.instagram.com/${ig}/`} target="_blank" rel="noopener noreferrer">@{ig}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Mordida color="var(--color-verde)" />
    </>
  );
}
