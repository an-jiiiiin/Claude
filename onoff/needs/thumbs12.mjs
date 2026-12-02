import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const J=JSON.parse(fs.readFileSync('assets/myungjo_words.json','utf8'));
const NM='../../../node_modules/@fontsource';
const links=['noto-sans-kr/500','nanum-myeongjo/800'].map(h=>`<link rel=stylesheet href="${NM}/${h}.css">`).join('');
const css=`*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Noto Sans KR'}
.abs{position:absolute}.ctr{position:absolute;left:0;right:0;text-align:center;white-space:nowrap}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Noto Sans KR'}`;
const bg=(a,b,sx,sy,sw)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div><div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff5 0,#0000 22%)"></div>
<svg class="abs" style="left:${sx}px;top:${sy}px;filter:blur(7px);opacity:.7" width="${sw}" height="${sw*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>
<div class="abs" style="inset:0;background:linear-gradient(#0000 55%,#0004)"></div><div class="hint">▼ 영상 첫 프레임 자리 ▼</div>`;
const STAR='50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38';let pid=0;
const polka=(x,y,s,fill,dot,rot=0)=>{const i='p'+(pid++);return `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 5px 7px #0004)" width="${s}" height="${s}" viewBox="0 0 100 100"><defs><pattern id="${i}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${fill}"/><circle cx="7" cy="7" r="3" fill="${dot}"/></pattern></defs><polygon points="${STAR}" fill="url(#${i})" stroke="${fill}" stroke-width="5" stroke-linejoin="round"/></svg>`};
const ostar=(x,y,s,c='#fff',rot=0,w=6)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 4px 6px #0004)" width="${s}" height="${s}" viewBox="0 0 100 100"><polygon points="${STAR}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/></svg>`;
const sp=(x,y,s,c='#fff',r=0)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 4px 6px #0004)" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2Z" fill="${c}"/></svg>`;
const pill=(t,bgc,fg,ex='')=>`<span style="display:inline-block;background:${bgc};color:${fg};font:500 44px 'Noto Sans KR';padding:7px 26px;border-radius:40px;${ex}">${t}</span>`;
// ---- 벡터 명조 글씨: 단어 → 겹겹 레이어(그림자/외곽선/보강/채움) ----
const GAP=26,LH=70;
const word=(k,s,o)=>{const w=J[k];const E=o.emb??4,O=o.out??9;const d=w.d;
 let g='';
 if(o.hard){const [dx,dy,c]=o.hard;g+=`<path transform="translate(${dx/s} ${dy/s})" d="${d}" fill="${c}" stroke="${c}" stroke-width="${(E+2*O)/s}" stroke-linejoin="round"/>`}
 if(O>0)g+=`<path d="${d}" fill="${o.outc||'#2b2623'}" stroke="${o.outc||'#2b2623'}" stroke-width="${(E+2*O)/s}" stroke-linejoin="round"/>`;
 g+=`<path d="${d}" fill="${o.fill||'#fff'}" stroke="${o.fill||'#fff'}" stroke-width="${E/s}" stroke-linejoin="round"/>`;
 return {g,w:w.w};};
// 가운데 정렬 한 줄(단어들): top=y, s=배율
const line=(ks,top,s,o={})=>{const ws=ks.map(k=>word(k,s,o));const gap=GAP*s;const total=ws.reduce((a,b)=>a+b.w*s,0)+gap*(ks.length-1);let x=(1080-total)/2;
 const padY=40;let inner='';ws.forEach(a=>{inner+=`<g transform="translate(${x} ${padY}) scale(${s})">${a.g}</g>`;x+=a.w*s+gap});
 return `<svg class="abs" style="left:0;top:${top-padY}px;overflow:visible;${o.filter?`filter:${o.filter}`:'filter:drop-shadow(0 6px 12px #0007)'}" width="1080" height="${LH*s+2*padY}">${inner}</svg>`;};
