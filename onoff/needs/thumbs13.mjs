import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../node_modules';
const links=[`${NM}/@fontsource/poppins/500.css`,`${NM}/@fontsource/poppins/600.css`,`${NM}/@fontsource/poppins/700.css`,`${NM}/@fontsource/parisienne/400.css`,`${NM}/pretendard/dist/web/static/Pretendard-Medium.css`,`${NM}/pretendard/dist/web/static/Pretendard-Bold.css`,`${NM}/pretendard/dist/web/static/Pretendard-ExtraBold.css`].map(h=>`<link rel=stylesheet href="${h}">`).join('');
const css=`*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Poppins','Pretendard',sans-serif}
.abs{position:absolute}.nw{white-space:nowrap}.ctr{position:absolute;left:0;right:0;text-align:center;white-space:nowrap}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Pretendard'}`;
// ---------- 공통 부품 ----------
const rng=(seed)=>()=>{seed=(seed*9301+49297)%233280;return seed/233280};
const dots=(seed,n,color,minS=40,maxS=110,opacity=1,keep=[])=>{const r=rng(seed);let h='';for(let i=0;i<n;i++){const s=minS+r()*(maxS-minS);const x=r()*1100-30,y=r()*1940-30;h+=`<div class="abs" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:${color};opacity:${opacity}"></div>`}return h};
const leather=`<div class="abs" style="inset:0;background:linear-gradient(160deg,#4a3b2c,#2f251b 60%,#3a2d21)"></div><svg class="abs" style="inset:0" width="1080" height="1920"><filter id="lt"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.014" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .75  0 0 0 0 .62  0 0 0 0 .45  0 0 0 .55 -.12"/></filter><rect width="1080" height="1920" filter="url(#lt)" opacity=".38"/></svg>`;
const vid=(a,b,sx,sy,sw)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div><div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff4 0,#0000 24%)"></div>
<svg class="abs" style="left:${sx}px;top:${sy}px;filter:blur(8px);opacity:.65" width="${sw}" height="${sw*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>
<div class="abs" style="inset:0;background:linear-gradient(#0000 50%,#0005)"></div>`;
const hint=`<div class="hint">▼ 영상 첫 프레임 / 장면 컷 자리 ▼</div>`;
// 영상 스틸 자리(사진 프레임): 흰 얇은 테두리 + 그라데이션 + 실루엣
const still=(w,h,tone=0,o={})=>{const T=[['#8b7d74','#4a403a'],['#a9a094','#5d554d'],['#7d8c92','#3f4c52'],['#b59b8d','#6a5448']][tone%4];
 return `<div style="position:relative;width:${w}px;height:${h}px;background:linear-gradient(160deg,${T[0]},${T[1]});border:${o.bw??3}px solid ${o.bc||'#fff'};overflow:hidden;${o.shadow?'box-shadow:0 8px 18px #0005;':''}"><svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;opacity:.6;filter:blur(2px)"><ellipse cx="55" cy="38" rx="14" ry="17" fill="#2a201d"/><path d="M20 100 C22 70 38 60 55 58 C72 60 88 70 90 100Z" fill="#6b5f63"/></svg>${o.cap?`<div style="position:absolute;left:0;right:0;top:50%;text-align:center;color:#fff;font:500 ${o.capfs||22}px 'Poppins';text-shadow:0 1px 6px #0008">${o.cap}</div>`:''}</div>`};
const photoAbs=(x,y,w,h,rot,tone,o={})=>`<div class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg)">${still(w,h,tone,o)}</div>`;
const inl=(w,h,tone=0,o={})=>`<span style="display:inline-block;vertical-align:middle;margin:0 .12em;transform:translateY(-.05em)">${still(w,h,tone,{bw:3,...o})}</span>`;
const T=(t,fs,color,o={})=>`<div style="font:${o.wt||700} ${fs}px/${o.lh||1.18} 'Poppins','Pretendard';letter-spacing:${o.ls??-3}px;color:${color};${o.sh===false?'':`text-shadow:${o.sh||'0 3px 14px #0006'};`}${o.x||''}">${t}</div>`;
const STAR='50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38';
const star=(x,y,s,fill,rot=0,stroke='none')=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 4px 6px #0003)" width="${s}" height="${s}" viewBox="0 0 100 100"><polygon points="${STAR}" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/></svg>`;
const tape=(t,x,y,rot,bg='#ffe27a',fg='#6a5400',fs=34)=>`<div class="abs nw" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);background:${bg};color:${fg};font:500 ${fs}px 'Poppins';padding:8px 24px;box-shadow:0 3px 0 #0002">${t}</div>`;
const D=[];
// E1: things i ( ▢ ) did lately — 가죽 배경 + 노란 점 + 사이 사진
D.push({id:'E1_가죽점_사이사진',html:`${leather}${dots(3,26,'#fbf1a3',34,100)}
 ${photoAbs(310,430,460,370,0,0,{cap:'scalp spa',bw:3})}
 <div class="ctr" style="top:830px">${T(`지압까지 ${'('} ${inl(140,100,2)} ${')'} 개쩌는`,90,'#fff',{wt:600})}${T('선유도역 두피스파',90,'#fff',{wt:600})}</div>
 ${photoAbs(310,1090,460,380,0,1,{cap:'seonyudo st.',bw:3})}`});
