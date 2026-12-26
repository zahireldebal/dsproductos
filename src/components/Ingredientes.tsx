import type { Ingrediente } from '../data/productos';
import { Img } from '../util';

const svg = { viewBox: '0 0 100 100', className: 'w-full h-auto' };

export function Pieza({ tipo, i }: { tipo: Ingrediente; i: number }) {
  if (tipo === 'toston') return <Img nombre={i % 3 ? 'toston-4' : 'toston-2'} alt="" eager fetchPriority="low" sizes="128px" className="w-full h-auto" />;
  if (tipo === 'limon') return (
    <svg {...svg}><circle cx="50" cy="50" r="46" fill="#4f9a12" /><circle cx="50" cy="50" r="39" fill="#f4f9d2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map(a => <path key={a} d="M50 46 L39 18 Q50 12 61 18 Z" fill="#c4e04a" transform={`rotate(${a} 50 50)`} />)}</svg>);
  if (tipo === 'ajo') return (
    <svg {...svg}><path d="M50 6C52 26 86 36 86 64c0 20-16 30-36 30S14 84 14 64c0-28 34-38 36-58Z" fill="#fbf4e4" stroke="#d9c6a5" strokeWidth="3" />
      <path d="M50 20C38 45 30 62 38 92M50 20c12 25 20 42 12 72" fill="none" stroke="#d9c6a5" strokeWidth="3" /></svg>);
  if (tipo === 'aji') return (
    <svg {...svg}><path d="M66 24C90 40 72 82 12 92c26-20 18-52 34-66 6-9 13-7 20-2Z" fill="#e3201b" /><path d="M62 24c0-10 6-16 16-18" fill="none" stroke="#3f8f14" strokeWidth="8" strokeLinecap="round" />
      <path d="M52 34c-6 14-4 30-18 46" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="5" strokeLinecap="round" /></svg>);
  if (tipo === 'yuca') return (
    <svg {...svg}><path d="M52 4C80 8 97 28 95 54S72 96 46 95 4 72 5 47 26 2 52 4Z" fill="#f8e7ae" stroke="#d9a83f" strokeWidth="5" />
      <path d="M30 34q20 12 42 2M24 58q26 16 54 0" fill="none" stroke="#e8c878" strokeWidth="4" strokeLinecap="round" /></svg>);
  if (tipo === 'sal') return (
    <svg {...svg}>{[[34, 36, 17, 12], [68, 52, 11, -18], [42, 74, 8, 30]].map(([cx, cy, r, g]) => (
      <g key={cx} transform={`translate(${cx} ${cy}) rotate(${g})`}>
        <path d={`M0 ${-r} L${r} ${-r / 3} L${r * 0.7} ${r} L${-r * 0.8} ${r * 0.7} L${-r} ${-r / 3}Z`} fill="#fff" fillOpacity=".92" />
        <path d={`M0 ${-r} L0 0 L${-r * 0.8} ${r * 0.7} L${-r} ${-r / 3}Z`} fill="#cfe9ec" />
      </g>))}</svg>);
  return (
    <svg {...svg}><path d="M18 30 62 12l26 20-6 40-42 18-24-22Z" fill="#e59a24" /><path d="M18 30 62 12l26 20-44 16Z" fill="#ffc94a" /><path d="M44 48 40 90 16 68l2-38Z" fill="#c87812" /></svg>);
}
