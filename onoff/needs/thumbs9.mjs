import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../node_modules';
const links=['noto-sans-kr/500','nanum-myeongjo/400','nanum-myeongjo/700','nanum-myeongjo/800'].map(h=>`<link rel="stylesheet" href="${NM}/@fontsource/${h}.css">`).join('');
const ff=(n,f,w)=>`@font-face{font-family:'${n}';font-weight:${w};src:url('${NM}/@fontsource/${f}/files/${f}-korean-${w}-normal.woff2')}`;
const css=`${ff('Dongle','dongle',700)}${ff('Jua','jua',400)}${ff('Nanum Myeongjo','hi-melody',400)}${ff('Gamja','gamja-flower',400)}
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Noto Sans KR'}
.abs{position:absolute}.nw{white-space:nowrap}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Noto Sans KR'}
.col{position:absolute;left:60px;display:flex;flex-direction:column;align-items:flex-start;white-space:nowrap}
.ctr{position:absolute;left:0;right:0;text-align:center;white-space:nowrap}`;
const bg=(a,b,sx,sy,sw)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div><div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff5 0,#0000 22%)"></div>
<svg class="abs" style="left:${sx}px;top:${sy}px;filter:blur(7px);opacity:.7" width="${sw}" height="${sw*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>
<div class="abs" style="inset:0;background:linear-gradient(#0000 55%,#0004)"></div><div class="hint">▼ 영상 첫 프레임 자리 ▼</div>`;
const STAR='50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38';
let pid=0;
const polka=(x,y,s,fill,dot,rot=0)=>{const i='p'+(pid++);return `<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 4px 6px #0003)" width="${s}" height="${s}" viewBox="0 0 100 100"><defs><pattern id="${i}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="${fill}"/><circle cx="7" cy="7" r="3" fill="${dot}"/></pattern></defs><polygon points="${STAR}" fill="url(#${i})" stroke="${fill}" stroke-width="5" stroke-linejoin="round"/></svg>`};
const ostar=(x,y,s,c='#fff',rot=0,w=5)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 3px 5px #0003)" width="${s}" height="${s}" viewBox="0 0 100 100"><polygon points="${STAR}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/></svg>`;
const sp=(x,y,s,c='#fff',r=0)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 4px 5px #0003)" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2Z" fill="${c}"/></svg>`;
const burst=(w,h,n=11)=>{const cx=w/2,cy=h/2,P=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,o=i%2==0,k=o?.97:.74;P.push([cx+Math.cos(a)*cx*k,cy+Math.sin(a)*cy*k])}return P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')+'Z'};
const pop=(txt,x,y,w,h,fill,fg,rot,fs=64)=>`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><svg width="${w}" height="${h}" style="filter:drop-shadow(0 6px 0 #0003)"><path d="${burst(w,h)}" fill="${fill}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg><div class="abs" style="inset:0;display:flex;align-items:center;justify-content:center;font:${fs}px Jua;color:${fg}">${txt}</div></div>`;
const L1='지압까지 개쩌는',L2='선유도역 두피스파';
const pill=(t,bgc,fg,extra='')=>`<div style="background:${bgc};color:${fg};font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:40px;${extra}">${t}</div>`;
const box=(t,bgc,fg,extra='')=>`<div style="background:${bgc};color:${fg};font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:10px;${extra}">${t}</div>`;

