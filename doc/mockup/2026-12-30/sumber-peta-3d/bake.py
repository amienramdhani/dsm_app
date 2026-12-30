import json,numpy as np,base64
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
Image.MAX_IMAGE_PIXELS=None
LO,HI,BO,TO=94.5,141.1,-11.2,6.4;W=3100;H=int(W*(TO-BO)/(HI-LO))
im=Image.open('/tmp/geo/t_elev_bump_4k.jpg').convert('F');sw,sh=im.size;print(sw,sh)
fx=lambda l:(l+180)/360*sw;fy=lambda b:(90-b)/180*sh
e=np.asarray(im.transform((W,H),Image.EXTENT,(fx(LO),fy(TO),fx(HI),fy(BO)),Image.BICUBIC)).clip(0)
e=nd.gaussian_filter(e,3);print('maks',e.max(),np.percentile(e,99))
g=json.load(open('peta2.json'))
m=Image.new('L',(W,H));d=ImageDraw.Draw(m)
for f in g['features']:
    G=f['geometry'];P=[G['coordinates']] if G['type']=='Polygon' else G['coordinates']
    for p in P:d.polygon([((x-LO)/(HI-LO)*W,(TO-y)/(TO-BO)*H) for x,y in p[0]],fill=255)
M=np.asarray(m)>0;dist=nd.distance_transform_edt(M)
r=np.random.default_rng(7);nz=np.zeros((H,W))
for s,a in((60,.9),(28,.8),(13,.6),(6,.4),(3,.22)):
    q=nd.gaussian_filter(r.standard_normal((H//2,W//2)),s/2);q/=q.std();q=nd.zoom(q,(H/q.shape[0],W/q.shape[1]),order=1)[:H,:W];nz+=a*(1-np.abs(q))   # punggungan
nz-=nz.mean()
b=(e/95).clip(0,1)**.8
h0=(b+nz*(.006+.12*b)).clip(0);h=h0*(1-np.exp(-dist/12))
gy,gx=np.gradient(nd.gaussian_filter(h0,1.4)*62);n=np.sqrt(gx**2+gy**2+1);sh_=((-gx*-.62)+(-gy*-.55)+1*.56)/n
sh_=np.where(True,(gx*.62+gy*.55+.56)/n,0)/.56
sh_=sh_.clip(.55,1.5)
st=[(0,(142,180,92)),(.12,(122,166,76)),(.3,(98,146,60)),(.55,(88,126,54)),(.8,(120,112,62)),(1.1,(150,132,88))]
v=h0+nz*.03;c=np.stack([np.interp(v,[s[0] for s in st],[s[1][k] for s in st]) for k in range(3)],-1)
c=(c*sh_[...,None]**.85).clip(0,255)
# luar pulau diisi warna pantai supaya tepi tidak bergaris
q=nd.binary_dilation(M,iterations=6);c[~q]=(110,150,68)
Image.fromarray(c.astype('uint8')).save('tanah.jpg',quality=80,optimize=True,progressive=True)
gw,gh=384,int(384*H/W);z=np.asarray(Image.fromarray((nd.gaussian_filter(h,2.5).clip(0,1.2)/1.2*255).astype('uint8')).resize((gw,gh),Image.BILINEAR))
json.dump({'w':gw,'h':gh,'b':base64.b64encode(z.tobytes()).decode(),'box':[LO,HI,BO,TO],'tw':W,'th':H},open('tinggi.json','w'))
import os;print(W,H,os.path.getsize('tanah.jpg'),os.path.getsize('tinggi.json'))
