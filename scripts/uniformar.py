"""Las 7 bolsas con la misma silueta, tamaño y pose, siguiendo las fotos que pasó la marca.

4 salen de material/nuevas (ampliadas con Real-ESRGAN). Como la ampliación deforma las letras pequeñas,
letreros, sello, logo e iconos se toman de fotos nítidas. Las otras 3 se ajustan a la misma silueta.
Uso (después de procesar_material.py): python scripts/uniformar.py
"""
import cv2, numpy as np, runpy
from PIL import Image, ImageDraw, ImageFont

O = 'material/originales/'
def leer(f):
    im = cv2.imread(f, cv2.IMREAD_UNCHANGED); assert im is not None, f; return im
def sobre_blanco(rgba):
    a = rgba[:, :, 3:] / 255; return (rgba[:, :, :3] * a + 255 * (1 - a)).astype(np.uint8)

hd = {}
# recortes nítidos que deja procesar_material.py
for n in ['sal', 'ajo', 'picante']:
    hd[n] = sobre_blanco(leer(f'{O}hd-{n}.png'))
reel = leer(O + 'reel-DfdO2A4i5Lu-30_8s.png')

def matriz(centro, ancho_origen, angulo_origen, destino, ancho_destino, angulo_destino):
    M = cv2.getRotationMatrix2D(centro, angulo_destino - angulo_origen, ancho_destino / ancho_origen)
    M[:, 2] += np.array(destino) - np.array(centro)
    return M

def pegar(base, src, mascara, M):
    tam = (base.shape[1], base.shape[0])
    w = cv2.warpAffine(src, M, tam, flags=cv2.INTER_LANCZOS4)
    a = cv2.warpAffine(mascara, M, tam, flags=cv2.INTER_LINEAR)[:, :, None] / 255
    return (base * (1 - a) + w * a).astype(np.uint8)

def rect_girado(forma, centro, w, h, ang):
    m = np.zeros(forma[:2], np.uint8)
    cv2.fillPoly(m, [cv2.boxPoints((centro, (w, h), -ang)).astype(np.int32)], 255); return m

