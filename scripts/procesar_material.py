# Genera public/images y src/data/fotos.json desde material/originales.
# Uso: python scripts/procesar_material.py   (requiere opencv-python, numpy, pillow)
import cv2,numpy as np
P={
'sal':('DggDH17oVm4_2',[(105,928),(130,924),(200,912),(300,888),(392,864),(402,890),(396,940),(400,1050),(410,1150),(424,1230),(431,1270),(350,1290),(260,1310),(190,1326),(190,1290),(171,1220),(155,1100),(133,1000)]),
'yuca-sal':('DggDH17oVm4_2',[(392,877),(500,880),(600,878),(670,875),(667,940),(658,1050),(649,1150),(654,1278),(600,1281),(500,1281),(401,1283),(402,1150),(403,1000)]),
'picante':('DggDH17oVm4_2',[(660,884),(750,894),(850,908),(977,925),(960,980),(944,1080),(930,1180),(916,1323),(850,1316),(750,1300),(622,1284),(637,1150),(653,1000)]),
'trozitos':('Df23FjzFDR5_4',[(359,904),(500,903),(737,906),(715,1000),(711,1100),(722,1200),(741,1312),(600,1316),(470,1317),(361,1313),(368,1200),(386,1100),(378,1000)]),
'yuca-limon':('DecvrudFMs4_7',[(461,822),(560,778),(700,729),(862,682),(925,678),(941,730),(956,850),(988,940),(1018,1050),(1040,1170),(1054,1262),(1000,1305),(905,1349),(645,1349),(614,1290),(568,1150),(518,1000)]),
}
tiles=[]
for name,(src,pts) in P.items():
    img=cv2.imread(f'material/originales/{src}.jpg')
    poly=np.zeros(img.shape[:2],np.uint8); cv2.fillPoly(poly,[np.array(pts)],255)
    k=lambda n:np.ones((n,n),np.uint8)
    mask=np.full(poly.shape,cv2.GC_BGD,np.uint8)
    mask[poly>0]=cv2.GC_PR_FGD
    mask[cv2.erode(poly,k(29))>0]=cv2.GC_FGD
    b,f=np.zeros((1,65)),np.zeros((1,65))
    cv2.grabCut(img,mask,None,b,f,6,cv2.GC_INIT_WITH_MASK)
    a=np.where(((mask==1)|(mask==3))&(poly>0),255,0).astype(np.uint8)
    a=cv2.morphologyEx(a,cv2.MORPH_OPEN,k(5))
    a=np.where(cv2.GaussianBlur(cv2.copyMakeBorder(a,20,20,20,20,cv2.BORDER_CONSTANT),(13,13),0)>127,255,0).astype(np.uint8)[20:-20,20:-20]
    a=cv2.GaussianBlur(cv2.erode(a,k(3)),(3,3),0)
    x,y,w,h=cv2.boundingRect(a)
    out=np.dstack([img,a])[y:y+h,x:x+w]
    cv2.imwrite(f'public/images/bolsa-{name}.webp',out,[cv2.IMWRITE_WEBP_QUALITY,92])
img=cv2.imread('material/originales/DgI8fhqIbub_1.jpg'); tiles=[]
for i,(x0,y0,x1,y1) in zip([1,3],[(322,420,515,605),(497,1000,672,1172)]):
    c=img[y0:y1,x0:x1].copy()
    m=np.zeros(c.shape[:2],np.uint8); b,f=np.zeros((1,65)),np.zeros((1,65))
    cv2.grabCut(c,m,(4,4,c.shape[1]-8,c.shape[0]-8),b,f,8,cv2.GC_INIT_WITH_RECT)
    a=np.where((m==1)|(m==3),255,0).astype(np.uint8)
    hsv=cv2.cvtColor(c,cv2.COLOR_BGR2HSV); a[(hsv[:,:,0]>42)]=0
    n,l,st,_=cv2.connectedComponentsWithStats(a); a=np.where(l==1+np.argmax(st[1:,4]),255,0).astype(np.uint8)
    cn,_=cv2.findContours(a,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE); cv2.drawContours(a,cn,-1,255,-1)
    a=cv2.GaussianBlur(cv2.erode(a,np.ones((3,3),np.uint8)),(3,3),0)
    x,y,w,h=cv2.boundingRect(a); out=np.dstack([c,a])[y:y+h,x:x+w]; cv2.imwrite(f'public/images/toston-{i+1}.webp',out,[cv2.IMWRITE_WEBP_QUALITY,90])

