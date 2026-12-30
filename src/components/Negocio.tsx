import { useState } from 'react';
import { beneficios, tiposComercio } from '../data/textos';
import { Img, wa } from '../util';

const campo = 'mt-1 block w-full min-h-12 rounded-xl border-2 border-marron/50 bg-white px-3 text-base text-marron';

export function Negocio() {
  const [enlace, setEnlace] = useState('');
  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const url = wa(`¡Hola, Productos DS! Quiero vender DS.\nNombre: ${d.nombre.trim()}\nNegocio: ${d.negocio.trim()}\nCiudad: ${d.ciudad.trim()}\nTipo de comercio: ${d.tipo}`);
    setEnlace(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  return (
    <section id="negocio" className="diferida ondas bg-verde px-4 py-16 text-white md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="titulo text-4xl md:text-6xl">Lleva DS a tu negocio</h2>
          <p className="mt-3 font-mano text-3xl font-bold text-amarillo">bodegón, abasto o súper: aquí hay DE ESE</p>
          <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {beneficios.map((b, i) => (
              <div key={b.titulo} className={`border-t-4 pt-3 ${['border-amarillo', 'border-naranja', 'border-lima', 'border-crema'][i]}`}>
                <dt className="titulo text-xl">{b.titulo}</dt><dd className="mt-1">{b.texto}</dd>
              </div>
            ))}
          </dl>
          <Img nombre="campo-platanal-bolsas" alt="Tostones DS con ajo, picante y sal en un platanal" sizes="(min-width: 1024px) 620px, 92vw" className="mt-8 w-full -rotate-1 rounded-3xl border-8 border-amarillo" />
        </div>
        <form onSubmit={enviar} onChange={() => setEnlace('')} className="self-start rounded-[2rem] bg-crema p-6 text-marron shadow-2xl md:p-8">
          <h3 className="titulo text-2xl">Quiero vender DS</h3>
          <p className="mt-1 text-sm"><strong>Vendemos solo al mayor.</strong> Se abre WhatsApp con tu mensaje listo. Aquí no guardamos tus datos.</p>
          <label className="mt-4 block font-bold">Tu nombre<input name="nombre" required pattern=".*\S.*" autoComplete="name" className={campo} /></label>
          <label className="mt-4 block font-bold">Nombre del negocio<input name="negocio" required pattern=".*\S.*" autoComplete="organization" className={campo} /></label>
          <label className="mt-4 block font-bold">Ciudad<input name="ciudad" required pattern=".*\S.*" autoComplete="address-level2" className={campo} /></label>
          <label className="mt-4 block font-bold">Tipo de comercio
            <select name="tipo" required defaultValue="" className={campo}>
              <option value="" disabled>Elige una opción</option>
              {tiposComercio.map(t => <option key={t}>{t}</option>)}
            </select>
          </label>
          <button type="submit" className="boton mt-6 w-full bg-amarillo">Enviar por WhatsApp</button>
          <p role="status" className="mt-3 text-center text-sm">
            {enlace && <>¿No se abrió WhatsApp? <a className="font-bold text-verde underline" href={enlace} target="_blank" rel="noopener noreferrer">Toca aquí</a></>}
          </p>
        </form>
      </div>
    </section>
  );
}
