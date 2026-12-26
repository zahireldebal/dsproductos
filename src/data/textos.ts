export const marca = {
  nombre: 'Productos DS C.A.',
  rif: 'J-40387371-2',
  telefono: '+58 424-7540609',
  whatsapp: 'https://wa.me/584247540609',
  instagram: 'https://www.instagram.com/productosdsca/',
  bio: ['Snacks de Tostones & Yuca', 'Sabor y calidad a precios competitivos'],
  ubicacion: 'Zulia y El Vigía, Venezuela',
  direccion: '[POR CONFIRMAR]',
};

export const franja = ['100% natural', 'Libre de gluten', 'Hecho en Venezuela', 'Crunch'];

export const beneficios = [
  { titulo: 'Alta rotación', texto: 'Un snack que se mueve en el anaquel.' },
  { titulo: 'Excelentes márgenes', texto: 'Precios competitivos para que ganes.' },
  { titulo: 'Directo de fábrica', texto: 'Sin vueltas y con despachos programados.' },
  { titulo: 'Material publicitario', texto: 'Te apoyamos con material POP para tu local.' },
];

export const tiposComercio = ['Bodegón', 'Abasto', 'Supermercado', 'Distribuidora', 'Otro'];

const post = (c: string) => `https://www.instagram.com/p/${c}/`;

export const momentos = [
  { foto: 'momento-extingue-antojo', titulo: 'Extintor de antojos', alt: 'Extintor transparente lleno de bolsas DS: usa DS para extinguir el antojo', url: post('DeU_t4LCaeU') },
  { foto: 'momento-crunch-que-rota', titulo: 'El crunch que más rota', alt: 'Modelo con gorra DS sosteniendo una bolsa de tostones con ajo', url: post('DhQHKrBofGU') },
  { foto: 'momento-pide-tu-favorito', titulo: 'Pide tu favorito', alt: 'Chips de yuca y Trozitos DS en medio de un platanal', url: post('Df23FjzFDR5') },
  { foto: 'momento-nuevo-limon', titulo: 'Llegó el limón', alt: 'Anuncio de los nuevos tostones DS con limón', url: post('DgI8fhqIbub') },
  { foto: 'momento-negocio-que-suena', titulo: 'El negocio que sí suena', alt: 'Aliada comercial cargando una caja de Productos DS', url: post('DggDH17oVm4') },
  { foto: 'momento-quiero-de-ese', titulo: '¡Quiero de ese!', alt: 'Tostones DS con ajo, picante y sal sobre fondo verde', url: post('DecvrudFMs4') },
  { foto: 'momento-campo-venezolano', titulo: 'Del campo venezolano', alt: 'Trabajadora de DS mostrando una bolsa en un platanal', url: post('Df23FjzFDR5') },
  { foto: 'momento-precios-directos', titulo: 'Precios directos', alt: 'Caja de despacho de Productos DS', url: post('DhQHKrBofGU') },
] as const;
