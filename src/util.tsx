import fotos from './data/fotos.json';
import { marca } from './data/textos';

export const wa = (mensaje: string) => `${marca.whatsapp}?text=${encodeURIComponent(mensaje)}`;

type Foto = keyof typeof fotos;

/** <img> con dimensiones fijas tomadas de fotos.json */
export function Img({ nombre, alt, eager, ...resto }: { nombre: Foto; alt: string; eager?: boolean } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const [width, height] = fotos[nombre];
  return <img src={`/images/${nombre}.webp`} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} {...resto} />;
}

export const Mordida = ({ color }: { color: string }) => <div aria-hidden className="mordida" style={{ background: color }} />;