import json,glob,os
from PIL import Image,ImageDraw
# nombre: (origen, recorte)  recorte = x0,y0,x1,y1
F={
 'campo-cosecha-platano':('Df23FjzFDR5_2',(380,615,1080,1350)),
 'campo-bolsa-en-mano':('Df23FjzFDR5_3',(545,260,1080,1270)),
 'campo-platanal-bolsas':('Df23FjzFDR5_1',(0,740,1080,1350)),
 'campo-platano-y-yuca':('Dg0yJYgIWQf_1',(105,975,1065,1126)),
 'materia-prima-chips':('Dg0yJYgIWQf_2',(0,650,900,1350)),
 'textura-chips':('DeuxbHplD-6_1',(0,0,1030,430)),
 'modelo-gorra-ds':('DhQHKrBofGU_1',(0,0,1030,840)),
 'momento-extingue-antojo':('DeU_t4LCaeU_1',None),
 'momento-crunch-que-rota':('DhQHKrBofGU_1',None),
 'momento-pide-tu-favorito':('Df23FjzFDR5_4',None),
 'momento-nuevo-limon':('DgI8fhqIbub_1',None),
 'momento-negocio-que-suena':('DggDH17oVm4_1',None),
 'momento-quiero-de-ese':('DecvrudFMs4_1',None),
 'momento-campo-venezolano':('Df23FjzFDR5_2',None),
 'momento-precios-directos':('DhQHKrBofGU_3',None),
}
for n,(src,box) in F.items():
    im=Image.open(f'material/originales/{src}.jpg').convert('RGB')
    if box: im=im.crop(box)
    if n.startswith('momento'): im.thumbnail((720,900))
    im.save(f'public/images/{n}.webp',quality=82,method=6)
logo=Image.open('material/originales/logo.jpg').convert('RGBA')
m=Image.new('L',(600,600),0); ImageDraw.Draw(m).ellipse((6,6,594,594),fill=255)
logo.putalpha(m.resize((150,150),Image.LANCZOS))
logo.save('public/images/logo-productos-ds.webp',quality=95); logo.resize((64,64),Image.LANCZOS).save('public/favicon.png')
Image.open('material/originales/DecvrudFMs4_1.jpg').convert('RGB').save('public/images/og.jpg',quality=82)

# --- Bolsas en alta resolución (sustituyen a los recortes de fotos grupales) ---
import cv2, numpy as np
O='material/originales/'
def guardar(rgba,nombre,alto=900):
    h=min(alto,rgba.shape[0]); w=round(rgba.shape[1]*h/rgba.shape[0])
    cv2.imwrite(f'public/images/bolsa-{nombre}.webp',cv2.resize(rgba,(w,h),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,90])
def con_alfa(img,a):
    x,y,w,h=cv2.boundingRect(a); return np.dstack([img,a])[y:y+h,x:x+w]
def poligono(img,pts):
    a=np.zeros(img.shape[:2],np.uint8); cv2.fillPoly(a,[np.array(pts)],255,cv2.LINE_AA)
    return con_alfa(img,a)
