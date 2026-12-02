import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../node_modules';
const ff=(n,f,w)=>`@font-face{font-family:'${n}';font-weight:${w};src:url('${NM}/@fontsource/${f}/files/${f}-korean-${w}-normal.woff2')}`;
const links=[400,500].map(w=>`<link rel="stylesheet" href="${NM}/@fontsource/noto-sans-kr/${w}.css">`).join('');
const css=`${ff('Dongle','dongle',700)}${ff('Jua','jua',400)}${ff('Gamja','gamja-flower',400)}
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Noto Sans KR'}
.abs{position:absolute}.nw{white-space:nowrap}.ch{display:inline-block}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Noto Sans KR'}
.col{position:absolute;left:60px;display:flex;flex-direction:column;align-items:flex-start;white-space:nowrap}`;
const bg=(a,b,sx,sy,sw)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div><div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff5 0,#0000 22%)"></div>
<svg class="abs" style="left:${sx}px;top:${sy}px;filter:blur(7px);opacity:.7" width="${sw}" height="${sw*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>
<div class="abs" style="inset:0;background:linear-gradient(#0000 55%,#0004)"></div><div class="hint">▼ 영상 첫 프레임 자리 ▼</div>`;
const sp=(x,y,s,c='#fff',r=0)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);filter:drop-shadow(0 4px 5px #0003)" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2Z" fill="${c}"/></svg>`;
const burst=(w,h,n=11)=>{let s=7,r=()=>{s=(s*9301+49297)%233280;return s/233280};const cx=w/2,cy=h/2,P=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,o=i%2==0,k=o?.97:.74;P.push([cx+Math.cos(a)*cx*k,cy+Math.sin(a)*cy*k])}return P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')+'Z'};
const pop=(txt,x,y,w,h,fill,fg,rot,fs=70)=>`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)"><svg width="${w}" height="${h}" style="filter:drop-shadow(0 6px 0 #0003)"><path d="${burst(w,h)}" fill="${fill}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg><div class="abs" style="inset:0;display:flex;align-items:center;justify-content:center;font:${fs}px Jua;color:${fg}">${txt}</div></div>`;
// 글자별 통통 튀기
const chars=(t,o={})=>[...t].map((c,i)=>{if(c===' ')return `<span class="ch" style="width:${o.sp||.25}em"></span>`;const k=(i*37)%7;const rot=((k%2?1:-1)*(2+k%4))*(o.amp||1);const dy=(((k*3)%5)-2)*(o.dy||7);return `<span class="ch" style="transform:translateY(${dy}px) rotate(${rot}deg)">${c}</span>`}).join('');
const V=[];
const L1='지압까지 개쩌는',L2='선유도역 두피스파';
// 1 통통 바운스
V.push({id:'1_통통바운스',bgc:['#cfc0d6','#8c7a99'],sil:[470,1000,450],html:`
<div class="col" style="top:400px;gap:14px">
 <div style="background:#fff;color:#c2407a;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:40px;box-shadow:0 5px 0 #0002">02년생 직장인 7개월차</div>
 <div style="font:700 212px/0.9 Dongle;color:#fff;-webkit-text-stroke:20px #ff8fb8;paint-order:stroke fill;text-shadow:8px 10px 0 #c95a86">${chars(L1)}</div>
 <div style="font:700 198px/0.9 Dongle;color:#fff;-webkit-text-stroke:20px #ff8fb8;paint-order:stroke fill;text-shadow:8px 10px 0 #c95a86;margin-left:50px">${chars(L2)}</div>
 <div style="background:#ffe45c;color:#3b2a20;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:12px;margin-left:420px;transform:rotate(-3deg);box-shadow:0 5px 0 #0002">어제 받고 옴</div></div>
${pop('뿅!',800,290,190,170,'#ffe45c','#c2407a',12)}${sp(60,330,90,'#fff',-10)}${sp(930,720,80,'#ffe45c',10)}`});
// 2 뿅 버스트(강조어 확대)
V.push({id:'2_뿅버스트',bgc:['#f2cfa8','#c58a63'],sil:[460,1010,450],html:`
<div class="col" style="top:390px;gap:6px">
 <div style="background:#3b2a20;color:#fff;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:40px">7개월차 직장인</div>
 <div style="display:flex;align-items:flex-end;gap:12px;font:700 185px/0.95 Dongle;color:#fff;-webkit-text-stroke:18px #3b2a20;paint-order:stroke fill;text-shadow:7px 9px 0 #3b2a20"><span>지압까지</span><span class="ch" style="font-size:255px;color:#ffe14d;transform:rotate(-5deg);margin-bottom:-14px">개쩌는</span></div>
 <div style="font:700 195px/0.95 Dongle;color:#fff;-webkit-text-stroke:18px #3b2a20;paint-order:stroke fill;text-shadow:7px 9px 0 #3b2a20;margin-left:50px">${L2}</div>
 <div style="background:#fff;color:#3b2a20;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:12px;margin-left:420px;box-shadow:0 5px 0 #0002">직접 받아봄</div></div>
${sp(860,330,120,'#fff',12)}${sp(900,900,70,'#fff',-8)}${pop('쪙!',70,1010,170,150,'#ff8fb8','#fff',-10)}`});
// 3 다이컷 스티커
V.push({id:'3_다이컷스티커',bgc:['#a9d3d0','#5f9a97'],sil:[470,1000,450],html:`
<div class="col" style="top:420px;gap:20px">
 <div style="background:#fff;color:#111;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:10px;box-shadow:5px 6px 0 #0003">02년생 직장인</div>
 <div style="font:400 118px/1.15 Jua;color:#ff4f87;-webkit-text-stroke:30px #fff;paint-order:stroke fill;filter:drop-shadow(6px 8px 0 #0003);transform:rotate(-2deg)">${chars(L1,{amp:.5,dy:4})}</div>
 <div style="font:400 108px/1.15 Jua;color:#2d7bff;-webkit-text-stroke:30px #fff;paint-order:stroke fill;filter:drop-shadow(6px 8px 0 #0003);transform:rotate(1.5deg);margin-left:40px">${chars(L2,{amp:.5,dy:4})}</div>
 <div style="font:76px Gamja;color:#fff;text-shadow:0 3px 12px #000a;margin-left:60px;transform:rotate(-3deg)">솔직하게 말해봄</div></div>
${sp(880,380,100,'#fff',8)}`});
// 4 말랑 그라데이션
const grad=(t,fs,ml=0)=>`<div style="position:relative;margin-left:${ml}px;font:700 ${fs}px/0.92 Dongle"><div style="-webkit-text-stroke:26px #fff;color:#fff;filter:drop-shadow(0 10px 0 #b04a7a66)">${t}</div><div class="abs" style="left:0;top:0;background:linear-gradient(#ffd93d 5%,#ff5fa8 95%);-webkit-background-clip:text;background-clip:text;color:transparent">${t}</div></div>`;
V.push({id:'4_말랑그라데이션',bgc:['#b9c8e6','#6d7fb0'],sil:[470,1000,450],html:`
<div class="col" style="top:400px;gap:16px">
 <div style="background:#fff;color:#4a5fa0;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:40px;box-shadow:0 5px 0 #0002">02년생 직장인 7개월차</div>
 ${grad(L1,212)}${grad(L2,198,50)}
 <div style="background:#fff;color:#111;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:40px;margin-left:420px;box-shadow:0 5px 0 #0002">영상으로 보여줌</div></div>
${sp(870,390,110,'#fff',10)}${sp(80,760,70,'#fff48a',-8)}${pop('뿅',860,880,140,130,'#ffd93d','#c2407a',8,60)}`});
// 5 컬러 칩
const chip=(t,bgc,fg,rot,fs=108)=>`<span class="ch" style="background:${bgc};color:${fg};font:400 ${fs}px/1.05 Jua;padding:6px 28px 12px;border-radius:30px;transform:rotate(${rot}deg);box-shadow:0 8px 0 #0003">${t}</span>`;
V.push({id:'5_컬러칩',bgc:['#e6c9c9','#a8787d'],sil:[470,1010,450],html:`
<div class="col" style="top:430px;gap:22px">
 <div style="background:#fff;color:#111;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:10px">7개월차 직장인</div>
 <div style="display:flex;gap:14px">${chip('지압까지','#ff6f9f','#fff',-3)}${chip('개쩌는','#ffe14d','#3b2a20',2)}</div>
 <div style="display:flex;gap:14px;margin-left:50px">${chip('선유도역','#8fe3c4','#12433a',-2)}${chip('두피스파','#fff','#3b2a20',3)}</div>
 <div style="background:#3b2a20;color:#fff;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:10px;margin-left:420px;transform:rotate(-2deg)">어제 다녀옴</div></div>
${sp(880,360,110,'#fff',10)}${pop('뿅!',820,1010,170,150,'#ffe14d','#c2407a',-8)}`});
// 6 쪙 늘어남(세로로 길게)
V.push({id:'6_쪙세로늘임',bgc:['#cde0b0','#7f9a64'],sil:[470,1050,450],html:`
<div class="col" style="top:330px;gap:10px">
 <div style="background:#111;color:#d9f56b;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:40px">02년생 직장인 7개월차</div>
 <div style="transform:scaleY(1.35);transform-origin:left top;height:300px"><div style="font:700 195px/0.9 Dongle;color:#d9f56b;-webkit-text-stroke:18px #26361a;paint-order:stroke fill;text-shadow:8px 8px 0 #26361a">${L1}</div></div>
 <div style="transform:scaleY(1.35);transform-origin:left top;height:285px;margin-left:50px"><div style="font:700 185px/0.9 Dongle;color:#fff;-webkit-text-stroke:18px #26361a;paint-order:stroke fill;text-shadow:8px 8px 0 #26361a">${L2}</div></div>
 <div style="background:#fff;color:#111;font:500 44px 'Noto Sans KR';padding:6px 22px;border-radius:12px;margin-left:420px;transform:rotate(-2deg);box-shadow:0 5px 0 #0002">직접 받아봄</div></div>
${pop('쪙!',830,290,180,160,'#ff8fb8','#fff',10)}${sp(70,1080,80,'#fff',-10)}`});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of V){fs.writeFileSync(`thumbs/v7/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${bg(...v.bgc,...v.sil)}${v.html}`);
 await p.goto('file://'+path.resolve(`thumbs/v7/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.screenshot({path:`thumbs/v7/${v.id}.png`});}
const sh=V.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id.replace('_',' ')}</figcaption></figure>`).join('');
fs.writeFileSync('thumbs/v7/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;font-family:sans-serif;width:1500px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${sh}`);
const grid=V.map(v=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${v.id}.png" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v7/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 미리보기 (3:4 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
await p.setViewportSize({width:1560,height:1700});await p.goto('file://'+path.resolve('thumbs/v7/_sheet.html'));await p.waitForTimeout(400);await p.screenshot({path:'thumbs/v7/_sheet.png',fullPage:true});
await p.setViewportSize({width:540,height:700});await p.goto('file://'+path.resolve('thumbs/v7/_grid.html'));await p.waitForTimeout(400);await p.screenshot({path:'thumbs/v7/_grid.png',fullPage:true});
await b.close();
