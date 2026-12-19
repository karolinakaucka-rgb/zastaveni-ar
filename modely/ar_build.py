"""Zastavení AR – generátor 3D modelů pro iPhone (USDZ) a Android (GLB).
Použití: python3 ar_build.py sbirka.json výstupní_složka
Typy děl: socha (prázdný podstavec + průsvitný obrys), misto (průsvitné okno s obrazem
historického místa), obraz (plátno v rámu ve skutečné velikosti). Pole 'zvuk' je
připravené pro pozdější hudbu (zatím se nepoužívá)."""
import sys, os, json, numpy as np, trimesh
from PIL import Image, ImageDraw, ImageFont
from trimesh.visual.material import PBRMaterial
from trimesh.visual import TextureVisuals
from pxr import Usd, UsdGeom, UsdShade, Sdf, Gf, UsdUtils
INK=(58,40,62)
def font(s,b=False): return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif%s.ttf'%('-Bold' if b else ''),s)
def box(sx,sy,sz,x=0,y=0,z=0):
    m=trimesh.creation.box(extents=[sx,sy,sz]); m.apply_translation([x,y+sy/2,z]); return m
def solid(meshes,c,**kw):
    m=trimesh.util.concatenate(meshes); m.unmerge_vertices()
    m.visual=TextureVisuals(material=PBRMaterial(baseColorFactor=[*c,1],roughnessFactor=kw.get('r',.9),metallicFactor=0)); m.metadata['mat']=dict(color=c); return m
def quad(w,h,img,x=0,y=0,z=0,alpha=False,both=False):
    q=trimesh.Trimesh(vertices=[[-w/2,0,0],[w/2,0,0],[w/2,h,0],[-w/2,h,0]],faces=[[0,1,2],[0,2,3]],process=False)
    q.apply_translation([x,y,z])
    q.visual=TextureVisuals(uv=[[0,0],[1,0],[1,1],[0,1]],material=PBRMaterial(baseColorTexture=img,roughnessFactor=.9,metallicFactor=0,alphaMode='BLEND' if alpha else 'OPAQUE',doubleSided=both))
    q.metadata['mat']=dict(tex=img,alpha=alpha); q.metadata['both']=both; return q
def plaque(lines,w=1024,h=640,bg=(184,180,172,255)):
    img=Image.new('RGBA',(w,h),bg); d=ImageDraw.Draw(img); y=60
    for t,s,b in lines:
        f=font(s,b); tw=d.textlength(t,font=f); d.text(((w-tw)/2,y),t,font=f,fill=INK); y+=int(s*1.45)
    return img
def ghost_bust(top):
    prof=[[0,0],[.13,0],[.13,.03],[.09,.05],[.08,.09],[.20,.10],[.27,.15],[.30,.24],[.29,.30],[.22,.35],[.12,.38],[.08,.40],[0,.40]]
    t=trimesh.creation.revolve(np.array(prof),sections=48); t.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0])); t.apply_scale([1,1,.62]); t.apply_translation([0,top,0])
    n=trimesh.creation.cylinder(radius=.07,height=.14,sections=32); n.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[1,0,0])); n.apply_translation([0,top+.44,0])
    h=trimesh.creation.icosphere(subdivisions=4,radius=1); h.apply_scale([.105,.135,.12]); h.apply_translation([0,top+.6,.01])
    q=trimesh.creation.icosphere(subdivisions=3,radius=1); q.apply_scale([.05,.06,.05]); q.apply_translation([0,top+.53,-.11])
    g=trimesh.util.concatenate([t,n,h,q])
    g.visual=TextureVisuals(material=PBRMaterial(baseColorFactor=[.93,.86,.95,.38],emissiveFactor=[.18,.10,.20],roughnessFactor=.6,metallicFactor=0,alphaMode='BLEND',doubleSided=True))
    g.metadata['mat']=dict(color=(.93,.86,.95),opacity=.38,emissive=(.18,.10,.20)); g.metadata['both']=True; return g
