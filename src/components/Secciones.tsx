import { m } from 'motion/react';
import { franja } from '../data/textos';
import { Img, Mordida } from '../util';
import { Pieza } from './Ingredientes';

const aparece = { initial: { y: 28 }, whileInView: { y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] as const } };

export function Franja() {
  return (
    <div className="franja-caja relative z-10 overflow-hidden bg-amarillo py-3 text-marron">
      <p className="sr-only">{franja.join(', ')}</p>
      <div aria-hidden className="franja flex w-max">
        {[0, 1].map(k => (
          <div key={k} className="flex shrink-0">
            {[...franja, ...franja].map((t, i) => (
              <span key={i} className="titulo flex items-center gap-6 pr-6 text-xl md:text-2xl">{t}<span className="w-7"><Pieza tipo="toston" i={i} /></span></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const Polaroid = ({ children, pie, className }: { children: React.ReactNode; pie: string; className: string }) => (
  <m.figure {...aparece} className={`bg-crema p-2 pb-1 text-marron shadow-xl ${className}`}>
    {children}<figcaption className="py-1 text-center font-mano text-2xl font-bold">{pie}</figcaption>
  </m.figure>
);

export function Campo() {
  return (
    <>
      <section id="nosotros" className="diferida ondas bg-verde px-4 pb-24 pt-16 text-white md:pt-24">
        <div className="mx-auto max-w-6xl">
          <m.div {...aparece} className="max-w-2xl">
            <p className="font-mano text-3xl font-bold text-amarillo">Todo lo bueno nace en la tierra</p>
            <h2 className="titulo mt-1 text-4xl md:text-6xl">Del campo al crunch</h2>
            <p className="mt-4 text-lg">Plátano y yuca del campo venezolano, materia prima 100% natural. Hechos en el Zulia para llegar a tu mesa.</p>
          </m.div>
          <div className="mt-10 grid gap-6 md:grid-cols-12 md:gap-8">
            <Polaroid pie="1. El platanal" className="-rotate-2 md:col-span-7">
              <Img nombre="campo-cosecha-platano" alt="Trabajadora con gorra DS sonriendo en un platanal" sizes="(min-width: 768px) 58vw, 92vw" className="aspect-square w-full object-cover" />
            </Polaroid>
            <div className="grid content-start gap-6 md:col-span-5">
              <Polaroid pie="2. Plátano y yuca" className="rotate-2">
                <Img nombre="campo-platano-y-yuca" alt="Plátanos verdes y raíces de yuca sobre una mesa de madera" sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[5/2] w-full object-cover" />
              </Polaroid>
              <Polaroid pie="3. ¡Crunch!" className="-rotate-1">
                <Img nombre="materia-prima-chips" alt="Tostones y chips de yuca recién hechos" sizes="(min-width: 768px) 40vw, 92vw" className="aspect-[4/3] w-full object-cover" />
              </Polaroid>
            </div>
          </div>
        </div>
      </section>
      <Mordida color="var(--color-crema)" />
    </>
  );
}

export function Nombre() {
  return (
    <>
      <section className="diferida bg-crema px-4 pb-24 pt-12 md:pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="titulo text-4xl text-verde md:text-6xl">¿Por qué<br />DE ESE?</h2>
            <p className="mt-5 text-lg">Todo comenzó en familia, con una pregunta sencilla:</p>
            <m.p {...aparece} className="mt-4 inline-block -rotate-2 rounded-3xl rounded-bl-none bg-verde px-6 py-3 font-mano text-4xl font-bold text-white">¿Cómo le llamaremos?</m.p>
            <br />
            <m.p {...aparece} transition={{ ...aparece.transition, delay: 0.25 }} className="titulo mt-4 ml-8 inline-block rotate-2 rounded-3xl rounded-br-none bg-amarillo px-6 py-4 text-3xl md:text-4xl">“Quiero de ese…”</m.p>
            <p className="mt-6 max-w-md text-lg">De esa charla nació un nombre, y de ese sueño se construyó Productos DS.</p>
            <a className="mt-3 inline-block font-bold text-verde underline underline-offset-4" href="https://www.instagram.com/p/DfdO2A4i5Lu/" target="_blank" rel="noopener noreferrer">Mira el reel de la historia</a>
          </div>
          <m.div {...aparece} className="relative mx-auto w-full max-w-md">
            <div className="rotate-3 overflow-hidden rounded-[45%_55%_48%_52%/52%_46%_54%_48%] border-8 border-amarillo">
              <Img nombre="modelo-gorra-ds" alt="Joven con gorra DS sonriendo con una bolsa de tostones con ajo" sizes="(min-width: 768px) 450px, 92vw" className="aspect-square w-full object-cover" />
            </div>
            <span className="pildora absolute -bottom-3 left-4 -rotate-6 bg-naranja text-base text-marron">¡De ese!</span>
          </m.div>
        </div>
      </section>
      <Mordida color="var(--color-rojo)" />
    </>
  );
}