// E2: ( car free ▢ day ) — 계단식 단어 + 사이 사진
D.push({id:'E2_계단식_사이사진',html:`${vid('#7f9a8c','#3d5148',500,200,420)}${hint}
 <div class="abs nw" style="left:250px;top:600px">${T(`( 지압까지 ${inl(190,128,2)}`,92,'#fff',{wt:600})}</div>
 <div class="abs nw" style="left:90px;top:760px">${T(`개쩌는 ${inl(150,128,3)} 선유도역`,92,'#fff',{wt:600})}</div>
 <div class="abs nw" style="left:250px;top:920px">${T(`두피스파 ${inl(170,128,1)} !`,92,'#fff',{wt:600})}</div>`});
// E3: here's my / iphone 12 Pro — 딸기빛 레드 + 필기체 + 폴라로이드 + 은별
D.push({id:'E3_필기체_폴라로이드',html:`<div class="abs" style="inset:0;background:radial-gradient(circle at 20% 20%,#e64a3a,#a3201a 70%)"></div>${dots(9,60,'#ffffff16',20,70)}
 <div class="ctr" style="top:440px">${T('지압까지 개쩌는',84,'#fff',{wt:700,ls:-2})}</div>
 <div class="ctr" style="top:520px"><span style="font:400 190px/1.1 Parisienne;color:#c7b8ff;text-shadow:0 4px 18px #0005;letter-spacing:-2px">scalp spa</span></div>
 <div class="ctr" style="top:745px">${T('선유도역 두피스파!',88,'#fff',{wt:700,ls:-2})}</div>
 <div class="abs" style="left:70px;top:900px;transform:rotate(-6deg);background:#fff;padding:18px 18px 70px;box-shadow:0 10px 24px #0006">${still(290,330,0,{bw:0})}</div>
 <div class="abs" style="left:380px;top:960px;background:#fff;padding:18px 18px 70px;box-shadow:0 10px 24px #0006">${still(290,350,1,{bw:0})}</div>
 <div class="abs" style="left:650px;top:900px;transform:rotate(5deg);background:#fff;padding:18px 18px 70px;box-shadow:0 10px 24px #0006">${still(260,330,2,{bw:0})}</div>
 ${star(90,1290,110,'#d9d9de',-14,'#fff')}${star(40,1360,90,'#d9d9de',10,'#fff')}<div class="abs" style="left:780px;top:1250px;font-size:90px;font-family:'Noto Color Emoji'">🍒</div>`});
// E4: things that make me, me! — 크림 + 슬레이트 블루 + 노란 별 + 분홍 프레임 + 라벨 테이프
D.push({id:'E4_크림_핑크프레임',html:`<div class="abs" style="inset:0;background:#fdf8e4"></div>
 ${star(30,400,150,'#f4dc6a',-8)}${star(880,380,170,'#f4dc6a',14)}
 <div class="ctr" style="top:520px">${T('지압까지 개쩌는',104,'#3f5f80',{wt:800,sh:false,ls:-4})}${T('선유도역 두피스파!',104,'#3f5f80',{wt:800,sh:false,ls:-4})}</div>
 ${tape('scalP spA!',640,440,-4)}${tape('seonyudo',130,820,-3,'#fff1a8','#6a5400',30)}
 <div class="abs" style="left:120px;top:820px;transform:rotate(-3deg);width:800px;height:520px;background:#f1a2d4;box-shadow:12px 14px 0 #e08cc0"></div>
 <div class="abs" style="left:150px;top:850px;transform:rotate(-3deg);display:grid;grid-template-columns:1fr 1fr;gap:6px">${[0,1,2,3].map(i=>still(364,244,i,{bw:0})).join('')}</div>
 ${tape('tHings abOut me!',130,1230,-6,'#ffe27a','#6a5400',30)}${star(430,1160,120,'#f4dc6a',8)}${tape('me!',770,1290,6,'#ffe27a','#6a5400',36)}`});
// E5: how i edit my photos! — 큰 흰 글씨 + 하이라이트 박스 + 번호 스틸
D.push({id:'E5_하이라이트_번호스틸',html:`${vid('#8d9aa0','#4b565c',480,260,420)}${hint}
 <div class="ctr" style="top:440px">${T('지압까지 개쩌는',112,'#fff',{wt:700,ls:-5})}</div>
 <div class="ctr" style="top:590px"><span style="display:inline-block;background:#6a8fe8aa;padding:0 18px">${T('선유도역 두피스파!',88,'#fff',{wt:500,ls:-3,sh:false})}</span></div>
 <div class="abs nw" style="left:70px;top:780px;transform:skewX(-6deg);background:#4aa3b0;padding:2px 14px;color:#fff;font:italic 500 56px 'Poppins'">scalp spa day</div>
 <div class="abs nw" style="left:100px;top:850px;background:#4aa3b0;padding:2px 14px;color:#fff;font:500 56px 'Poppins'">@ seonyudo st. <span style="font-weight:700">+ 후기</span></div>
 <div class="abs" style="left:70px;top:1010px;display:flex;gap:40px">${[0,1,2].map(i=>`<div style="color:#fff;font:600 26px 'Poppins';text-shadow:0 2px 8px #0008">(0${i+1})${still(260,230,i,{bw:0,shadow:true}).replace('<div style="position:relative','<div style="margin-top:8px;position:relative')}</div>`).join('')}</div>`});
// E6: 미니멀 에디토리얼 소문자 + 폴라로이드 한 장
D.push({id:'E6_미니멀_소문자',html:`<div class="abs" style="inset:0;background:#fbf4dc"></div>${dots(4,14,'#fbe98f',40,110)}
 <div class="abs" style="left:290px;top:440px;transform:rotate(3deg);background:#fff;padding:18px 18px 64px;box-shadow:0 10px 24px #0003">${still(450,400,0,{bw:0,cap:'scalp spa',capfs:30})}</div>
 <div class="ctr" style="top:960px">${T('scalp spa',190,'#3a2d21',{wt:700,ls:-9,sh:false})}</div>
 <div class="ctr" style="top:1215px">${T('지압까지 개쩌는  선유도역 두피스파',52,'#3a2d21',{wt:600,ls:0,sh:false})}</div>
 <div class="ctr" style="top:1295px">${T('( seonyudo st. )',40,'#8a7a5a',{wt:500,ls:0,sh:false})}</div>`});
// E7: 왼쪽 갈색 점 띠 + 영상 영역 + 계단식 텍스트
D.push({id:'E7_갈색띠_영상',html:`${vid('#7e8f9c','#3e4b57',560,230,420)}
 <div class="abs" style="left:0;top:0;width:190px;height:1920px;background:#5a3a2c"></div>${dots(11,9,'#f0e6cc',70,110).replace(/left:(-?\d+(\.\d+)?)px/g,(m,a)=>`left:${(parseFloat(a)%120)-30}px`)}
 <div class="abs" style="left:-60px;top:540px;width:250px;height:340px;border:3px solid #fff;opacity:.9">${still(250,340,3,{bw:0})}</div>
 <div class="abs nw" style="left:380px;top:640px">${T(`( 지압까지`,86,'#fff',{wt:600})}</div>
 <div class="abs nw" style="left:300px;top:760px">${T(`개쩌는 ${inl(160,110,1)} )`,86,'#fff',{wt:600})}</div>
 <div class="abs nw" style="left:300px;top:890px">${T(`선유도역 ${inl(140,110,2)}`,86,'#fff',{wt:600})}</div>
 <div class="abs nw" style="left:300px;top:1020px">${T(`두피스파 !`,86,'#fff',{wt:600})}</div>${hint}`});
// E8: 버터 옐로 배경 + 흰 점 + 폴라로이드 + 별
D.push({id:'E8_옐로_흰점',html:`<div class="abs" style="inset:0;background:#f7e98a"></div>${dots(6,18,'#fffbe3',40,110)}
 <div class="ctr" style="top:470px">${T('지압까지 개쩌는',112,'#3a2d21',{wt:800,sh:false,ls:-5})}${T('선유도역 두피스파',112,'#3a2d21',{wt:800,sh:false,ls:-5})}</div>
 <div class="abs" style="left:150px;top:800px;transform:rotate(-5deg);background:#fff;padding:16px 16px 56px;box-shadow:0 10px 22px #0003">${still(360,430,0,{bw:0,cap:'scalp spa',capfs:26})}</div>
 <div class="abs" style="left:500px;top:860px;transform:rotate(4deg);background:#fff;padding:16px 16px 56px;box-shadow:0 10px 22px #0003">${still(360,430,3,{bw:0,cap:'seonyudo st.',capfs:26})}</div>
 ${star(820,780,130,'#fff',12)}${star(90,1260,110,'#fff',-10)}${tape('head spa day',380,1350,-3,'#3a2d21','#fff',34)}`});

const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of D){fs.writeFileSync(`thumbs/v13/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${v.html}`);
 await p.goto('file://'+path.resolve(`thumbs/v13/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.screenshot({path:`thumbs/v13/${v.id}.png`});}
const imgs=D.map(v=>v.id+'.png');
fs.writeFileSync('thumbs/v13/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#e9e4da;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;font-family:sans-serif;width:1800px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${D.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id}</figcaption></figure>`).join('')}`);
const grid=imgs.map(i=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${i}" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v13/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 (3:4 중앙 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
for(const [n,w,h] of [['_sheet',1860,1500],['_grid',540,700]]){await p.setViewportSize({width:w,height:h});await p.goto('file://'+path.resolve(`thumbs/v13/${n}.html`));await p.waitForTimeout(600);await p.screenshot({path:`thumbs/v13/${n}.png`,fullPage:true});}
await b.close();
