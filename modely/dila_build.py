"""Díla pro aplikaci (staré fotky na panelu, prázdný rám, sochy): python3 dila_build.py složka_se_zdroji výstup"""
import sys,os,numpy as np,trimesh
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ar_build import build_obraz,export,box,solid,plaque,quad,TextureVisuals,PBRMaterial
def socha(src,vyska=2.5,ploch=45000,barva=(.87,.90,.23),otoc=None):
    m=trimesh.load(src,force='mesh'); m=trimesh.Trimesh(m.vertices,m.faces); m.merge_vertices(merge_tex=True,merge_norm=True) # bez švů textury
    if len(m.faces)>ploch: m=m.simplify_quadric_decimation(face_count=ploch)
    if otoc is not None: m.apply_transform(otoc)
    m.apply_scale(vyska/m.extents[1]); lo,hi=m.bounds; m.apply_translation([-(lo[0]+hi[0])/2,-lo[1],-(lo[2]+hi[2])/2])
    m.visual=TextureVisuals(material=PBRMaterial(baseColorFactor=[*barva,1],roughnessFactor=.85,metallicFactor=0)); m.metadata['mat']=dict(color=barva); _=m.vertex_normals; return m
def ram(barva=(.85,.90,.18),w=2.2,h=2.5,f=.14):
    r=solid([box(w,f,.16),box(w,f,.16,y=h-f),box(f,h,.16,x=-w/2+f/2),box(f,h,.16,x=w/2-f/2)],barva); r.metadata['mat']=dict(color=barva); return {'ram':r}
def podstavec():
    k=solid([box(1.3,.1,1.0),box(1.1,.5,.8,y=.1),box(1.2,.08,.9,y=.6)],(.95,.94,.90))
    d=plaque([('MARY DURAS',120,True),('sochařka',64,False),('1898–1982',64,False),('Sem by patřila její socha.',52,True)],h=560,bg=(239,244,131,255))
    return {'podstavec':k,'deska':quad(.82,.448,d,y=.13,z=.401)}
FOTKY={'radnice-1893':('LIBEREC 1893','stará a nová radnice','Franz Neumann'),
       'synagoga-1911':('SYNAGOGA 1911','Café Post a synagoga','pohlednice, autor neznámý'),
       'synagoga-1910':('SYNAGOGA','kolem roku 1910','pohlednice, autor neznámý')}
if __name__=='__main__':
    # zdroj: složka s <id>.jpg a skeny Smithsonian Open Access (CC0, osa Y nahoru): t.obj 3d/88de08dd…, p.obj 3d/0dc68216…, kreslo.obj 3d/ff607e3c…; lewis.obj ze 3d.si.edu, Old Arrow Maker 99ca3d6f…
    zdroj,out=os.path.abspath(sys.argv[1]),sys.argv[2]; os.makedirs(out,exist_ok=True)
    for id,(n,a,b) in FOTKY.items():
        print(id,export(build_obraz({'obrazek':f'{zdroj}/{id}.jpg','sirka_cm':300,'stred_m':1.7,'napis':n,'deska':[a,b]},'/'),out,id))
    print('ram',export(ram(),out,'ram')); print('duras',export(podstavec(),out,'duras'))
    for id,f,v,c in [('tanecnice','t',2.6,(.95,.94,.90)),('prisera','p',2.0,(.85,.90,.18)),('kreslo','kreslo',3.0,(.42,.18,.45)),('lewis','lewis',2.2,(.95,.94,.90))]:
        print(id,export({'socha':socha(f'{zdroj}/{f}.obj',v,barva=c)},out,id))
    for f in os.listdir(out):
        if f.endswith('.gltf.json'): os.remove(f'{out}/{f}')
