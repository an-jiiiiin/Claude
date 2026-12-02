import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const ff=(n,f,w)=>`@font-face{font-family:'${n}';font-weight:${w};src:url('../../../node_modules/@fontsource/${f}/files/${f}-korean-${w}-normal.woff2')}`;
// 니즈 팔레트: 곰돌이 크림 톤
const C={cocoa:'#4a2f2a',cream:'#fff4e3',pink:'#ff7fa6',butter:'#ffd84a',red:'#e8452c',sky:'#9ad0ff'};
const css=`
${ff('Dongle','dongle',700)}${ff('Dongle','dongle',400)}${ff('Gamja','gamja-flower',400)}${ff('Pen','nanum-pen-script',400)}${ff('Mel','hi-melody',400)}${ff('Day','single-day',400)}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:Gamja}
.abs{position:absolute}
.stroke{paint-order:stroke fill;-webkit-text-stroke:var(--sw,16px) var(--sc,#4a2f2a);stroke-linejoin:round}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fffa;font:26px Gamja;letter-spacing:1px}
`;
const sparkle=(x,y,s,color='#fff',rot=0,o=1)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);opacity:${o};filter:drop-shadow(0 4px 0 #0003)" width="${s}" height="${s}" viewBox="0 0 100 100"><path d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2Z" fill="${color}" stroke="${C.cocoa}" stroke-width="4" stroke-linejoin="round"/></svg>`;
const heart=(x,y,s,color=C.pink,rot=0)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 4px 0 #0003)" width="${s}" height="${s}" viewBox="0 0 100 90"><path d="M50 85 C10 55 2 35 12 20 C24 4 44 10 50 28 C56 10 76 4 88 20 C98 35 90 55 50 85Z" fill="${color}" stroke="${C.cocoa}" stroke-width="5" stroke-linejoin="round"/></svg>`;
// 영상 첫 프레임 자리: 보케 배경(교체용)
const bg=(a,b,c)=>`<div class="abs" style="inset:0;background:linear-gradient(165deg,${a},${b} 55%,${c})"></div>
<div class="abs" style="inset:0;background:radial-gradient(circle at 25% 28%,#fff6 0,#0000 18%),radial-gradient(circle at 78% 40%,#fff4 0,#0000 15%),radial-gradient(circle at 60% 72%,#fff3 0,#0000 20%)"></div>
<div class="abs" style="inset:0;background:linear-gradient(#0003,#0000 30%,#0000 55%,#0005)"></div>`;
const hint=`<div class="hint">▼ 영상 첫 프레임이 들어갈 자리 ▼</div>`;
const tape=(l,t,w,rot,color='#ffd84a99')=>`<div class="abs" style="left:${l}px;top:${t}px;width:${w}px;height:64px;background:${color};transform:rotate(${rot}deg);box-shadow:0 3px 0 #0002"></div>`;
const label=(txt,l,t,rot=-3,bgc=C.cream,fg=C.cocoa)=>`<div class="abs" style="left:${l}px;top:${t}px;transform:rotate(${rot}deg;);background:${bgc};color:${fg};font:52px Gamja;padding:10px 30px 8px;border-radius:40px;border:4px solid ${C.cocoa};box-shadow:6px 7px 0 ${C.cocoa}">${txt}</div>`.replace('deg;)','deg)');

const D={};
// 1. 말랑 스티커: 하얀 통통 글씨 + 코코아 외곽선 + 핑크 그림자
D['1_말랑스티커']=`${bg('#e9c3b0','#c58f84','#5d3a3a')}
${label('02년생 직장인 · 7개월차',70,360,-3)}
<div class="abs" style="left:80px;top:470px;font:700 230px/0.82 Dongle;color:${C.cream};--sw:26px;text-shadow:12px 14px 0 ${C.pink}" ><span class="stroke" style="text-shadow:none">야근한</span></div>
<div class="abs stroke" style="left:70px;top:640px;font:700 400px/0.8 Dongle;color:#fff;--sw:30px;text-shadow:14px 16px 0 ${C.pink}">두피스파</div>
<div class="abs stroke" style="left:70px;top:940px;font:700 400px/0.8 Dongle;color:${C.butter};--sw:30px;text-shadow:14px 16px 0 ${C.cocoa}">갔다옴</div>
${sparkle(800,430,150,C.butter,10)}${sparkle(900,900,100,'#fff',-8)}${heart(760,1180,120)}
${hint}`;
// 2. 메모지 노트: 직장인 다이어리 + 형광펜
D['2_메모지노트']=`${bg('#cfd9c5','#9fb394','#44553e')}
<div class="abs" style="left:90px;top:400px;width:900px;height:880px;background:${C.cream};transform:rotate(-2.2deg);border-radius:10px;box-shadow:10px 14px 0 #0004;background-image:repeating-linear-gradient(#0000 0 88px,#d9c8b4 88px 91px);background-position:0 40px"></div>
${tape(380,372,300,-4)}
<div class="abs" style="left:150px;top:430px;transform:rotate(-2.2deg);width:800px;color:${C.cocoa}">
 <div style="font:70px Pen;color:#8b6b61">02년생 직장인 7개월차의 오늘</div>
 <div style="font:700 270px/0.9 Dongle;margin-top:40px;position:relative"><span style="background:linear-gradient(#0000 38%,${C.butter}cc 38% 70%,#0000 70%)">두피스파</span></div>
 <div style="font:700 270px/0.9 Dongle;color:${C.red}">다녀옴</div>
 <div style="font:64px/1.5 Pen;margin-top:20px">☑ 야근 ☑ 거북목 ☐ 두피 SOS</div>
</div>
${heart(820,1160,110,C.pink,12)}${sparkle(90,1230,100,C.butter,-10)}
${hint}`;
// 3. 버터 폭발: 시그니처 손그림 폭발의 정돈 버전
const burst=(w,h,n=13,seed=5)=>{let s=seed,r=()=>{s=(s*9301+49297)%233280;return s/233280};const cx=w/2,cy=h/2,P=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2,o=i%2==0,k=o?.97+r()*.05:.84+r()*.04;P.push([cx+Math.cos(a)*cx*k+(r()-.5)*6,cy+Math.sin(a)*cy*k+(r()-.5)*6])}return P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')+'Z'};
D['3_버터폭발']=`${bg('#f2d7a8','#d19a6e','#6d4332')}
${label('02년생 직장인',70,350,-3)}
<div class="abs" style="left:30px;top:440px;width:1020px;height:900px;transform:rotate(-3deg)">
<svg width="1020" height="900" style="filter:drop-shadow(10px 12px 0 ${C.cocoa})"><path d="${burst(1020,900)}" fill="${C.butter}" stroke="${C.cocoa}" stroke-width="9" stroke-linejoin="round"/></svg>
<div class="abs" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${C.cocoa}">
 <div style="font:700 230px/0.85 Dongle">두피스파</div>
 <div style="font:700 270px/0.85 Dongle;color:${C.red}">받고 왔더니</div>
 <div style="font:700 230px/0.85 Dongle">머리 ㅎㄷㄷ</div></div></div>
${sparkle(90,1330,130,'#fff',-8)}${sparkle(860,360,110,'#fff',12)}${heart(800,1380,120)}
${hint}`;
// 4. 메신저: 직장인 공감 대화 말풍선
D['4_메신저']=`${bg('#bcd3e8','#8aa9c9','#34486a')}
${label('02년생 직장인 7개월차',70,360,-2)}
<div class="abs" style="left:70px;top:520px;width:780px;white-space:nowrap;background:#fff;border:6px solid ${C.cocoa};border-radius:60px 60px 60px 12px;padding:30px 44px;font:80px/1.15 Gamja;color:${C.cocoa};box-shadow:8px 10px 0 ${C.cocoa}">오늘 점심 뭐 드세요?</div>
<div class="abs" style="right:60px;top:760px;width:860px;background:${C.butter};border:6px solid ${C.cocoa};border-radius:70px 70px 12px 70px;padding:20px 50px 6px;box-shadow:10px 12px 0 ${C.cocoa};text-align:left">
 <div style="font:700 215px/0.9 Dongle;white-space:nowrap;color:${C.cocoa}">저 두피스파</div>
 <div style="font:700 215px/0.9 Dongle;white-space:nowrap;color:${C.red}">예약했어요..</div></div>
<div class="abs" style="right:80px;top:1215px;font:44px Gamja;color:#fff;text-shadow:0 3px 0 #0006">읽음 1</div>
${sparkle(790,500,110,'#fff',8)}${heart(70,1130,110,C.pink,-8)}
${hint}`;
// 5. 예능 자막: 작은 캡션 박스 + 한 줄 큰 글씨 (joeykim 계열)
D['5_예능자막']=`${bg('#f0c7d2','#d58aa0','#5a3040')}
<div class="abs" style="left:0;right:0;top:420px;text-align:center"><span style="display:inline-block;background:${C.cream};border:4px solid ${C.cocoa};color:${C.cocoa};font:56px Gamja;padding:8px 30px 4px;border-radius:12px;box-shadow:6px 7px 0 ${C.cocoa}">저 지금 야근 후유증으로</span></div>
<div class="abs stroke" style="left:0;right:0;top:540px;text-align:center;font:700 360px/0.78 Dongle;color:#fff;--sw:30px;text-shadow:12px 14px 0 ${C.cocoa}">두피 SOS</div>
<div class="abs stroke" style="left:0;right:0;top:830px;text-align:center;font:700 400px/0.78 Dongle;color:${C.butter};--sw:30px;text-shadow:12px 14px 0 ${C.cocoa}">구조됨</div>
${sparkle(80,900,130,'#fff',-10)}${sparkle(860,420,110,C.butter,14)}${heart(830,1030,130)}
<div class="abs" style="left:0;right:0;top:1180px;text-align:center;font:60px Gamja;color:#fff;text-shadow:0 4px 0 ${C.cocoa}">- 02년생 직장인 니즈 -</div>
${hint}`;

const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920}});
const names=Object.keys(D);
for(const n of names){
  fs.writeFileSync(`thumbs/v2/${n}.html`,`<meta charset=utf-8><style>${css}</style>${D[n]}`);
  await p.goto('file://'+path.resolve(`thumbs/v2/${n}.html`));
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
  await p.screenshot({path:`thumbs/v2/${n}.png`});
}
// 시트 + 프로필 그리드(3:4 크롭) 미리보기
const sh=names.map(n=>`<figure><img src="${n}.png"><figcaption>${n.replace('_',' ')}</figcaption></figure>`).join('');
fs.writeFileSync('thumbs/v2/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(5,1fr);gap:18px;font-family:sans-serif;width:1800px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:20px;text-align:center;margin-top:8px}figure{margin:0}</style>${sh}`);
const grid=names.map(n=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${n}.png" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('')+`<div style="aspect-ratio:3/4;background:#ddd"></div>`;
fs.writeFileSync('thumbs/v2/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 미리보기 (3:4 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
await p.setViewportSize({width:1860,height:700});
await p.goto('file://'+path.resolve('thumbs/v2/_sheet.html'));await p.waitForTimeout(400);
await p.screenshot({path:'thumbs/v2/_sheet.png',fullPage:true});
await p.setViewportSize({width:540,height:700});
await p.goto('file://'+path.resolve('thumbs/v2/_grid.html'));await p.waitForTimeout(400);
await p.screenshot({path:'thumbs/v2/_grid.png',fullPage:true});
await b.close();
