# Productos DS · prototipo web

Landing de tostones de plátano y chips de yuca. Vite, React, TypeScript, Tailwind, Motion y Embla.

## Desarrollo

```
npm install
npm run dev
```

## Publicar en Cloudflare

En el panel de Cloudflare: **Workers & Pages → Create → Import a repository** y elegir este repositorio.

| Opción | Workers | Pages |
|---|---|---|
| Build command | `npm run build` | `npm run build` |
| Deploy command | `npx wrangler deploy` | (no aplica) |
| Carpeta de salida | la lee de `wrangler.jsonc` | `dist` |

La versión de Node está en `.nvmrc`; las cabeceras, en `public/_headers`.

## Antes de salir del modo prototipo

- Quitar `noindex` en `index.html` y la cabecera `X-Robots-Tag` en `public/_headers`.
- Poner `og:image` con la URL absoluta del dominio.
- Completar la dirección (`[POR CONFIRMAR]`) en `src/data/textos.ts`.

## Imágenes

Las que usa la web están en `public/images/`. Su origen está en `material/inventario.md`.
`python scripts/variantes.py` crea las versiones livianas de `public/images/web/` (súbelas junto con `src/data/fotos.json`).
`npm run material` las regenera todas, pero necesita `material/originales/`, que no se sube al repositorio.