const inlineWord=(k,h,o)=>{const s=h/LH;const a=word(k,s,o);return `<svg style="overflow:visible;vertical-align:middle" width="${J[k].w*s}" height="${h}" viewBox="0 0 ${J[k].w*s} ${h}"><g transform="scale(${s})">${a.g}</g></svg>`};
const L1=['지압까지','개쩌는'],L2=['선유도역','두피스파'];
const D=[
 {id:'D1_원본재현굵게',bgc:['#9a8f86','#4f4741'],sil:[470,260,450],html:`
  ${line(L1,716,1.7,{emb:4,out:8})}${line(L2,716+130,1.7,{emb:4,out:8})}
  ${polka(60,555,170,'#b6dcae','#fff',-12)}${ostar(680,1010,200,'#fff',-6,6)}`},
 {id:'D2_3줄위계',bgc:['#d9bcae','#8f6f63'],sil:[470,260,450],html:`
  <div class="ctr" style="top:450px">${pill('02년생 직장인 7개월차','#fff','#8a4a5f','box-shadow:0 5px 0 #0002')}</div>
  ${line(['지압까지'],560,2.3,{emb:6,out:12,outc:'#4a2f2a'})}
  ${line(['개쩌는'],730,3.3,{emb:8,out:14,outc:'#4a2f2a',fill:'#ffe45c',hard:[0,10,'#4a2f2a']})}
  ${line(L2,990,1.5,{emb:4,out:9,outc:'#4a2f2a'})}
  ${polka(70,550,170,'#ffb6cf','#fff',-10)}${ostar(790,1110,160,'#ffe45c',10,6)}${sp(900,560,90)}`},
 {id:'D3_컬러그림자',bgc:['#cfc0d6','#8c7a99'],sil:[470,260,450],html:`
  <div class="ctr" style="top:560px">${pill('7개월차 직장인','#fff','#6a3d78','box-shadow:0 5px 0 #0002')}</div>
  ${line(L1,690,1.7,{emb:4,out:8,outc:'#5c2d52',hard:[8,10,'#ff8fb8'],filter:'none'})}${line(L2,820,1.7,{emb:4,out:8,outc:'#5c2d52',hard:[8,10,'#ff8fb8'],filter:'none'})}
  ${polka(40,535,170,'#ffb6cf','#fff',-12)}${ostar(700,1020,180,'#fff',8,6)}${sp(930,570,90)}`},
 {id:'D4_노랑하이라이트',bgc:['#b9c8d8','#5f7690'],sil:[470,260,450],html:`
  <div class="abs" style="left:70px;right:70px;top:690px;height:140px;background:#ffe45c;border-radius:16px;box-shadow:0 8px 0 #0003;transform:scaleX(.9)"></div>
  <div class="abs" style="left:50px;right:50px;top:845px;height:140px;background:#ffe45c;border-radius:16px;box-shadow:0 8px 0 #0003"></div>
  ${line(L1,706,1.6,{emb:3.5,out:0,fill:'#1f1f1f',filter:'none'})}${line(L2,861,1.6,{emb:3.5,out:0,fill:'#1f1f1f',filter:'none'})}
  ${polka(30,515,170,'#b6dcae','#fff',-12)}${ostar(720,1010,170,'#fff',10,6)}`},
 {id:'D5_다이컷스티커',bgc:['#a9bfb0','#566e60'],sil:[470,260,450],html:`
  ${line(L1,700,1.65,{emb:4,out:9,outc:'#fff',fill:'#2b1a14',filter:'drop-shadow(0 8px 10px #0005)'})}${line(L2,840,1.65,{emb:4,out:9,outc:'#fff',fill:'#2b1a14',filter:'drop-shadow(0 8px 10px #0005)'})}
  ${polka(40,540,170,'#fff48a','#f2b800',-12)}${ostar(700,1010,190,'#fff',10,6)}${sp(930,610,90)}`},
 {id:'D6_핀스티커',bgc:['#d6c3b0','#8e7660'],sil:[470,260,450],html:`
  <div class="ctr" style="top:470px">${pill('02년생 직장인 7개월차','#fff','#3a2b22','box-shadow:0 5px 0 #0002')}</div>
  ${line(L1,590,1.5,{emb:4,out:9,outc:'#3a2b22'})}
  ${line(['두피스파'],720,3.45,{emb:7,out:14,outc:'#3a2b22',fill:'#fff1a8',hard:[0,10,'#3a2b22']})}
  <div class="ctr" style="top:1040px"><span style="display:inline-flex;align-items:center;gap:12px;background:#fff;padding:12px 38px;border-radius:50px;box-shadow:0 7px 0 #0003"><span style="font-family:'Noto Color Emoji';font-size:60px">📍</span>${inlineWord('선유도역',74,{emb:3,out:0,fill:'#3a2b22'})}</span></div>
  ${polka(50,470,150,'#b6dcae','#fff',-12)}${ostar(760,1170,150,'#fff',10,6)}`},
];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of D){fs.writeFileSync(`thumbs/v12/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${bg(...v.bgc,...v.sil)}${v.html}`);
 await p.goto('file://'+path.resolve(`thumbs/v12/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.screenshot({path:`thumbs/v12/${v.id}.png`});}
const imgs=D.map(v=>v.id+'.png');
fs.writeFileSync('thumbs/v12/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;font-family:sans-serif;width:1500px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${D.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id}</figcaption></figure>`).join('')}`);
const grid=imgs.map(i=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${i}" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v12/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 (3:4 중앙 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
const ui=`<div class="abs" style="left:0;right:0;top:0;height:13%;background:linear-gradient(#0008,#0000)"></div><div class="abs" style="left:5%;top:3.2%;color:#fff;font:700 15px sans-serif">릴스</div><div class="abs" style="right:5%;top:3.2%;color:#fff;font:700 15px sans-serif">◎</div>
<div class="abs" style="right:3%;top:52%;display:flex;flex-direction:column;gap:14px;align-items:center"><div style="width:28px;height:28px;border-radius:50%;background:#fff6"></div><div style="width:28px;height:28px;border-radius:50%;background:#fff6"></div><div style="width:28px;height:28px;border-radius:50%;background:#fff6"></div><div style="width:28px;height:28px;border-radius:6px;background:#fff6"></div></div>
<div class="abs" style="left:0;right:0;bottom:0;height:24%;background:linear-gradient(#0000,#000a)"></div><div class="abs" style="left:5%;bottom:13%;color:#fff;font:700 13px sans-serif">● nij-j · 팔로우</div><div class="abs" style="left:5%;bottom:8%;color:#fff;font:12px sans-serif">선유도역 두피스파 후기 ...더보기</div>`;
fs.writeFileSync('thumbs/v12/_reels.html',`<meta charset=utf-8><style>.abs{position:absolute}</style><body style="margin:0;background:#111;width:1180px;padding:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px;font-family:sans-serif">${imgs.map(i=>`<div style="position:relative;aspect-ratio:9/16;overflow:hidden;border-radius:14px"><img src="${i}" style="width:100%;height:100%;display:block">${ui}</div>`).join('')}`);
for(const [n,w,h] of [['_sheet',1560,1500],['_grid',540,700],['_reels',1220,1000]]){await p.setViewportSize({width:w,height:h});await p.goto('file://'+path.resolve(`thumbs/v12/${n}.html`));await p.waitForTimeout(500);await p.screenshot({path:`thumbs/v12/${n}.png`,fullPage:true});}
await b.close();