def zona(forma, c, w, h):
    m = np.zeros(forma[:2], np.uint8); cv2.rectangle(m, (c[0] - w // 2, c[1] - h // 2), (c[0] + w // 2, c[1] + h // 2), 255, -1); return m

def borrar(base, centro, w, h, ang, claro=150):
    """Quita las letras blancas deformadas (y su borde) antes de poner las buenas."""
    blancas = ((base.min(axis=2) > claro).astype(np.uint8) * 255) & rect_girado(base.shape, centro, w, h, ang)
    return cv2.inpaint(base, cv2.dilate(blancas, np.ones((19, 19), np.uint8)), 7, cv2.INPAINT_TELEA)

def letras(base, src, c, w, h, ang_o, destino, ancho, ang_d, bordes, central=False):
    """Extrae las letras blancas de la foto nítida y les dibuja el borde del color del empaque nuevo."""
    R = cv2.getRotationMatrix2D(c, -ang_o, 1)
    recto = cv2.warpAffine(src, R, (src.shape[1], src.shape[0]), flags=cv2.INTER_CUBIC, borderValue=(0, 0, 0))
    corte = recto[c[1] - h // 2:c[1] + h // 2, c[0] - w // 2:c[0] + w // 2]
    k = ancho / w
    grande = cv2.resize(corte, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
    hsv = cv2.cvtColor(grande, cv2.COLOR_BGR2HSV)
    a = np.clip((hsv[:, :, 2].astype(float) - 160) * 6, 0, 255) * np.clip((95 - hsv[:, :, 1].astype(float)) / 30, 0, 1)
    a = a.astype(np.uint8)
    n, et, st, _ = cv2.connectedComponentsWithStats((a > 100).astype(np.uint8))
    for i in range(1, n):
        x, y, bw, bh, area = st[i]
        if area < 8 or x <= 1 or x + bw >= a.shape[1] - 1: a[et == i] = 0
    if central:  # la segunda línea es corta: fuera de ella solo hay trazos del fondo
        ah, aw = a.shape; a[int(ah * .62):, :int(aw * .33)] = 0; a[int(ah * .62):, int(aw * .67):] = 0
    lienzo = np.zeros(base.shape[:2], np.uint8)
    y0, x0 = destino[1] - a.shape[0] // 2, destino[0] - a.shape[1] // 2
    lienzo[y0:y0 + a.shape[0], x0:x0 + a.shape[1]] = a
    lienzo = cv2.warpAffine(lienzo, cv2.getRotationMatrix2D(destino, ang_d, 1), (base.shape[1], base.shape[0]))
    out = base.astype(float)
    for color, grosor in bordes:
        borde = cv2.dilate(lienzo, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (grosor * 2 + 1,) * 2))
        borde = cv2.GaussianBlur(borde, (3, 3), 0)[:, :, None] / 255
        out = out * (1 - borde) + np.array(color) * borde
    m = lienzo[:, :, None] / 255
    return (out * (1 - m) + 250 * m).astype(np.uint8)

# --- piezas tomadas de las fotos nítidas ---
def insignia_gluten(base, destino, ancho, ang):
    m = np.zeros(hd['ajo'].shape[:2], np.uint8); x0, y0, x1, y1, r = 30, 73, 178, 138, 16
    cv2.rectangle(m, (x0 + r, y0), (x1 - r, y1), 255, -1); cv2.rectangle(m, (x0, y0 + r), (x1, y1 - r), 255, -1)
    for p in [(x0 + r, y0 + r), (x1 - r, y0 + r), (x0 + r, y1 - r), (x1 - r, y1 - r)]: cv2.circle(m, p, r, 255, -1)
    return pegar(base, hd['ajo'], m, matriz((104, 105), 148, 0, destino, ancho, ang))

def sello(base, destino, ancho, ang):
    cx, cy, a, b = 565, 813, 67, 62
    pts = [(cx - a * .45, cy - b), (cx + a * .45, cy - b), (cx + a, cy - b * .45), (cx + a, cy + b * .45),
           (cx + a * .45, cy + b), (cx - a * .45, cy + b), (cx - a, cy + b * .45), (cx - a, cy - b * .45)]
    m = np.zeros(hd['ajo'].shape[:2], np.uint8); cv2.fillPoly(m, [np.array(pts, np.int32)], 255, cv2.LINE_AA)
    return pegar(base, hd['ajo'], m, matriz((cx, cy), 134, 0, destino, ancho, ang))

_p = hd['picante']
_m = np.zeros(_p.shape[:2], np.uint8)
cv2.grabCut(_p, _m, (505, 42, 160, 142), np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_RECT)
LOGO = np.where((_m == 1) | (_m == 3), 255, 0).astype(np.uint8)
LOGO = cv2.GaussianBlur(cv2.dilate(LOGO, np.ones((3, 3), np.uint8)), (3, 3), 0)

def logo(base, destino, ancho, ang):
    viejo = ((base.min(axis=2) > 140) | ((base[:, :, 2] > 120) & (base[:, :, 1] < 110))).astype(np.uint8) * 255
    viejo &= rect_girado(base.shape, destino, ancho * 1.08, ancho * .98, ang)
    base = cv2.inpaint(base, cv2.dilate(viejo, np.ones((13, 13), np.uint8)), 7, cv2.INPAINT_TELEA)
    return pegar(base, _p, LOGO, matriz((585, 112), 150, 0, destino, ancho, ang))

def peso(base, destino, ancho, ang, gramos):
    alto = int(ancho * .66); k = 4
    color = (64, 172, 125)  # verde del óvalo (BGR)
    im = Image.new('RGBA', (ancho * k, alto * k)); d = ImageDraw.Draw(im)
    d.ellipse((0, 0, ancho * k - 1, alto * k - 1), fill=(color[2], color[1], color[0], 255))
    f = lambda s: ImageFont.truetype('arialbd.ttf', int(s * k))
    d.text((ancho * k / 2, alto * k * .27), 'PESO NETO', font=f(ancho * .125), fill=(25, 45, 10, 255), anchor='mm')
    d.text((ancho * k / 2, alto * k * .64), gramos, font=f(ancho * .29), fill=(25, 45, 10, 255), anchor='mm')
    im = np.array(im.resize((ancho, alto), Image.LANCZOS))[:, :, [2, 1, 0, 3]]
    lienzo = np.zeros((*base.shape[:2], 4), np.uint8)
    y0, x0 = destino[1] - alto // 2, destino[0] - ancho // 2
    lienzo[y0:y0 + alto, x0:x0 + ancho] = im
    lienzo = cv2.warpAffine(lienzo, cv2.getRotationMatrix2D(destino, ang, 1), (base.shape[1], base.shape[0]))
    a = lienzo[:, :, 3:] / 255
    return (base * (1 - a) + lienzo[:, :, :3] * a).astype(np.uint8)

def silueta(im):
    dif = (np.abs(im.astype(int) - im[3, 3].astype(int)).sum(2) > 30).astype(np.uint8) * 255
    dif = cv2.morphologyEx(dif, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    cn, _ = cv2.findContours(dif, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    m = np.zeros(dif.shape, np.uint8); cv2.drawContours(m, [max(cn, key=cv2.contourArea)], -1, 255, -1)
    return cv2.GaussianBlur(cv2.erode(m, np.ones((5, 5), np.uint8)), (5, 5), 0)

W, H = 1084, 1408
def plantilla(n):  # todas al mismo lienzo: difieren en pocos píxeles
    return cv2.resize(leer(f'{O}nuevas-sr/{n}-sr.png')[:, :, :3], (W, H), interpolation=cv2.INTER_CUBIC)
ALTO_FINAL = 900
salida = {}
def guardar(n, bgr, a):
    x, y, w, h = cv2.boundingRect((a > 20).astype(np.uint8))
    rgba = np.dstack([bgr, a])[y:y + h, x:x + w]
    rgba = cv2.resize(rgba, (round(w * ALTO_FINAL / h), ALTO_FINAL), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'public/images/bolsa-{n}.webp', rgba, [cv2.IMWRITE_WEBP_QUALITY, 92]); salida[n] = rgba

# --- las cuatro de las fotos nuevas ---
VERDE, MARRON, ROJO = (35, 80, 12), (15, 55, 105), (20, 12, 115)
PLANTILLA = {
    #           gluten       logo         arriba               abajo                        sello        peso
    'sal':     ((245, 383), (702, 310), ((495, 442), 292), ((568, 906), 205), (828, 1003), (312, 943), VERDE),
    'ajo':     ((215, 352), (742, 282), ((482, 325), 296), ((560, 815), 205), (838, 1011), (312, 950), MARRON),
    'picante': ((240, 375), (710, 303), ((495, 440), 292), ((582, 920), 245), (840, 1012), (306, 952), ROJO),
}
ABAJO = {'sal': ((334, 602), 200, 112, 9), 'ajo': ((332, 588), 228, 104, 0), 'picante': ((354, 645), 262, 114, 0)}
mascara_plantilla = None
for n, (g, lg, (ta, wa_), (tb, wb), s, p, borde) in PLANTILLA.items():
    im = plantilla(n)
    a = silueta(im)
    if n == 'sal': mascara_plantilla = a
    im = borrar(im, ta, wa_ + 14, 112, 9)
    im = borrar(im, tb, wb + 14, 116, 9)
    im = letras(im, hd['ajo'], (347, 116), 292, 82, 0, ta, wa_, 9, [(borde, 8)], central=True)
    c, w, h, ang = ABAJO[n]
    im = letras(im, hd[n], c, w, h, ang, tb, wb, 9, [(borde, 8)])
    im = insignia_gluten(im, g, 186, 9)
    im = logo(im, lg, 152, 9)
    im = sello(im, s, 152, 9)
    im = peso(im, p, 154, 9, '80 g')
    guardar(n, im, a)

# yuca con limón: letreros e iconos del reel, donde se leen en alta
im = plantilla('yuca-limon'); a = silueta(im)
def letrero(base, origen, puntos, ancho_o, ang_o, destino, ancho, ang, tapar):
    """Pega un letrero entero (letras y contorno) trazado sobre un recorte x3 del reel."""
    pts = np.array([(origen[0] + x / 3, origen[1] + y / 3) for x, y in puntos], np.int32)
    m = np.zeros(reel.shape[:2], np.uint8); cv2.fillPoly(m, [pts], 255, cv2.LINE_AA)
    base = cv2.inpaint(base, rect_girado(base.shape, destino, *tapar, ang), 9, cv2.INPAINT_TELEA)
    x, y, w, h = cv2.boundingRect(pts)
    return pegar(base, reel[:, :, :3], m, matriz((x + w // 2, y + h // 2), ancho_o, ang_o, destino, ancho, ang))

YUCA_CHIPS = [(148,118),(250,125),(262,150),(330,148),(345,175),(420,168),(470,195),(560,190),(600,215),(640,220),(690,245),(705,225),(775,222),(830,395),(800,412),(730,395),(700,375),(640,370),(600,355),(590,375),(610,410),(590,478),(545,478),(450,462),(370,440),(290,418),(262,385),(262,325),(275,305),(190,290),(165,265)]
CON_LIMON = [(335,135),(360,120),(480,140),(590,150),(685,165),(685,240),(665,250),(700,265),(775,285),(780,440),(755,450),(755,545),(735,555),(590,535),(590,595),(560,603),(450,585),(300,550),(285,520),(295,475),(180,445),(160,420),(165,365),(215,345),(210,250),(225,195),(300,205),(320,180)]
im = letrero(im, (790, 1020), YUCA_CHIPS, 228, -13, (473, 336), 180, 9, (168, 100))
im = letrero(im, (690, 1470), CON_LIMON, 207, -11, (540, 738), 188, 8, (176, 112))
iconos = [((665, 1052), 112, 90, (224, 352)), ((655, 1137), 112, 84, (234, 428)), ((637, 1224), 84, 88, (245, 503)), ((622, 1313), 76, 92, (260, 576))]
# primero se borra toda la columna de iconos deformados
columna = np.zeros((H, W), np.uint8)
cv2.fillPoly(columna, [np.array([(170, 312), (282, 308), (306, 612), (200, 620)])], 255)
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
viejo = (((hsv[:, :, 1] < 135) | (hsv[:, :, 2] < 120)).astype(np.uint8) * 255) & columna & cv2.erode(a, np.ones((15, 15), np.uint8))
im = cv2.inpaint(im, cv2.dilate(viejo, np.ones((9, 9), np.uint8)), 6, cv2.INPAINT_TELEA)
for c, w, h, dst in iconos:
    m = ((reel[:, :, 2].astype(int) - reel[:, :, 1].astype(int) > -12).astype(np.uint8) * 255) & zona(reel.shape, c, w, h)
    m[reel[:, :, :3].min(axis=2) > 232] = 0
    m = cv2.GaussianBlur(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)), (3, 3), 0)
    im = pegar(im, reel[:, :, :3], m, matriz(c, w, 0, dst, int(w * .92), 4))
im = logo(im, (701, 301), 138, 9)
im = sello(im, (809, 1014), 130, 9)
im = peso(im, (391, 1083), 122, 9, '70 g')
guardar('yuca-limon', im, a)

# --- las tres que no vinieron: misma silueta, inclinación y tamaño ---
ANG = 9.5
R = cv2.getRotationMatrix2D((W / 2, H / 2), -ANG, 1)           # endereza la plantilla
plana = cv2.warpAffine(mascara_plantilla, R, (W, H))
def bordes(m):
    filas = np.where((m > 128).any(axis=1))[0]
    izq = np.array([np.argmax(m[y] > 128) for y in filas], float)
    der = np.array([m.shape[1] - 1 - np.argmax(m[y][::-1] > 128) for y in filas], float)
    suave = lambda v: np.convolve(np.pad(v, 12, mode='edge'), np.ones(25) / 25, 'valid')
    return filas, suave(izq), suave(der)

def ajustar(n):
    src = leer(f'public/images/bolsa-{n}.webp')
    src = cv2.copyMakeBorder(src, 4, 4, 4, 4, cv2.BORDER_CONSTANT)
    ft, lt, rt = bordes(plana); fs, ls, rs = bordes(src[:, :, 3])
    fs, ls, rs = fs[8:-8], ls[8:-8], rs[8:-8]
    mapx = np.zeros((H, W), np.float32); mapy = np.zeros((H, W), np.float32)
    xs = np.arange(W, dtype=np.float32)
    for y in range(H):
        v = np.clip((y - ft[0]) / (ft[-1] - ft[0]), 0, 1); i = min(int(v * (len(ft) - 1)), len(ft) - 1)
        ys = fs[0] + v * (fs[-1] - fs[0]); l = np.interp(ys, fs, ls); r = np.interp(ys, fs, rs)
        u = (xs - lt[i]) / max(rt[i] - lt[i], 1)
        mapx[y] = l + np.clip(u, .004, .996) * (r - l); mapy[y] = ys
    llano = cv2.remap(src[:, :, :3], mapx, mapy, cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
    # sombra suave en los bordes y sellado arriba y abajo, como en las demás
    d = cv2.distanceTransform((plana > 128).astype(np.uint8), cv2.DIST_L2, 5)
    sombra = .72 + .28 * np.clip(d / 60, 0, 1)
    llano = (llano * sombra[:, :, None]).astype(np.uint8)
    brillo = llano.copy()
    for y in (ft[0] + 62, ft[-1] - 62): cv2.line(brillo, (0, y), (W, y), (235, 235, 235), 7, cv2.LINE_AA)
    llano = cv2.addWeighted(brillo, .38, llano, .62, 0)
    Ri = cv2.getRotationMatrix2D((W / 2, H / 2), ANG, 1)
    bgr = cv2.warpAffine(llano, Ri, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    if n == 'yuca-sal':  # primero se borra el logo viejo, que asomaba cortado por el borde
        claro = ((bgr.min(axis=2) > 130) | (cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)[:, :, 1] > 170)).astype(np.uint8) * 255
        claro &= rect_girado(bgr.shape, (832, 272), 170, 170, 9)
        bgr = cv2.inpaint(bgr, cv2.dilate(claro, np.ones((13, 13), np.uint8)), 7, cv2.INPAINT_TELEA)
        bgr = logo(bgr, (718, 292), 146, 9)
    guardar(n, bgr, mascara_plantilla)

for n in ['limon', 'yuca-sal', 'trozitos']: ajustar(n)

runpy.run_path('scripts/variantes.py')