def build_socha(it,base):
    P=solid([box(.95,.18,.95),box(.82,.10,.82,y=.18),box(.62,1.05,.62,y=.28),box(.78,.08,.78,y=1.33),box(.70,.06,.70,y=1.41)],(.59,.57,.55))
    pl=plaque([(it['napis'],110,True)]+[(t,48,False) for t in it['deska']]+[(it['osud'],56,True),('Zastavení · zmizelé sochy',40,False)])
    return {'podstavec':P,'busta':ghost_bust(1.47),'deska':quad(.5,.3125,pl,y=.55,z=.311)}
def build_pomnik(it,base):
    H=it.get('vyska_m',6.0)
    P=solid([box(2.2,.25,2.2),box(1.8,.25,1.8,y=.25)],(.59,.57,.55))
    # průsvitný obrys vysokého pomníku: hranol zužující se vzhůru
    o=trimesh.creation.cylinder(radius=1,height=1,sections=4); o.apply_transform(trimesh.transformations.rotation_matrix(np.pi/4,[0,0,1]))
    o=trimesh.creation.cone(radius=.9,height=H-.5,sections=4); o.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0])); o.apply_transform(trimesh.transformations.rotation_matrix(np.pi/4,[0,1,0])); o.apply_translation([0,.5,0])
    o.visual=TextureVisuals(material=PBRMaterial(baseColorFactor=[.93,.86,.95,.30],emissiveFactor=[.18,.10,.20],roughnessFactor=.6,metallicFactor=0,alphaMode='BLEND',doubleSided=True))
    o.metadata['mat']=dict(color=(.93,.86,.95),opacity=.30,emissive=(.18,.10,.20)); o.metadata['both']=True
    pl=plaque([(it['napis'],96,True)]+[(t,46,False) for t in it['deska']]+[(it['osud'],52,True),('Zastavení · zmizelé sochy',38,False)])
    return {'zaklad':P,'obrys':o,'deska':quad(.72,.45,pl,y=.03,z=1.101)}
def build_misto(it,base):
    img=Image.open(os.path.join(base,it['obrazek'])).convert('RGBA'); w=it.get('sirka_m',2.4); h=w*img.height/img.width; y0=it.get('vyska_spodku_m',.9)
    posts=solid([box(.06,y0+h+.05,.06,x=-w/2-.05),box(.06,y0+h+.05,.06,x=w/2+.05)],(.35,.30,.36))
    pl=plaque([(it['napis'],96,True)]+[(t,46,False) for t in it['deska']]+[(it['osud'],52,True),('Zastavení · zmizelá místa',38,False)])
    return {'sloupky':posts,'okno':quad(w,h,img,y=y0,alpha=True,both=True),'deska':quad(.6,.375,pl,y=y0-.45,z=.01)}
def build_obraz(it,base):
    img=Image.open(os.path.join(base,it['obrazek'])).convert('RGBA'); w=it['sirka_cm']/100; h=it.get('vyska_cm',w*100*img.height/img.width)/100; y0=it.get('stred_m',1.5)-h/2; f=.04
    frame=solid([box(w+2*f,f,.04,y=y0-f),box(w+2*f,f,.04,y=y0+h),box(f,h,.04,x=-w/2-f/2,y=y0),box(f,h,.04,x=w/2+f/2,y=y0),box(w,h,.02,y=y0,z=-.015)],(.15,.12,.16))
    pl=plaque([(it['napis'],96,True)]+[(t,46,False) for t in it['deska']],h=420,bg=(246,245,241,255))
    return {'ram':frame,'platno':quad(w,h,img,y=y0,z=.0051),'stitek':quad(.3,.123,pl,x=w/2+f+.22,y=y0)}
