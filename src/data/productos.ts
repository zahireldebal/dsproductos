export type Ingrediente = 'toston' | 'yuca' | 'ajo' | 'aji' | 'limon' | 'sal' | 'trozo';

export interface Producto {
  id: string;
  nombre: string;
  gigante: string;
  corto: string;
  descripcion: string;
  color: string;
  fondo: string;
  tinta: string;
  boton: string;
  botonTinta: string;
  foto: 'bolsa-sal' | 'bolsa-ajo' | 'bolsa-picante' | 'bolsa-limon' | 'bolsa-yuca-sal' | 'bolsa-yuca-limon' | 'bolsa-trozitos';
  nuevo?: string;
  ingredientes: Ingrediente[];
}

const amarillo = { boton: '#FFD400', botonTinta: '#3B2115' };

export const productos: Producto[] = [
  { id: 'sal', nombre: 'Tostones de plátano con sal', gigante: 'CON SAL', corto: 'Sal', color: 'turquesa',
    descripcion: 'El clásico: plátano, su punto de sal y un crunch que se escucha.',
    fondo: '#07676D', tinta: '#FFFFFF', ...amarillo, foto: 'bolsa-sal', ingredientes: ['toston', 'sal', 'toston', 'sal'] },
  { id: 'ajo', nombre: 'Tostones de plátano con ajo', gigante: 'CON AJO', corto: 'Ajo', color: 'verde oscuro',
    descripcion: 'Con carácter: el plátano de siempre con todo el sabor del ajo.',
    fondo: '#0B4A22', tinta: '#FFFFFF', ...amarillo, foto: 'bolsa-ajo', ingredientes: ['ajo', 'toston', 'ajo', 'toston'] },
  { id: 'picante', nombre: 'Tostones de plátano con picante', gigante: 'PICANTE', corto: 'Picante', color: 'magenta',
    descripcion: 'Para quien pide candela: crujiente primero, picantico después.',
    fondo: '#B3124F', tinta: '#FFFFFF', ...amarillo, foto: 'bolsa-picante', ingredientes: ['aji', 'toston', 'aji', 'toston'] },
  { id: 'limon', nombre: 'Tostones de plátano con limón', gigante: 'LIMÓN', corto: 'Limón', color: 'verde',
    descripcion: 'El nuevo favorito: plátano tostadito con el toque ácido del limón.',
    fondo: '#17701F', tinta: '#FFFFFF', ...amarillo, foto: 'bolsa-limon', nuevo: 'Nuevo · 70 g', ingredientes: ['limon', 'toston', 'limon', 'toston'] },
  { id: 'yuca-sal', nombre: 'Yuca con sal', gigante: 'YUCA', corto: 'Yuca sal', color: 'marrón',
    descripcion: 'Chips de yuca finitos, dorados y con su sal. Difícil parar en uno.',
    fondo: '#4A2A18', tinta: '#FFF6DF', ...amarillo, foto: 'bolsa-yuca-sal', ingredientes: ['yuca', 'sal', 'yuca', 'yuca'] },
  { id: 'yuca-limon', nombre: 'Yuca con limón', gigante: 'YUCA', corto: 'Yuca limón', color: 'verde lima',
    descripcion: 'La yuca crujiente con un limonazo que despierta.',
    fondo: '#7AC61C', tinta: '#10280A', boton: '#0B4A22', botonTinta: '#FFFFFF', foto: 'bolsa-yuca-limon', ingredientes: ['limon', 'yuca', 'limon', 'yuca'] },
  { id: 'trozitos', nombre: 'Trozitos de rico tostón', gigante: 'TROZITOS', corto: 'Trozitos', color: 'naranja',
    descripcion: 'En pedacitos, para picar solo o para ponerle crunch a tu comida.',
    fondo: '#F97316', tinta: '#2A1205', boton: '#3B2115', botonTinta: '#FFF6DF', foto: 'bolsa-trozitos', ingredientes: ['trozo', 'trozo', 'trozo', 'trozo'] },
];
