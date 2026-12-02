import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../node_modules/@fontsource';
const links=['noto-sans-kr/500','nanum-myeongjo/700','nanum-myeongjo/800','noto-serif-kr/900'].map(h=>`<link rel=stylesheet href="${NM}/${h}.css">`).join('');
const css=`*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Noto Sans KR'}
.abs{position:absolute}.ctr{position:absolute;left:0;right:0;text-align:center;white-space:nowrap}.nw{white-space:nowrap}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Noto Sans KR'}`;
const bg=(a,b,sx,sy,sw)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div><div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff5 0,#0000 22%)"></div>
<svg class="abs" style="left:${sx}px;top:${sy}px;filter:blur(7px);opacity:.7" width="${sw}" height="${sw*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>
<div class="abs" style="inset:0;background:linear-gradient(#0000 55%,#0004)"></div><div class="hint">▼ 영상 첫 프레임 자리 ▼</div>`;
const STAR='50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38';let pid=0;
const polka=(x,y,s,fill,dot,rot=0)=>{const i='p'+(pid++);return `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 5px 7px #0004)" width="${s}" height="${s}" viewBox="0 0 100 100"><defs><pattern id="${i}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${fill}"/><circle cx="7" cy="7" r="3" fill="${dot}"/></pattern></defs><polygon points="${STAR}" fill="url(#${i})" stroke="${fill}" stroke-width="5" stroke-linejoin="round"/></svg>`};
const ostar=(x,y,s,c='#fff',rot=0,w=6)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 4px 6px #0004)" width="${s}" height="${s}" viewBox="0 0 100 100"><polygon points="${STAR}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/></svg>`;
const sp=(x,y,s,c='#fff',r=0)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 4px 6px #0004)" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2Z" fill="${c}"/></svg>`;
const M="'Nanum Myeongjo'";
// 굵은 명조 한 줄: 채움 + 두꺼운 외곽선 + 하드/소프트 그림자
const T=(t,fs,fill,stroke,sw,o={})=>`<div style="font:${o.wt||800} ${fs}px/${o.lh||1.12} ${o.fam||M};color:${fill};-webkit-text-stroke:${sw}px ${stroke};paint-order:stroke fill;letter-spacing:${o.ls??-2}px;text-shadow:${o.sh||'0 6px 18px #0007'};${o.x||''}">${t}</div>`;
const pill=(t,bgc,fg,ex='')=>`<span style="display:inline-block;background:${bgc};color:${fg};font:500 44px 'Noto Sans KR';padding:7px 26px;border-radius:40px;${ex}">${t}</span>`;
const L1='지압까지 개쩌는',L2='선유도역 두피스파';
// 안전영역: 텍스트 블록 중심 y≈930 (3:4 그리드 중심 960 / 릴스 UI 안전 300~1500 / 1:1 420~1500 모두 포함)
const D=[
 {id:'C1_두껍게재현',bgc:['#9a8f86','#4f4741'],sil:[470,260,450],html:`
  <div class="ctr" style="top:796px">${T(L1,114,'#fff','#2b2623',13)}${T(L2,114,'#fff','#2b2623',13)}</div>
  ${polka(80,615,180,'#b6dcae','#fff',-12)}${ostar(680,1090,200,'#fff',-6,6)}`},
 {id:'C2_3줄위계',bgc:['#d9bcae','#8f6f63'],sil:[470,260,450],html:`
  <div class="ctr" style="top:545px">${pill('02년생 직장인 7개월차','#fff','#8a4a5f','box-shadow:0 5px 0 #0002')}</div>
  <div class="ctr" style="top:660px">${T('지압까지',150,'#fff','#4a2f2a',14,{lh:1.05})}${T('개쩌는',215,'#ffe45c','#4a2f2a',16,{lh:1,sh:'0 8px 0 #4a2f2a'})}${T(L2,104,'#fff','#4a2f2a',12,{lh:1.2})}</div>
  ${polka(90,660,170,'#ffb6cf','#fff',-10)}${ostar(730,1150,170,'#ffe45c',10,6)}${sp(880,700,90)}`},
 {id:'C3_컬러그림자',bgc:['#cfc0d6','#8c7a99'],sil:[470,260,450],html:`
  <div class="ctr" style="top:640px">${pill('7개월차 직장인','#fff','#6a3d78','box-shadow:0 5px 0 #0002')}</div>
  <div class="ctr" style="top:790px">${T(L1,114,'#fff','#5c2d52',12,{sh:'8px 10px 0 #ff8fb8'})}${T(L2,114,'#fff','#5c2d52',12,{sh:'8px 10px 0 #ff8fb8'})}</div>
  ${polka(70,620,170,'#ffb6cf','#fff',-12)}${ostar(700,1110,180,'#fff',8,6)}${sp(930,690,90)}`},
 {id:'C4_노랑하이라이트',bgc:['#b9c8d8','#5f7690'],sil:[470,260,450],html:`
  <div class="ctr" style="top:800px;display:flex;flex-direction:column;align-items:center;gap:10px">
   <span style="background:#ffe45c;color:#222;font:800 106px/1.15 ${M};padding:2px 30px;border-radius:14px;letter-spacing:-2px;box-shadow:0 8px 0 #0003">${L1}</span>
   <span style="background:#ffe45c;color:#222;font:800 106px/1.15 ${M};padding:2px 30px;border-radius:14px;letter-spacing:-2px;box-shadow:0 8px 0 #0003">${L2}</span></div>
  ${polka(50,635,170,'#b6dcae','#fff',-12)}${ostar(730,1130,170,'#fff',10,6)}`},
 {id:'C5_다이컷스티커',bgc:['#a9bfb0','#566e60'],sil:[470,260,450],html:`
  <div class="ctr" style="top:796px;filter:drop-shadow(0 8px 10px #0005)">${T(L1,108,'#2b1a14','#fff',24,{ls:1,lh:1.3,sh:'none'})}${T(L2,108,'#2b1a14','#fff',24,{ls:1,lh:1.3,sh:'none'})}</div>
  ${polka(70,610,170,'#fff48a','#f2b800',-12)}${ostar(700,1100,190,'#fff',10,6)}${sp(930,720,90)}`},
 {id:'C6_핀스티커',bgc:['#d6c3b0','#8e7660'],sil:[470,260,450],html:`
  <div class="ctr" style="top:580px">${pill('02년생 직장인 7개월차','#fff','#3a2b22','box-shadow:0 5px 0 #0002')}</div>
  <div class="ctr" style="top:690px">${T('지압까지 개쩌는',108,'#fff','#3a2b22',13,{lh:1.1})}${T('두피스파',235,'#fff1a8','#3a2b22',16,{lh:1,sh:'0 9px 0 #3a2b22'})}</div>
  <div class="ctr" style="top:1130px"><span style="display:inline-block;background:#fff;color:#3a2b22;font:800 70px/1 ${M};padding:12px 34px 14px;border-radius:50px;box-shadow:0 7px 0 #0003"><span style="font-family:'Noto Color Emoji';font-size:62px">📍</span> 선유도역</span></div>
  ${polka(60,520,150,'#b6dcae','#fff',-12)}${ostar(690,1230,150,'#fff',10,6)}`},
];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of D){fs.writeFileSync(`thumbs/v11/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${bg(...v.bgc,...v.sil)}<div class="abs" style="inset:0;transform:translateY(-110px)">${v.html}</div>`);
 await p.goto('file://'+path.resolve(`thumbs/v11/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.screenshot({path:`thumbs/v11/${v.id}.png`});}
// 시트 3종: 원본 / 프로필 그리드(3:4) / 릴스 UI 목업
const imgs=D.map(v=>v.id+'.png');
const sheet=`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;font-family:sans-serif;width:1500px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${D.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id}</figcaption></figure>`).join('')}`;
fs.writeFileSync('thumbs/v11/_sheet.html',sheet);
const grid=imgs.map(i=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${i}" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v11/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 (3:4 중앙 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
const ui=`<div class="abs" style="left:0;right:0;top:0;height:13%;background:linear-gradient(#0008,#0000)"></div><div class="abs" style="left:5%;top:3.2%;color:#fff;font:700 15px sans-serif">릴스</div><div class="abs" style="right:5%;top:3.2%;color:#fff;font:700 15px sans-serif">◎</div>
<div class="abs" style="right:3%;top:52%;display:flex;flex-direction:column;gap:14px;align-items:center;color:#fff;font:11px sans-serif"><div style="width:28px;height:28px;border-radius:50%;background:#fff6"></div><div style="width:28px;height:28px;border-radius:50%;background:#fff6"></div><div style="width:28px;height:28px;border-radius:50%;background:#fff6"></div><div style="width:28px;height:28px;border-radius:6px;background:#fff6"></div></div>
<div class="abs" style="left:0;right:0;bottom:0;height:24%;background:linear-gradient(#0000,#000a)"></div><div class="abs" style="left:5%;bottom:13%;color:#fff;font:700 13px sans-serif">● nij-j · 팔로우</div><div class="abs" style="left:5%;bottom:8%;color:#fff;font:12px sans-serif">선유도역 두피스파 후기 ...더보기</div>`;
fs.writeFileSync('thumbs/v11/_reels.html',`<meta charset=utf-8><style>.abs{position:absolute}</style><body style="margin:0;background:#111;width:1180px;padding:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;font-family:sans-serif">${imgs.map(i=>`<div style="position:relative;aspect-ratio:9/16;overflow:hidden;border-radius:14px"><img src="${i}" style="width:100%;height:100%;display:block">${ui}</div>`).join('')}`);
// 안전영역 가이드(C1)
fs.writeFileSync('thumbs/v11/_guide.html',`<meta charset=utf-8><style>.abs{position:absolute}</style><body style="margin:0;width:540px;height:960px;position:relative"><img src="C1_두껍게재현.png" style="width:540px;display:block">
<div class="abs" style="left:0;right:0;top:0;height:120px;background:#ff00004d"></div><div class="abs" style="left:0;right:0;top:840px;height:120px;background:#ff00004d"></div>
<div class="abs" style="left:0;right:0;top:120px;border-top:2px dashed #0af"></div><div class="abs" style="left:0;right:0;top:840px;border-top:2px dashed #0af"></div>
<div class="abs" style="left:0;right:0;top:210px;border-top:2px dashed #fc0"></div><div class="abs" style="left:0;right:0;top:750px;border-top:2px dashed #fc0"></div>
<div class="abs" style="left:6px;top:124px;color:#0af;font:bold 14px sans-serif">프로필 그리드 3:4 영역 (파랑)</div><div class="abs" style="left:6px;top:214px;color:#fc0;font:bold 14px sans-serif">1:1 영역 (노랑)</div><div class="abs" style="left:6px;top:6px;color:#fff;font:bold 14px sans-serif">릴스 상단 UI</div><div class="abs" style="left:6px;top:944px;color:#fff;font:bold 14px sans-serif;transform:translateY(-100%)">릴스 하단 UI(캡션·버튼)</div>`);
const shots=[['_sheet',1560,1500],['_grid',540,700],['_reels',1220,1000],['_guide',540,960]];
for(const [n,w,h] of shots){await p.setViewportSize({width:w,height:h});await p.goto('file://'+path.resolve(`thumbs/v11/${n}.html`));await p.waitForTimeout(500);await p.screenshot({path:`thumbs/v11/${n}.png`,fullPage:true});}
await b.close();