def export(parts,out,name):
    sc=trimesh.Scene()
    for k,m in parts.items(): sc.add_geometry(m,node_name=k,geom_name=k)
    sc.export(f'{out}/{name}.glb')
    open(f'{out}/{name}.gltf.json','wb').write(trimesh.exchange.gltf.export_gltf(sc,embed_buffers=True)['model.gltf'])
    st=Usd.Stage.CreateNew(f'{out}/{name}.usdc'); UsdGeom.SetStageUpAxis(st,UsdGeom.Tokens.y); UsdGeom.SetStageMetersPerUnit(st,1)
    root=UsdGeom.Xform.Define(st,'/Dilo'); st.SetDefaultPrim(root.GetPrim()); texs=[]
    for k,m in parts.items():
        md=m.metadata['mat']; mat=UsdShade.Material.Define(st,f'/Dilo/M_{k}'); s=UsdShade.Shader.Define(st,f'/Dilo/M_{k}/PS'); s.CreateIdAttr('UsdPreviewSurface')
        s.CreateInput('roughness',Sdf.ValueTypeNames.Float).Set(.85); s.CreateInput('metallic',Sdf.ValueTypeNames.Float).Set(0.)
        if 'emissive' in md: s.CreateInput('emissiveColor',Sdf.ValueTypeNames.Color3f).Set(Gf.Vec3f(*md['emissive']))
        if 'opacity' in md: s.CreateInput('opacity',Sdf.ValueTypeNames.Float).Set(md['opacity'])
        if 'tex' in md:
            fn=f'{name}_{k}.png'; md['tex'].save(f'{out}/{fn}'); texs.append(fn)
            r=UsdShade.Shader.Define(st,f'/Dilo/M_{k}/st'); r.CreateIdAttr('UsdPrimvarReader_float2'); r.CreateInput('varname',Sdf.ValueTypeNames.Token).Set('st')
            t=UsdShade.Shader.Define(st,f'/Dilo/M_{k}/tex'); t.CreateIdAttr('UsdUVTexture'); t.CreateInput('file',Sdf.ValueTypeNames.Asset).Set(fn)
            t.CreateInput('st',Sdf.ValueTypeNames.Float2).ConnectToSource(r.ConnectableAPI(),'result')
            s.CreateInput('diffuseColor',Sdf.ValueTypeNames.Color3f).ConnectToSource(t.ConnectableAPI(),'rgb')
            if md.get('alpha'): s.CreateInput('opacity',Sdf.ValueTypeNames.Float).ConnectToSource(t.ConnectableAPI(),'a')
        else: s.CreateInput('diffuseColor',Sdf.ValueTypeNames.Color3f).Set(Gf.Vec3f(*md['color']))
        mat.CreateSurfaceOutput().ConnectToSource(s.ConnectableAPI(),'surface')
        g=UsdGeom.Mesh.Define(st,f'/Dilo/{k}')
        g.CreatePointsAttr([Gf.Vec3f(*map(float,v)) for v in m.vertices]); g.CreateFaceVertexCountsAttr([3]*len(m.faces)); g.CreateFaceVertexIndicesAttr([int(i) for i in m.faces.flatten()])
        g.CreateSubdivisionSchemeAttr('none'); g.CreateDoubleSidedAttr(bool(m.metadata.get('both')))
        g.CreateNormalsAttr([Gf.Vec3f(*map(float,n)) for n in m.vertex_normals]); g.SetNormalsInterpolation('vertex')
        if 'tex' in md: UsdGeom.PrimvarsAPI(g).CreatePrimvar('st',Sdf.ValueTypeNames.TexCoord2fArray,UsdGeom.Tokens.vertex).Set([Gf.Vec2f(0,0),Gf.Vec2f(1,0),Gf.Vec2f(1,1),Gf.Vec2f(0,1)])
        UsdShade.MaterialBindingAPI.Apply(g.GetPrim()).Bind(mat)
    st.GetRootLayer().Save(); cwd=os.getcwd(); os.chdir(out)
    ok=UsdUtils.CreateNewARKitUsdzPackage(f'{name}.usdc',f'{name}.usdz'); os.chdir(cwd)
    for f in texs+[f'{name}.usdc']: os.remove(f'{out}/{f}')
    return ok
if __name__=='__main__':
    src,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True); base=os.path.dirname(os.path.abspath(src))
    for it in json.load(open(src))['dila']:
        parts={'socha':build_socha,'pomnik':build_pomnik,'misto':build_misto,'obraz':build_obraz}[it['typ']](it,base)
        print(it['id'],export(parts,out,it['id']))
