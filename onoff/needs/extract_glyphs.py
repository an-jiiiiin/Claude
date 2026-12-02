# 보내준 편집기 화면의 흰 글씨(명조체)를 벡터 경로로 추출한다.
import json, numpy as np
from PIL import Image, ImageFilter
import potrace
SRC='/root/.claude/uploads/868bd064-5cd2-5e8b-9efb-ed8527e143cf/ec17392c-image.jpg'
im=Image.open(SRC).convert('RGB'); a=np.asarray(im).astype(float)
alpha=np.clip((a.min(axis=2)-170)/(235-170),0,1)
X0,Y0,X1,Y1=25,415,585,595
crop=alpha[Y0:Y1,X0:X1]

# --- '두' 보정: 핸들 점이 가린 글자를 첫 화면(핸들 없음)에서 가져와 교체 ---
SRC2='/root/.claude/uploads/868bd064-5cd2-5e8b-9efb-ed8527e143cf/5649faf7-image.png'
a2=np.asarray(Image.open(SRC2).convert('RGB')).astype(float)
al2=np.clip((a2.min(axis=2)-205)/(245-205),0,1)
wx0,wx1,wy0,wy1=605,705,1335,1435   # A 화면에서 '두' 주변
sub=al2[wy0:wy1,wx0:wx1]
ys,xs=np.where(sub>0.5)
ax0,ax1,ay0,ay1=xs.min(),xs.max(),ys.min(),ys.max()
glyphA=sub[ay0:ay1+1,ax0:ax1+1]
# B 화면에서 '두' 범위(ㅜ와 ㄷ 오른쪽 부분은 온전)
bx0=292-3; bx1=bx0+70
win=crop[88:160,bx0:bx1]
ys2,xs2=np.where(win>0.5)
# ㅜ 가로획 왼쪽 끝(아래쪽 절반) 과 오른쪽 끝, 아래 끝
low=ys2>=40
bl=xs2[low].min(); br=xs2.max(); bb=ys2.max()
# ㄷ 윗획 위쪽: 핸들 점 오른쪽 열에서 최상단
right=xs2>=(br-18)
bt=ys2[right].min()
print('A glyph',glyphA.shape,'B box',bl,br,bt,bb)
tw,th=br-bl+1,bb-bt+1
g=Image.fromarray((glyphA*255).astype('uint8')).resize((tw,th),Image.LANCZOS)
g=np.asarray(g).astype(float)/255
# 핸들이 있던 영역 포함해서 B 해당 구역 지우고 A 글자로 교체
y0=88+bt-6; y1=88+bb+6; x0=bx0+bl-6; x1=bx0+br+6
crop[y0:y1,x0:x1]=0
crop[88+bt:88+bb+1,bx0+bl:bx0+br+1]=np.maximum(crop[88+bt:88+bb+1,bx0+bl:bx0+br+1],g)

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
        pl=potrace.Bitmap(bm).trace(turdsize=5120,turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY,alphamax=1.0,opticurve=True,opttolerance=0.6)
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
