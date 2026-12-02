import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const J=JSON.parse(fs.readFileSync('assets/myungjo_words.json','utf8'));
const NM='../../../../node_modules';
const links=[`${NM}/@fontsource/nanum-myeongjo/800.css`,`${NM}/@fontsource/nanum-myeongjo/700.css`,`${NM}/pretendard/dist/web/static/Pretendard-Medium.css`,`${NM}/pretendard/dist/web/static/Pretendard-SemiBold.css`,`${NM}/pretendard/dist/web/static/Pretendard-Bold.css`,`${NM}/@fontsource/gamja-flower/400.css`].map(h=>`<link rel=stylesheet href="${h}">`).join('');
const MIN='#2b2623',INK='#2a2626',MINT='#cbffa5',LAV='#edb5ff',BUT='#fff1ca',PINK='#f7dff0',GREEN='#9ccfb4';
const css=`*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Pretendard','Noto Sans KR',sans-serif;color:${INK}}
.abs{position:absolute}.nw{white-space:nowrap}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.paper{background:#fff;background-image:linear-gradient(#e9e4ee 1px,transparent 1px),linear-gradient(90deg,#e9e4ee 1px,transparent 1px);background-size:16px 16px}
.spec{display:inline-block;border:2px solid ${INK};padding:8px 20px;font:500 30px/1.25 'Pretendard';letter-spacing:-1px;white-space:nowrap}
.ging{background-color:var(--c);background-image:repeating-linear-gradient(0deg,#ffffff88 0 7px,transparent 7px 14px),repeating-linear-gradient(90deg,#ffffff88 0 7px,transparent 7px 14px)}
.chip{display:inline-block;border:2px solid ${INK};padding:6px 20px;font:600 32px/1.2 'Pretendard';letter-spacing:-1px;white-space:nowrap}
.dark{background:#3a3535;background-image:radial-gradient(#ffffff14 1.2px,transparent 1.4px);background-size:10px 10px;color:#fff}
.hint{position:absolute;bottom:30px;left:0;right:0;text-align:center;color:#fffb;font:500 24px 'Pretendard'}`;
// ---- 벡터 명조 단어 ----
const word=(k,s,o)=>{const w=J[k],E=o.emb??3,O=o.out??0,d=w.d;let g='';
 if(o.hard){const[dx,dy,c]=o.hard;g+=`<path transform="translate(${dx/s} ${dy/s})" d="${d}" fill="${c}" stroke="${c}" stroke-width="${(E+2*O)/s}" stroke-linejoin="round"/>`}
 if(O>0)g+=`<path d="${d}" fill="${o.outc||MIN}" stroke="${o.outc||MIN}" stroke-width="${(E+2*O)/s}" stroke-linejoin="round"/>`;
 g+=`<path d="${d}" fill="${o.fill||'#fff'}" stroke="${o.fill||'#fff'}" stroke-width="${E/s}" stroke-linejoin="round"/>`;return {g,w:w.w}};
const GAP=26,LH=70;
// 줄 SVG(인라인 블록). align으로 박스 안에 배치
const vline=(ks,s,o={})=>{const ws=ks.map(k=>word(k,s,o));const gap=GAP*s;const W=ws.reduce((a,b)=>a+b.w*s,0)+gap*(ks.length-1);let x=0,inner='';ws.forEach(a=>{inner+=`<g transform="translate(${x} 0) scale(${s})">${a.g}</g>`;x+=a.w*s+gap});
 return `<svg width="${W}" height="${LH*s}" viewBox="0 0 ${W} ${LH*s}" style="display:block;overflow:visible;${o.shadow===false?'':`filter:${o.filter||'drop-shadow(0 4px 10px #0007)'}`}">${inner}</svg>`};
const vw=(ks,s,o)=>{const ws=ks.map(k=>J[k].w*s);return ws.reduce((a,b)=>a+b,0)+GAP*s*(ks.length-1)};
const absCenter=(html,top,w)=>`<div class="abs" style="left:${(1080-w)/2}px;top:${top}px">${html}</div>`;
const photo=(n,extra='')=>`background-image:url('../v14/src/${n}.jpg');${extra}`;
const STAR='50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38';
const star=(x,y,s,c,r=0)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 3px 5px #0003)" width="${s}" height="${s}" viewBox="0 0 100 100"><polygon points="${STAR}" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`;
const dotsBand=(top,h)=>{let d='';for(let r=0;r<Math.ceil(h/60);r++)for(let c=0;c<14;c++)d+=`<div class="abs" style="left:${(r%2?30:0)+c*80-20}px;top:${top+r*60+10}px;width:30px;height:30px;border-radius:50%;background:${GREEN}"></div>`;
 return `<div class="abs" style="left:0;right:0;top:${top}px;height:${h}px;background:${PINK}"></div>${d}<div class="abs" style="left:0;right:0;top:${top+h}px;border-top:3px solid #6a8f9a"></div><div class="abs" style="left:0;right:0;top:${top+h+7}px;border-top:1px solid #6a8f9a"></div>`};
