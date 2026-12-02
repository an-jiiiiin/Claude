import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const root = path.resolve('..');
const font = (n, f, w) => `@font-face{font-family:'${n}';font-weight:${w};src:url('../../node_modules/@fontsource/${f}/files/${f}-korean-${w}-normal.woff2')}`;
const css = `
${font('Gaegu','gaegu',700)}${font('Gaegu','gaegu',400)}${font('BHS','black-han-sans',400)}${font('Jua','jua',400)}
*{box-sizing:border-box;margin:0}
.c{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Gaegu}
.ph{position:absolute;inset:0}
.hint{position:absolute;bottom:40px;left:0;right:0;text-align:center;color:#fff9;font:28px Jua}
.safe{position:absolute;left:0;right:0;top:285px;height:1350px;} /* 3:4 그리드 크롭 영역 */
.tag{position:absolute;font-family:Jua;font-size:44px;padding:8px 22px;border-radius:8px}
.burst{position:absolute}
`;
// 손그림 느낌 폭발 말풍선 path
function burst(w,h,spikes=14,seed=3){
  let s=seed,r=()=>{s=(s*9301+49297)%233280;return s/233280};
  const cx=w/2,cy=h/2,pts=[];
  for(let i=0;i<spikes*2;i++){
    const a=i/(spikes*2)*Math.PI*2, out=i%2==0;
    const k=out?(0.95+r()*0.1):(0.8+r()*0.06);
    pts.push([cx+Math.cos(a)*cx*k+(r()-.5)*8, cy+Math.sin(a)*cy*k+(r()-.5)*8]);
  }
  return pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ')+'Z';
}
function cloud(w,h){
  return `M${w*.12} ${h*.3} Q${w*.02} ${h*.1} ${w*.25} ${h*.08} Q${w*.4} ${-h*.02} ${w*.55} ${h*.07} Q${w*.8} ${-h*.02} ${w*.9} ${h*.18} Q${w*1.02} ${h*.4} ${w*.93} ${h*.62} Q${w*1.0} ${h*.9} ${w*.72} ${h*.92} Q${w*.5} ${h*1.02} ${w*.3} ${h*.92} Q${w*.02} ${h*.95} ${w*.07} ${h*.65} Q${-w*.02} ${h*.45} ${w*.12} ${h*.3}Z`;
}
const bgs = {
  warm:'linear-gradient(160deg,#c9a98a,#8c6a55 55%,#4a3a33)',
  sage:'linear-gradient(170deg,#a9b8a0,#6f8268 55%,#33422f)',
  rose:'linear-gradient(165deg,#e3b9b9,#b07f86 55%,#5a3a43)',
  dusk:'linear-gradient(170deg,#9fb0c8,#5f6f8f 55%,#2c3550)',
  cream:'linear-gradient(165deg,#f1e3c9,#cdb48d 55%,#7d6a4d)',
  mint:'linear-gradient(165deg,#bfe0d6,#7fb3a6 55%,#33605a)',
};
const card=(bg,inner)=>`<div class="c"><div class="ph" style="background:${bgs[bg]}"></div><div class="ph" style="background:radial-gradient(circle at 50% 35%,#fff3 0,#0000 55%),linear-gradient(#0000 55%,#0006)"></div>${inner}<div class="hint">▼ 영상 첫 프레임이 들어갈 자리</div></div>`;
const bubble=(top,left,w,h,html,{fill='#fff',stroke='#111',shape='burst',rot=-3}={})=>`
<div style="position:absolute;top:${top}px;left:${left}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg)">
<svg width="${w}" height="${h}" style="position:absolute;filter:drop-shadow(6px 8px 0 #0004)"><path d="${shape==='burst'?burst(w,h):cloud(w,h)}" fill="${fill}" stroke="${stroke}" stroke-width="7" stroke-linejoin="round"/></svg>
<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;flex-direction:column">${html}</div></div>`;
const R='#e8232a';
const designs={
 A_시그니처_폭발:card('warm',`
  <div class="tag" style="top:330px;left:60px;background:#fff;color:#111;border:4px solid #111;transform:rotate(-3deg)">02년생 직장인</div>
  ${bubble(420,40,1000,820,`<div style="font:700 156px/1.05 Gaegu;color:#111">두피스파</div><div style="font:700 176px/1.05 Gaegu;color:${R}">받고 왔더니</div><div style="font:700 156px/1.05 Gaegu;color:#111">머리 ㅎㄷㄷ</div>`)}
 `),
 B_리얼_라벨헤드:card('sage',`
  <div class="tag" style="top:330px;left:70px;background:#2f6fe4;color:#fff;font-size:46px">02년생 직장인</div>
  <div style="position:absolute;top:420px;left:60px;right:60px;font:400 175px/1.12 BHS;color:#e6ff5a;text-shadow:0 6px 0 #0006,0 0 24px #0005">두피스파<br>받았는데<br><span style="background:#fff;color:#111;padding:0 18px">이거 실화?</span></div>
 `),
 C_구름_말풍선:card('rose',`
  <div class="tag" style="top:330px;left:70px;background:#ffe14d;color:#111;transform:rotate(2deg)">입사 7개월차</div>
  ${bubble(430,50,980,640,`<div style="font:700 135px/1.1 Gaegu;color:#111">월급 받고</div><div style="font:700 176px/1.05 Gaegu;color:${R}">두피스파</div><div style="font:700 135px/1.1 Gaegu;color:#111">질렀다</div>`,{shape:'cloud',rot:2})}
 `),
 D_POV_상황극:card('cream',`
  <div style="position:absolute;top:360px;left:90px;right:90px;background:#fffef6;border-radius:10px;padding:28px 34px;font:44px/1.4 Jua;color:#222;box-shadow:0 8px 0 #0003;text-align:center">POV : 야근하다 머리 가려워서<br>눈 뜨자마자 두피스파 예약한 직장인</div>
  <div style="position:absolute;top:760px;left:0;right:0;text-align:center;font:400 190px/1.1 BHS;color:#fff;text-shadow:0 7px 0 #0007">두피<span style="color:#ff5a7a">SOS</span><br>구조됨</div>
 `),
 E_시리즈_Ep:card('dusk',`
  <div class="tag" style="top:330px;left:70px;background:#fff;color:#111;border:4px solid #111">02년생 직장인의</div>
  <div style="position:absolute;top:420px;left:60px;font:700 197px/1.05 Gaegu;color:#fff;text-shadow:6px 8px 0 #111">월급 탕진<br><span style="color:#ffe14d">기록</span></div>
  ${bubble(1000,590,430,400,`<div style="font:700 72px/1 Gaegu;color:#111">Ep.1</div><div style="font:700 83px/1.05 Gaegu;color:${R}">두피스파</div>`,{rot:6})}
 `),
 F_결과먼저_질문형:card('mint',`
  <div class="tag" style="top:330px;left:70px;background:#fff;color:#111;border:4px solid #111">7개월차 직장인</div>
  ${bubble(430,60,960,760,`<div style="font:700 124px/1.1 Gaegu;color:#111">두피스파<br>이 돈 주고<br>받는 거 맞아?</div><div style="font:700 124px/1.1 Gaegu;color:${R}">솔직후기</div>`,{rot:-2})}
 `),
};
const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920}});
const names=Object.keys(designs);
for(const n of names){
  fs.writeFileSync(`thumbs/${n}.html`,`<meta charset=utf-8><style>${css}</style>${designs[n]}`);await p.goto('file://'+path.resolve(`thumbs/${n}.html`));await p.evaluate(()=>document.fonts.ready);
  await p.waitForTimeout(400);
  await p.screenshot({path:`thumbs/${n}.png`});
}
await b.close();
