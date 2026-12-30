# Inventario de material

Fuente: @productosdsca, visto sin iniciar sesión el 26/12/2026 (sin likes, follows, comentarios ni mensajes).
Segunda ronda (mismo día): reel y posts DglGDcEIbnJ y DhYRbf5IXAM para mejorar los empaques.
Originales en `material/originales/` (1080 × 1350; logo 150 × 150). Se regeneran con `npm run material`.

| Archivo en public/images | Post (lámina) | Contenido | Uso |
|---|---|---|---|
| logo-productos-ds, favicon.png | foto de perfil | Logo circular | Header, footer, favicon |
| bolsa-sal, bolsa-ajo, bolsa-picante | material/nuevas + reel DfdO2A4i5Lu y posts | Diseño de las fotos de la marca, ampliado con Real-ESRGAN; letreros, sello, logo y gluten tomados de fotos nítidas | Hero |
| bolsa-yuca-limon | material/nuevas + reel DfdO2A4i5Lu | Igual; letreros e iconos del reel | Hero |
| bolsa-limon, bolsa-yuca-sal, bolsa-trozitos | fotos de Instagram (DglGDcEIbnJ, DhYRbf5IXAM, DggDH17oVm4, Df23FjzFDR5) | No vinieron en las fotos nuevas: ajustadas a la misma silueta y tamaño (su forma original se deforma un poco) | Hero |
| toston-2, toston-4 | DgI8fhqIbub (1) | Tostones sueltos recortados | Flotantes, franja |
| campo-cosecha-platano | Df23FjzFDR5 (2) | Trabajadora en el platanal | Del campo al crunch |
| campo-platano-y-yuca | Dg0yJYgIWQf (1) | Plátanos y yuca (sin adornos navideños) | Del campo al crunch |
| materia-prima-chips | Dg0yJYgIWQf (2) | Chips de plátano y yuca | Del campo al crunch |
| campo-platanal-bolsas | Df23FjzFDR5 (1) | Tres bolsas en el platanal | Lleva DS a tu negocio |
| modelo-gorra-ds | DhQHKrBofGU (1) | Modelo con bolsa | ¿Por qué DE ESE? |
| momento-* (8) | los de arriba, DeU_t4LCaeU, DggDH17oVm4 | Piezas completas | Momentos DS |
| og.jpg | DecvrudFMs4 (1) | Portada de puntos de venta | Open Graph |

Sin usar en la web: campo-bolsa-en-mano, textura-chips.

## Datos leídos
- Aliados: DecvrudFMs4, láminas 3 a 6 (`src/data/aliados.ts`). El post escribe "Inverciones"; en la web va "Inversiones".
- Nombre: reel DfdO2A4i5Lu, "¿Cómo le llamaremos?" / "Quiero de ese…".
- Zulia y El Vigía: DhQHKrBofGU y Dg0yJYgIWQf.

## Fotos que pasó la marca (material/nuevas)
- 10 JPEG de WhatsApp, 591 × 422 (9 distintas): yuca con limón 70 g; sal y ajo 28/80/140 g; picante 80/140 g. Carpeta fuera de git.
- Traen sal en verde y picante en rojo; en Instagram se ven turquesa y magenta. **[POR CONFIRMAR]** cuál es el empaque vigente. La web sigue las fotos nuevas.
- El peso "80 g" / "70 g" se volvió a escribir porque la ampliación lo deformaba.
- Las fotos de campo y Momentos DS muestran todavía el empaque anterior.
- `scripts/uniformar.py` arma las 7 bolsas (lo llama `npm run material`).

## Descartado
- DhavJgSC-xA (línea completa): empaques con texto deformado, aparenta ser generada con IA.
