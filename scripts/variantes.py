# Versiones livianas en public/images/web. Solo necesita public/images: python scripts/variantes.py
import json, os, glob
from PIL import Image, ImageFilter

os.makedirs('public/images/web', exist_ok=True)
manifest = {}

def guardar(im, nombre, anchos, calidad=76):
    hechos = []
    for w in sorted({min(a, im.width) for a in anchos}):
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(f'public/images/web/{nombre}-{w}.webp', quality=calidad, method=6)
        hechos.append(w)
    manifest[nombre] = {'w': im.width, 'h': im.height, 'anchos': hechos}

def sticker(im):
    """Contorno amarillo y sombra ya dibujados, para no calcular filtros CSS en cada cuadro."""
    r = max(3, round(im.width * .016)); pad = r * 5
    lienzo = Image.new('RGBA', (im.width + pad * 2, im.height + pad * 2))
    a = Image.new('L', lienzo.size); a.paste(im.getchannel('A'), (pad, pad))
    borde = a.filter(ImageFilter.GaussianBlur(r)).point(lambda v: 0 if v < 6 else min(255, (v - 6) * 24))
    sombra = Image.new('L', lienzo.size); sombra.paste(borde.point(lambda v: int(v * .4)), (0, r * 2))
    lienzo.paste((0, 0, 0, 255), (0, 0), sombra.filter(ImageFilter.GaussianBlur(r * 1.6)))
    lienzo.alpha_composite(Image.composite(Image.new('RGBA', lienzo.size, (255, 212, 0, 255)), Image.new('RGBA', lienzo.size), borde))
    lienzo.alpha_composite(im, (pad, pad))
    return lienzo

for f in sorted(glob.glob('public/images/*.webp')):
    n = os.path.basename(f)[:-5]; im = Image.open(f)
    if n.startswith('bolsa-'):
        im = im.convert('RGBA')
        guardar(sticker(im), n, [360, 480, 640])
        guardar(im, n.replace('bolsa-', 'mini-'), [96])
    elif n.startswith('toston'):
        guardar(im.convert('RGBA'), n, [128])
    elif n.startswith('logo'):
        guardar(im.convert('RGBA'), n, [96, 150], 90)
    else:
        guardar(im.convert('RGB'), n, [360, 560, 900], 72)

json.dump(manifest, open('src/data/fotos.json', 'w'), indent=1)
print(len(manifest), 'imágenes,', sum(os.path.getsize(f) for f in glob.glob('public/images/web/*')) // 1024, 'KiB en total')
