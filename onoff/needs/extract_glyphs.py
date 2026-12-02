# 보내준 편집기 화면의 흰 글씨(명조체)를 벡터 경로로 추출한다.
import json, numpy as np
from PIL import Image, ImageFilter
import potrace
SRC='/root/.claude/uploads/868bd064-5cd2-5e8b-9efb-ed8527e143cf/ec17392c-image.jpg'
im=Image.open(SRC).convert('RGB'); a=np.asarray(im).astype(float)
alpha=np.clip((a.min(axis=2)-170)/(235-170),0,1)
X0,Y0,X1,Y1=25,415,585,595
crop=alpha[Y0:Y1,X0:X1]
occ_r=(crop>0.5).sum(axis=1)
rows=[i for i,v in enumerate(occ_r) if v>0]
# 두 줄 분리: 행 공백 중 가장 긴 구간
gaps=[];prev=rows[0];start=rows[0]
segs=[];
for r in rows[1:]:
    if r-prev>3: segs.append((start,prev));start=r
    prev=r
segs.append((start,prev))
print('line segs',segs)
lines=[s for s in segs if s[1]-s[0]>20]
print(lines)
def words_in_line(y0,y1,mingap=20):
    band=crop[y0:y1+1]
    cols=(band>0.5).sum(axis=0)
    xs=[i for i,v in enumerate(cols) if v>0]
    out=[];s=xs[0];p=xs[0]
    for x in xs[1:]:
        if x-p>mingap: out.append((s,p));s=x
        p=x
    out.append((s,p));return out
out={}
names=[['지압까지','개쩌는'],['선유도역','두피스파']]
SC=8
for li,(y0,y1) in enumerate(lines[:2]):
    ws=words_in_line(y0,y1)
    print('line',li,ws)
    for wi,(xa,xb) in enumerate(ws):
        pad=3
        xa2,xb2=max(0,xa-pad),min(crop.shape[1]-1,xb+pad)
        ya,yb=y0-pad,y1+pad
        sub=crop[ya:yb+1,xa2:xb2+1]
        big=Image.fromarray((sub*255).astype('uint8')).resize((sub.shape[1]*SC,sub.shape[0]*SC),Image.BICUBIC).filter(ImageFilter.GaussianBlur(SC*0.6))
        bm=~(np.asarray(big)>127)
        pl=potrace.Bitmap(bm).trace(turdsize=20,turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY,alphamax=1.0,opticurve=True,opttolerance=0.6)
        d=''
        for curve in pl:
            sp=curve.start_point
            d+=f'M{sp.x/SC:.2f} {sp.y/SC:.2f}'
            for seg in curve.segments:
                if seg.is_corner:
                    d+=f'L{seg.c.x/SC:.2f} {seg.c.y/SC:.2f}L{seg.end_point.x/SC:.2f} {seg.end_point.y/SC:.2f}'
                else:
                    d+=f'C{seg.c1.x/SC:.2f} {seg.c1.y/SC:.2f} {seg.c2.x/SC:.2f} {seg.c2.y/SC:.2f} {seg.end_point.x/SC:.2f} {seg.end_point.y/SC:.2f}'
            d+='Z'
        name=names[li][wi] if wi<len(names[li]) else f'l{li}w{wi}'
        out[name]={'d':d,'w':sub.shape[1],'h':sub.shape[0],'x':X0+xa2,'y':Y0+ya}
        print(name,sub.shape[1],sub.shape[0],'pos',X0+xa2,Y0+ya)
json.dump(out,open('assets/myungjo_words.json','w'),ensure_ascii=False)
