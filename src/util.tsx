import fotos from './data/fotos.json';
import { marca } from './data/textos';

export const wa = (mensaje: string) => `${marca.whatsapp}?text=${encodeURIComponent(mensaje)}`;

type Foto = keyof typeof fotos;

/** <img> con dimensiones fijas y srcset desde fotos.json (lo genera scripts/variantes.py) */
export function Img({ nombre, alt, eager, sizes = '100vw', ...resto }: { nombre: Foto; alt: string; eager?: boolean } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const { w, h, anchos } = fotos[nombre];
  const url = (a: number) => `/images/web/${nombre}-${a}.webp`;
  return <img alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} {...resto}
    sizes={sizes} srcSet={anchos.map(a => `${url(a)} ${a}w`).join(', ')} src={url(anchos[anchos.length - 1])} />;
}

export const Mordida = ({ color }: { color: string }) => <div aria-hidden className="mordida" style={{ background: color }} />;