const swatch=(cols)=>`<div class="paper" style="display:inline-flex;gap:22px;padding:18px 24px 12px;border:2px solid ${INK}">${cols.map(([c,t])=>`<div style="text-align:center"><div style="width:84px;height:84px;border-radius:50%;background:${c};border:2px solid ${INK}"></div><div style="font:500 20px 'Pretendard';margin-top:6px">${t}</div></div>`).join('')}</div>`;
const tip=(t,x,y,r=-4)=>`<div class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><div style="display:inline-block;background:#fff;border:2px solid ${INK};font:400 34px 'Gamja Flower';padding:4px 18px;box-shadow:4px 5px 0 ${INK}">${t} ★</div></div>`;
const OUT={out:10,outc:MIN};
const full=(grad)=>`<div class="bg" style="background-image:url('../v14/src/sh2.jpg')"></div><div class="abs" style="inset:0;background:${grad}"></div>`;
const D=[
 {id:'I1_스펙박스_중앙',html:`${full('linear-gradient(#0006,#0000 30%,#0000 50%,#0008)')}
  <div class="abs" style="left:60px;top:330px;display:flex;gap:12px"><span class="spec paper">02년생 직장인 · 7개월차</span><span class="spec paper">📍선유도역</span></div>
  ${absCenter(vline(['지압까지','개쩌는'],1.75,OUT),1010,vw(['지압까지','개쩌는'],1.75))}
  ${absCenter(vline(['선유도역','두피스파'],1.75,OUT),1150,vw(['선유도역','두피스파'],1.75))}
  <div class="abs" style="left:60px;top:1330px;display:flex;gap:12px"><span class="chip ging" style="--c:${MINT}">어깨 지압</span><span class="chip ging" style="--c:${LAV}">Ep.1</span><span class="chip ging" style="--c:${BUT}">어제 받음</span></div>`},
 {id:'I2_다크플레이트_하단',html:`${full('linear-gradient(#0005,#0000 35%,#0000 60%,#0006)')}
  <div class="abs" style="left:60px;top:330px"><span class="spec paper">02년생 직장인 · 7개월차</span></div>
  <div class="abs dark" style="left:60px;top:1020px;width:960px;height:330px;border:3px solid #fff;box-shadow:10px 12px 0 #0007"></div>
  <div class="abs nw" style="left:100px;top:1040px"><span class="chip ging" style="--c:${MINT}">📍선유도역 · 어깨 지압</span></div>
  ${absCenter(vline(['지압까지','개쩌는'],1.4,{shadow:false,emb:3}),1105,vw(['지압까지','개쩌는'],1.4))}
  ${absCenter(vline(['선유도역','두피스파'],1.4,{shadow:false,emb:3}),1215,vw(['선유도역','두피스파'],1.4))}`},
 {id:'I3_에디토리얼_좌측',html:`${full('linear-gradient(#0007,#0000 35%,#0000 55%,#0008)')}
  <div class="abs" style="left:60px;top:330px;width:960px;display:grid;grid-template-columns:1fr 1fr 1fr;border:2px solid #fff;color:#fff">
   ${[['PLACE','선유도역'],['PROGRAM','두피스파'],['DAY','7개월차']].map(([x,y],i)=>`<div style="padding:14px 20px;${i?'border-left:2px solid #fff':''}"><div style="font:500 20px 'Pretendard';opacity:.8;letter-spacing:3px">${x}</div><div style="font:700 36px 'Nanum Myeongjo'">${y}</div></div>`).join('')}</div>
  <div class="abs" style="left:60px;top:1000px">${vline(['지압까지','개쩌는'],1.6,OUT)}<div style="height:26px"></div>${vline(['선유도역','두피스파'],1.6,OUT)}</div>
  <div class="abs" style="left:60px;top:1300px;width:6px;height:90px;background:${MINT}"></div>
  <div class="abs nw" style="left:90px;top:1310px;color:#fff;font:700 40px 'Nanum Myeongjo';text-shadow:0 2px 10px #0008">어깨까지 풀어준 두피스파 기록</div>`},
];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of D){fs.writeFileSync(`thumbs/v16/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${v.html}`);
 await p.goto('file://'+path.resolve(`thumbs/v16/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.screenshot({path:`thumbs/v16/${v.id}.png`});}
const imgs=D.map(v=>v.id+'.png');
fs.writeFileSync('thumbs/v16/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#e9e4da;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;font-family:sans-serif;width:1500px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${D.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id}</figcaption></figure>`).join('')}`);
const grid=imgs.map(i=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${i}" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v16/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 (3:4 중앙 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
for(const [n,w,h] of [['_sheet',1560,1500],['_grid',540,700]]){await p.setViewportSize({width:w,height:h});await p.goto('file://'+path.resolve(`thumbs/v16/${n}.html`));await p.waitForTimeout(600);await p.screenshot({path:`thumbs/v16/${n}.png`,fullPage:true});}
await b.close();
