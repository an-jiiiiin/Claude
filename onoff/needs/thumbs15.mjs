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
const CELLS=[
 {n:'dv2',lab:'머리 기구',bg:'background-size:167%;background-position:62% 12%;'},
 {n:'bl2',lab:'색 물',bg:'background-size:165%;background-position:0% 0%;'},
 {n:'sh2',lab:'어깨',bg:'background-size:150%;background-position:30% 55%;'},
 {n:'ear',lab:'지압',bg:'background-size:140%;background-position:50% 45%;'},
];
const gridHtml=(plateStyle,plateInner)=>`<div class="abs" style="inset:0;background:${PINK}"></div>
 ${CELLS.map((c,i)=>`<div class="abs" style="left:${40+(i%2)*510}px;top:${430+Math.floor(i/2)*515}px;width:490px;height:500px;border:6px solid #fff;border-radius:6px;${photo(c.n,c.bg)}"></div>
 <div class="abs nw" style="left:${58+(i%2)*510}px;top:${i<2?448:1385}px"><span class="chip ging" style="--c:${[MINT,LAV,BUT,MINT][i]}">${c.lab}</span></div>`).join('')}
 ${plateStyle}${plateInner}`;
const titleDark=(c)=>`${absCenter(vline(['지압까지','개쩌는'],1.35,{fill:c,shadow:false,emb:3}),830,vw(['지압까지','개쩌는'],1.35))}${absCenter(vline(['선유도역','두피스파'],1.35,{fill:c,shadow:false,emb:3}),940,vw(['선유도역','두피스파'],1.35))}`;
const D=[
 {id:'H1_격자플레이트',html:gridHtml(`<div class="abs paper" style="left:130px;top:775px;width:820px;height:340px;border:3px solid ${INK};box-shadow:10px 12px 0 ${INK}"></div><div class="abs nw" style="left:170px;top:790px"><span class="spec" style="background:#fff;padding:4px 16px;font-size:26px">02년생 직장인 · 7개월차</span></div>`,`${titleDark(MIN)}<div class="abs nw" style="left:770px;top:1075px"><span class="chip ging" style="--c:${LAV}">📍선유도역</span></div>`)},
 {id:'H2_다크플레이트',html:gridHtml(`<div class="abs dark" style="left:130px;top:775px;width:820px;height:340px;border:3px solid #fff;box-shadow:10px 12px 0 #0007"></div><div class="abs nw" style="left:170px;top:790px"><span class="chip ging" style="--c:${MINT}">02년생 직장인 · 7개월차</span></div>`,`${titleDark('#fff')}<div class="abs nw" style="left:770px;top:1075px"><span class="chip ging" style="--c:${LAV}">📍선유도역</span></div>`)},
 {id:'H3_민트깅엄플레이트',html:gridHtml(`<div class="abs ging" style="--c:${MINT};left:130px;top:775px;width:820px;height:340px;border:3px solid ${INK};box-shadow:10px 12px 0 ${INK}"></div><div class="abs nw" style="left:170px;top:790px"><span class="spec" style="background:#fff;padding:4px 16px;font-size:26px">02년생 직장인 · 7개월차</span></div>`,`${titleDark(MIN)}<div class="abs nw" style="left:770px;top:1075px"><span class="chip" style="background:#fff">📍선유도역</span></div>`)},
];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of D){fs.writeFileSync(`thumbs/v15/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${v.html}`);
 await p.goto('file://'+path.resolve(`thumbs/v15/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.screenshot({path:`thumbs/v15/${v.id}.png`});}
const imgs=D.map(v=>v.id+'.png');
fs.writeFileSync('thumbs/v15/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#e9e4da;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;font-family:sans-serif;width:1500px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${D.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id}</figcaption></figure>`).join('')}`);
const grid=imgs.map(i=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${i}" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v15/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 (3:4 중앙 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
for(const [n,w,h] of [['_sheet',1560,1500],['_grid',540,700]]){await p.setViewportSize({width:w,height:h});await p.goto('file://'+path.resolve(`thumbs/v15/${n}.html`));await p.waitForTimeout(600);await p.screenshot({path:`thumbs/v15/${n}.png`,fullPage:true});}
await b.close();
