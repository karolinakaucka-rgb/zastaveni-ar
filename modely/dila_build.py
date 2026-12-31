"""Díla pro aplikaci: python3 dila_build.py fotka.jpg tanecnice.obj prisera.obj výstup
Vyrobí radnice-1893 (fotka na 3 m širokém panelu) a sochy tanecnice (2,6 m) a prisera (2 m) jako GLB i USDZ."""
import sys,os,numpy as np,trimesh
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ar_build import build_obraz,export,TextureVisuals,PBRMaterial
def socha(src,vyska=2.5,ploch=45000,barva=(.87,.90,.23),otoc=None):
    m=trimesh.load(src,force='mesh'); m=trimesh.Trimesh(m.vertices,m.faces); m.merge_vertices(merge_tex=True,merge_norm=True) # bez švů textury
    if len(m.faces)>ploch: m=m.simplify_quadric_decimation(face_count=ploch)
    if otoc is not None: m.apply_transform(otoc)
    m.apply_scale(vyska/m.extents[1]); lo,hi=m.bounds; m.apply_translation([-(lo[0]+hi[0])/2,-lo[1],-(lo[2]+hi[2])/2])
    m.visual=TextureVisuals(material=PBRMaterial(baseColorFactor=[*barva,1],roughnessFactor=.85,metallicFactor=0)); m.metadata['mat']=dict(color=barva); _=m.vertex_normals; return m
if __name__=='__main__':
    foto,tan,pri,out=sys.argv[1:5]; os.makedirs(out,exist_ok=True)
    print('radnice',export(build_obraz({'obrazek':os.path.abspath(foto),'sirka_cm':300,'stred_m':1.7,'napis':'LIBEREC 1893','deska':['stará a nová radnice','Franz Neumann']},'/'),out,'radnice-1893'))
    # skeny Smithsonian Open Access (složka 3d/88de08dd… a 3d/0dc68216…), osa Y nahoru
    print('tanecnice',export({'socha':socha(tan,2.6,barva=(.95,.94,.90))},out,'tanecnice'))
    print('prisera',export({'socha':socha(pri,2.0,barva=(.85,.90,.18))},out,'prisera'))
    for f in os.listdir(out):
        if f.endswith('.gltf.json'): os.remove(f'{out}/{f}')