def anillo(src,semilla):
    """Bolsas del reel: traen borde blanco de sticker, que sirve de guía."""
    im=cv2.imread(O+src)
    blanco=cv2.morphologyEx((im.min(axis=2)>200).astype(np.uint8)*255,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
    libre=cv2.bitwise_not(blanco); ff=np.zeros((im.shape[0]+2,im.shape[1]+2),np.uint8)
    cv2.floodFill(libre,ff,semilla,128,0,0)
    cn,_=cv2.findContours((libre==128).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    a=np.zeros(im.shape[:2],np.uint8); cv2.drawContours(a,[max(cn,key=cv2.contourArea)],-1,255,-1)
    a=cv2.GaussianBlur(cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((7,7),np.uint8)),(3,3),0)
    return con_alfa(im,a)
def sin_cartel(base,donante,caja,extra):
    """Cubre el cartel del post con la misma zona de otra foto real de la bolsa (no genera nada)."""
    A=cv2.imread(O+base); bgr,al=donante[:,:,:3],donante[:,:,3]
    bgr=cv2.resize(bgr,None,fx=3,fy=3,interpolation=cv2.INTER_LANCZOS4); al=cv2.resize(al,None,fx=3,fy=3)
    x0,y0,x1,y1=caja
    m=np.full(A.shape[:2],255,np.uint8); m[y0-15:y1+25,x0-20:x1+25]=0
    sift=cv2.SIFT_create(8000)
    ka,da=sift.detectAndCompute(cv2.cvtColor(A,cv2.COLOR_BGR2GRAY),m); kb,db=sift.detectAndCompute(cv2.cvtColor(bgr,cv2.COLOR_BGR2GRAY),al)
    buenos=[p for p,q in cv2.BFMatcher().knnMatch(db,da,2) if p.distance<0.75*q.distance]
    cv2.setRNGSeed(0)
    H,_=cv2.findHomography(np.float32([kb[g.queryIdx].pt for g in buenos]),np.float32([ka[g.trainIdx].pt for g in buenos]),cv2.RANSAC,4)
    W=cv2.warpPerspective(bgr,H,(A.shape[1],A.shape[0]),flags=cv2.INTER_LANCZOS4)
    hueco=np.zeros(A.shape[:2],np.float32); cv2.rectangle(hueco,(x0-6,y0-6),(x1+8,y1+extra),1,-1)
    aro=(cv2.dilate(hueco,np.ones((71,71)))-cv2.dilate(hueco,np.ones((9,9))))>0
    for c in range(3):
        a,b=A[:,:,c][aro].astype(float),W[:,:,c][aro].astype(float)
        W[:,:,c]=np.clip((W[:,:,c]-b.mean())*(a.std()/b.std())+a.mean(),0,255)
    W=cv2.addWeighted(W,1.5,cv2.GaussianBlur(W,(0,0),2),-.5,0)
    h=cv2.GaussianBlur(hueco,(15,15),0)[:,:,None]
    return (A*(1-h)+W*h).astype(np.uint8)

guardar(anillo('reel-DfdO2A4i5Lu-30s.png',(90,330)),'sal')
guardar(anillo('reel-DfdO2A4i5Lu-31s.png',(390,760)),'ajo')
don=poligono(cv2.imread(O+'DhYRbf5IXAM_4.jpg'),[(280,586),(533,585),(517,720),(529,921),(298,920),(305,780),(290,630)])
guardar(poligono(sin_cartel('DglGDcEIbnJ_1.jpg',don,(187,493,893,876),16),
  [(38,0),(1028,0),(1018,150),(994,300),(975,500),(978,700),(990,900),(1010,1100),(1034,1270),(1042,1349),(700,1342),(400,1340),(32,1349),(34,1300),(70,1150),(100,950),(106,700),(104,450),(98,300),(62,150),(40,60)]),'limon')
don=cv2.imread('public/images/bolsa-picante.webp',cv2.IMREAD_UNCHANGED)
guardar(poligono(sin_cartel('DglGDcEIbnJ_2.jpg',don,(160,478,920,858),40),
  [(6,0),(1060,0),(1044,150),(1024,320),(1012,500),(1015,700),(1025,900),(1040,1100),(1054,1300),(1058,1349),(20,1349),(22,1320),(46,1200),(80,1000),(86,800),(88,600),(84,450),(60,300),(26,150)]),'picante')
for n in ['yuca-sal','trozitos']: guardar(cv2.imread(O+f'preparada-{n}.png',cv2.IMREAD_UNCHANGED),n)
dims={os.path.basename(p)[:-5]:list(Image.open(p).size) for p in sorted(glob.glob('public/images/*.webp'))}
json.dump(dims,open('src/data/fotos.json','w'),indent=1)
print(dims)

# --- Contornos afinados de las dos bolsas de yuca (quitan restos del fondo) ---
def panel(pts,x0,y0,k,dx=0): return [(round(x0+(X-dx)/k),round(y0+Y/k)) for X,Y in pts]
yl=panel([(36,244),(200,192),(400,142),(688,80),(697,130),(712,250),(730,350),(755,450),(786,540),(825,640),(855,730),(888,810),(906,858),(750,920),(560,972),(470,998),(295,998),(281,900),(256,780),(236,680),(196,580),(156,480),(111,370),(66,290)],440,650,1000/700)
guardar(poligono(cv2.imread(O+'DecvrudFMs4_7.jpg'),yl),'yuca-limon')
ys=panel([(994,62),(1100,64),(1250,62),(1400,70),(1566,64),(1556,200),(1560,330),(1560,480),(1545,600),(1522,700),(1494,800),(1470,880),(1462,934),(1300,934),(1150,932),(988,932),(996,880),(1026,750),(1048,600),(1046,450),(1016,250),(1006,100)],360,850,1000/460,914)
src=cv2.imread(O+'DggDH17oVm4_2.jpg'); pre=cv2.imread(O+'preparada-yuca-sal.png',cv2.IMREAD_UNCHANGED)
# ubicar la imagen preparada dentro de la foto original para aplicarle el contorno
mejor=max(((cv2.minMaxLoc(cv2.matchTemplate(src,cv2.resize(pre[:,:,:3],(w,round(pre.shape[0]*w/pre.shape[1])),interpolation=cv2.INTER_AREA),cv2.TM_CCORR_NORMED,mask=cv2.resize(pre[:,:,3],(w,round(pre.shape[0]*w/pre.shape[1])),interpolation=cv2.INTER_NEAREST).repeat(1).reshape(round(pre.shape[0]*w/pre.shape[1]),w,1).repeat(3,2))),w) for w in range(262,286)),key=lambda r:r[0][1])
(_,_,_,(ox,oy)),w=mejor; k=pre.shape[1]/w
mask=np.zeros(pre.shape[:2],np.uint8); cv2.fillPoly(mask,[np.array([(round((x-ox)*k),round((y-oy)*k)) for x,y in ys])],255,cv2.LINE_AA)
pre[:,:,3]=np.minimum(pre[:,:,3],mask)
x,y,w,h=cv2.boundingRect(pre[:,:,3]); guardar(pre[y:y+h,x:x+w],'yuca-sal')

# dimensiones para <img>
dims={os.path.basename(p)[:-5]:list(Image.open(p).size) for p in sorted(glob.glob('public/images/*.webp'))}
json.dump(dims,open('src/data/fotos.json','w'),indent=1)
print(dims)
