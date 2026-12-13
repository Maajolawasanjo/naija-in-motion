import json, math
from shapely.geometry import shape, Point, MultiPoint
from shapely.ops import voronoi_diagram, unary_union
from shapely.strtree import STRtree
ne=json.load(open('ne.json'))
st={f['properties']['name']:shape(f['geometry']).simplify(0.006,preserve_topology=True) for f in ne['features'] if f['properties'].get('admin')=='Nigeria'}
norm=lambda s:s.lower().replace(' ','')
stn={norm(k):k for k in st}
full=json.load(open('repo/nigeria-geojson-data-main/data/full.json'))
lon0,lat0=2.6,14.0;k=math.cos(math.radians(9.1));S=80
P=lambda x,y:((x-lon0)*k*S+30,(lat0-y)*S+25)
out={};tot=0;miss=[]
for rec in full:
    key=stn.get(norm(rec['state']))
    if not key: miss.append(rec['state']);continue
    g=st[key];gb=g.buffer(0.03);pts={};
    for l in rec['lgas']:
        for w in l['wards']:
            try:p=(round(float(w['longitude']),4),round(float(w['latitude']),4))
            except: continue
            if Point(p).within(gb) and p not in pts: pts[p]=l['name']
    if len(pts)<2: miss.append(key+'(few pts)');continue
    keys=list(pts);mp=MultiPoint([Point(p) for p in keys])
    cells=list(voronoi_diagram(mp,envelope=g.buffer(1)).geoms)
    pg=[Point(p) for p in keys];tree=STRtree(pg)
    groups={}
    for c in cells:
        cc=c.intersection(g)
        if cc.is_empty: continue
        idx=[i for i in tree.query(c) if c.contains(pg[i])]
        if not idx: continue
        groups.setdefault(pts[keys[idx[0]]],[]).append(cc)
    lst=[]
    for name,gs in groups.items():
        u=unary_union(gs).simplify(0.01,preserve_topology=True)
        if u.is_empty: continue
        polys=[u] if u.geom_type=='Polygon' else [q for q in getattr(u,'geoms',[]) if q.geom_type=='Polygon']
        d=''
        for p in polys:
            if p.area<0.00005: continue
            d+='M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in (P(*c) for c in p.exterior.coords))+'Z'
        if not d: continue
        cy=u.centroid.y
        area=round(u.area*111.32*111.32*math.cos(math.radians(cy)))
        lst.append({'n':name,'d':d,'a':area})
    out[key]=sorted(lst,key=lambda x:x['n']);tot+=len(lst)
    want=len(rec['lgas'])
    if len(lst)!=want:print(key,'lgas',len(lst),'of',want)
print('total',tot,'missing',miss)
json.dump(out,open('lgas_out.json','w'),separators=(',',':'))
import os;print(os.path.getsize('lgas_out.json'))
