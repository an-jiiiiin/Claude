import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../node_modules';
const links=[300,400,500,700].map(w=>`<link rel="stylesheet" href="${NM}/@fontsource/noto-sans-kr/${w}.css">`).join('');
const css=`@font-face{font-family:Gamja;src:url('${NM}/@fontsource/gamja-flower/files/gamja-flower-korean-400-normal.woff2')}
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Noto Sans KR'}.abs{position:absolute}.nw{white-space:nowrap}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Noto Sans KR'}`;
const bg=(a,b,sx,sy,sw)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div><div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff5 0,#0000 22%)"></div>
<svg class="abs" style="left:${sx}px;top:${sy}px;filter:blur(7px);opacity:.7" width="${sw}" height="${sw*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>
<div class="abs" style="inset:0;background:linear-gradient(#0000 55%,#0004)"></div><div class="hint">▼ 영상 첫 프레임 자리 ▼</div>`;
const len=t=>[...t.replace(/[{}<>]/g,'')].length;
const fit=(t,max=170)=>Math.min(max,Math.floor(900/(len(t)*0.69)));
const V=[
 {id:'1_라임',l1:'지압까지 개쩌는',l2:'선유도역 두피스파',label:'02년생 직장인 7개월차',mini:'어제 받고 옴',
  c:'#d9f56b',lb:['#111','#fff'],mb:['#fff','#111',-2],top:470,w:400,bgc:['#a9b9c9','#6f7d86'],sil:[470,1000,450],ind:60},
 {id:'2_형광펜',l1:'지압까지 <개쩌는>',l2:'선유도역 두피스파',label:'7개월차 직장인',mini:'직접 받아봄',
  c:'#ffffff',lb:['#ffc6dc','#222'],mb:['#fff','#111',0],top:540,w:400,bgc:['#c9bdb0','#8d7f75'],sil:[430,1030,470],ind:0,hl:'#ffe45c'},
 {id:'3_손글씨',l1:'지압까지 개쩌는',l2:'선유도역 두피스파',label:'02년생 직장인',mini:'솔직하게 말해봄',
  c:'#f6f1a6',lb:['#9be7cf','#111'],mb:['transparent','#fff',0,'hand'],top:500,w:300,bgc:['#b7c4b0','#74866f'],sil:[480,980,440],ind:80},
 {id:'4_하단배치',l1:'지압까지 개쩌는',l2:'선유도역 두피스파',label:'02년생 직장인 7개월차',mini:'영상으로 보여줌',
  c:'#ffd3e6',lb:['#e1d0ff','#222'],mb:['#fff','#111',0],top:1130,w:400,bgc:['#d0b9c3','#946f7d'],sil:[430,260,470],ind:50},
 {id:'5_위계',l1:'지압까지 개쩌는',l2:'선유도역 두피스파',label:'7개월차 직장인',mini:'어제 다녀옴',
  c:'#ffffff',lb:['#8fd6f0','#111'],mb:['#fff','#111',0],top:450,w:500,bgc:['#9fb0c8','#5f6f8f'],sil:[470,1000,450],ind:0,f1:105,f2:150,scale:.82},
 {id:'6_민트박스',l1:'지압까지 {개쩌는}',l2:'선유도역 두피스파',label:'02년생 직장인',mini:'직접 받아봄',
  c:'#9ff0cf',lb:['#ffe45c','#111'],mb:['#fff','#111',2],top:520,w:400,bgc:['#c7c0a8','#857d62'],sil:[460,1010,450],ind:60},
 {id:'7_장소먼저',l1:'선유도역 두피스파',l2:'지압까지 개쩌는',label:'02년생 직장인 7개월차',mini:'어제 받고 옴 ↘',
  c:'#ffdca6',lb:['#fff','#111'],mb:['#111','#fff',-1],top:480,w:400,bgc:['#d9c0b4','#9a7566'],sil:[450,1030,470],ind:40},
 {id:'8_장소먼저2',l1:'선유도역',l2:'지압까지 개쩌는 두피스파',label:'7개월차 직장인',mini:'솔직하게 말해봄',
  c:'#f6f1a6',lb:['#8fd6f0','#111'],mb:['#fff','#111',0],top:430,w:300,bgc:['#a8c0bd','#648480'],sil:[470,1000,450],ind:0,f1:105,f2:108,scale:.8},
];
const line=(t,top,indent,fs,v)=>{
  const html=t.replace(/<(.+?)>/g,`<span style="background:linear-gradient(#0000 55%,${v.hl||'#ffe45c'}cc 55% 92%,#0000 92%);color:#fff">$1</span>`)
              .replace(/\{(.+?)\}/g,'<span style="display:inline-block;line-height:1.02;background:#fff;color:#111;padding:0 14px;text-shadow:none">$1</span>');
  return `<div class="abs nw" style="left:${70+indent}px;top:${top}px;transform:scaleX(${v.scale||.8});transform-origin:left top;font:${v.w} ${fs}px/1.12 'Noto Sans KR';letter-spacing:-5px;color:${v.c};text-shadow:0 3px 14px #0006,0 0 3px #0003">${html}</div>`;
};
const html=v=>{
 const f1=v.f1||fit(v.l1.replace(/[{}<>]/g,'')),f2=v.f2||fit(v.l2);
 const lh1=Math.round(f1*1.12),lh2=Math.round(f2*1.12);
 const mt=v.top+lh1+lh2+28;
 const mb=v.mb;const hand=mb[3]==='hand';
 const mini=hand?`<div class="abs nw" style="left:${70+v.ind+30}px;top:${mt}px;color:#fff;font:76px Gamja;transform:rotate(-3deg);text-shadow:0 3px 12px #000a,0 0 4px #0006">${v.mini}</div>`
  :`<div class="abs nw" style="left:430px;top:${mt}px;background:${mb[0]};color:${mb[1]};transform:rotate(${mb[2]}deg);font:500 44px 'Noto Sans KR';padding:6px 20px;letter-spacing:-1px">${v.mini}</div>`;
 return `${bg(...v.bgc,...v.sil)}
<div class="abs nw" style="left:70px;top:${v.top-90}px;background:${v.lb[0]};color:${v.lb[1]};font:500 44px 'Noto Sans KR';padding:6px 18px;letter-spacing:-1px">${v.label}</div>
${line(v.l1,v.top,0,f1,v)}${line(v.l2,v.top+lh1,v.ind,f2,v)}${mini}`;};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of V){fs.writeFileSync(`thumbs/v6/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${html(v)}`);
 await p.goto('file://'+path.resolve(`thumbs/v6/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.screenshot({path:`thumbs/v6/${v.id}.png`});}
const sh=V.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id.replace('_',' ')}</figcaption></figure>`).join('');
fs.writeFileSync('thumbs/v6/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;font-family:sans-serif;width:1800px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${sh}`);
const grid=V.map(v=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${v.id}.png" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v6/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 미리보기 (3:4 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
await p.setViewportSize({width:1860,height:1500});await p.goto('file://'+path.resolve('thumbs/v6/_sheet.html'));await p.waitForTimeout(400);await p.screenshot({path:'thumbs/v6/_sheet.png',fullPage:true});
await p.setViewportSize({width:540,height:700});await p.goto('file://'+path.resolve('thumbs/v6/_grid.html'));await p.waitForTimeout(400);await p.screenshot({path:'thumbs/v6/_grid.png',fullPage:true});
await b.close();