// ===== B: 편집기 감성 (가운데 정렬 명조 손글씨 + 별 스티커) =====
const serif=(t,fs,color,stroke,sw=10,fam="'Nanum Myeongjo'",wt=700,extra='')=>`<div style="font:${wt} ${fs}px/1.22 ${fam};color:${color};-webkit-text-stroke:${sw}px ${stroke};paint-order:stroke fill;text-shadow:0 4px 14px #0006;letter-spacing:-2px;${extra}">${t}</div>`;
const B=[
 {id:'B1_원본재현',bgc:['#9a8f86','#4f4741'],sil:[470,260,450],html:`<div class="ctr" style="top:830px">${serif(L1,106,'#fff','#2b2623')}${serif(L2,106,'#fff','#2b2623')}</div>${polka(120,690,180,'#b6dcae','#fff',-12)}${ostar(660,1060,190,'#fff',-6,5)}`},
 {id:'B2_버터핑크',bgc:['#d9bcae','#8f6f63'],sil:[470,260,450],html:`<div class="ctr" style="top:300px"><span style="background:#fff;color:#8a4a5f;font:500 42px 'Noto Sans KR';padding:6px 22px;border-radius:40px">02년생 직장인 7개월차</span></div><div class="ctr" style="top:820px">${serif(L1,108,'#fff1a8','#4a2f2a')}${serif(L2,108,'#fff1a8','#4a2f2a')}</div>${polka(110,680,180,'#ffb6cf','#fff',-10)}${ostar(680,1060,180,'#fff1a8',8,5)}${sp(900,780,80,'#fff')}`},
 {id:'B3_굵은명조',bgc:['#a9bfb0','#566e60'],sil:[470,260,450],html:`<div class="ctr" style="top:810px">${serif(L1,108,'#fff','#2a3a30',12,"'Nanum Myeongjo'",800)}${serif(L2,108,'#fff','#2a3a30',12,"'Nanum Myeongjo'",800)}</div>${polka(100,690,170,'#fff48a','#f2b800',-12)}${ostar(700,1060,180,'#fff',10,5)}${sp(880,740,90)}`},
 {id:'B4_형광박스',bgc:['#c7b7d6','#7d6a91'],sil:[470,260,450],html:`<div class="ctr" style="top:820px;display:flex;flex-direction:column;align-items:center;gap:6px"><span style="background:#ffffffd9;color:#222;font:700 100px/1.2 'Nanum Myeongjo';padding:4px 24px;letter-spacing:-3px">${L1}</span><span style="background:#ffffffd9;color:#222;font:700 100px/1.2 'Nanum Myeongjo';padding:4px 24px;letter-spacing:-3px">${L2}</span></div>${polka(70,700,160,'#b6dcae','#fff',-12)}${ostar(840,1090,160,'#fff',10,5)}`},
 {id:'B5_위계',bgc:['#b9c8d8','#5f7690'],sil:[470,260,450],html:`<div class="ctr" style="top:300px"><span style="background:#8fd6f0;color:#111;font:500 42px 'Noto Sans KR';padding:6px 22px">7개월차 직장인</span></div><div class="ctr" style="top:830px">${serif(L1,78,'#fff','#1f2d3f',8)}${serif(L2,122,'#fff','#1f2d3f',12,"'Nanum Myeongjo'",700,'margin-top:6px')}</div>${polka(110,720,160,'#fff48a','#f2b800',-12)}${ostar(720,1070,170,'#fff',8,5)}`},
 {id:'B6_하단미니멀',bgc:['#d6c3b0','#8e7660'],sil:[470,260,450],html:`<div class="ctr" style="top:1330px">${serif(L1,92,'#fff','#3a2b22',9,"'Nanum Myeongjo'",700)}${serif(L2,92,'#fff','#3a2b22',9,"'Nanum Myeongjo'",700)}<div style="margin-top:14px;font:700 46px 'Nanum Myeongjo';color:#fff;text-shadow:0 3px 10px #000a">어제 다녀옴</div></div>${polka(100,1230,140,'#b6dcae','#fff',-12)}${ostar(850,1540,130,'#fff',10,5)}`},
];
const all=[...B];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of all){fs.writeFileSync(`thumbs/v9/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${bg(...v.bgc,...v.sil)}${v.html}`);
 await p.goto('file://'+path.resolve(`thumbs/v9/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.screenshot({path:`thumbs/v9/${v.id}.png`});}
const sheet=(list,name,cols=3)=>{fs.writeFileSync(`thumbs/v9/${name}.html`,`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(${cols},1fr);gap:18px;font-family:sans-serif;width:1500px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${list.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id}</figcaption></figure>`).join('')}`)};
sheet(B,'_sheetB');
const grid=all.map(v=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${v.id}.png" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v9/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 미리보기 (3:4 크롭) 명조체</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
for(const n of ['_sheetB']){await p.setViewportSize({width:1560,height:1700});await p.goto('file://'+path.resolve(`thumbs/v9/${n}.html`));await p.waitForTimeout(500);await p.screenshot({path:`thumbs/v9/${n}.png`,fullPage:true});}
await p.setViewportSize({width:540,height:700});await p.goto('file://'+path.resolve('thumbs/v9/_grid.html'));await p.waitForTimeout(500);await p.screenshot({path:'thumbs/v9/_grid.png',fullPage:true});
await b.close();
