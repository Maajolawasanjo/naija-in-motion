import json, math
from shapely.geometry import shape, mapping
d=json.load(open('ne.json'))
fs=[f for f in d['features'] if f['properties'].get('admin')=='Nigeria']
print(len(fs))
lon0,lat0=2.6,14.0
k=math.cos(math.radians(9.1)); S=80
def P(x,y): return ((x-lon0)*k*S+30, (lat0-y)*S+25)
out=[]
for f in fs:
    g=shape(f['geometry']).simplify(0.012,preserve_topology=True)
    polys=[g] if g.geom_type=='Polygon' else list(g.geoms)
    dstr=''
    for p in polys:
        if p.area<0.0004: continue
        for ring in [p.exterior]+list(p.interiors):
            pts=[P(*c) for c in ring.coords]
            dstr+='M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+'Z'
    c=g.centroid; cx,cy=P(c.x,c.y)
    nm=f['properties']['name']
    out.append({'n':nm,'d':dstr,'c':[round(cx,1),round(cy,1)]})
out.sort(key=lambda s:s['n'])
print([o['n'] for o in out])
json.dump(out,open('states.json','w'),separators=(',',':'))
import os;print(os.path.getsize('states.json'))
