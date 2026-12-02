import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../node_modules';
const links=[`${NM}/@fontsource/noto-sans-kr/300.css`,`${NM}/@fontsource/noto-sans-kr/500.css`,`${NM}/@fontsource/noto-sans-kr/900.css`,`${NM}/@fontsource/gowun-dodum/400.css`]
 .map(h=>`<link rel="stylesheet" href="${h}">`).join('');
const css=`
@font-face{font-family:BHS;src:url('${NM}/@fontsource/black-han-sans/files/black-han-sans-korean-400-normal.woff2')}
@font-face{font-family:Gamja;src:url('${NM}/@fontsource/gamja-flower/files/gamja-flower-korean-400-normal.woff2')}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Noto Sans KR'}
.abs{position:absolute}
.ctr{position:absolute;left:0;right:0;text-align:center}
.sx{display:inline-block;transform-origin:left center;white-space:nowrap}
.ctr{white-space:nowrap}
.stroke{paint-order:stroke fill;stroke-linejoin:round}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Noto Sans KR'}
.emo{font-family:'Noto Color Emoji'}
`;
const star=(x,y,s,rot=0)=>`<svg class="abs" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg);filter:drop-shadow(0 3px 5px #0004)" width="${s}" height="${s}" viewBox="0 0 100 100"><polygon points="50,6 62,38 96,38 68,58 79,92 50,71 21,92 32,58 4,38 38,38" fill="#fff59a" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>`;
// 영상 자리 표시: 배경 + 머리 뒷모습 실루엣(레이아웃 확인용)
const bg=(a,b,sil)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div>
<div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff5 0,#0000 22%)"></div>
${sil?`<svg class="abs" style="left:${sil[0]}px;top:${sil[1]}px;filter:blur(7px);opacity:.7" width="${sil[2]}" height="${sil[2]*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>`:''}
<div class="abs" style="inset:0;background:linear-gradient(#0000 60%,#0004)"></div>
<div class="hint">▼ 영상 첫 프레임 자리 ▼</div>`;
const D={};
// ① neodinyeojin '폰케이스 코디3' 구조: 피사체 위 / 제목 중앙(블록체 흰색+하늘색 외곽) / 흰 박스 부제 / 별 스티커 + 이모지
D['1_블록제목형']=`${bg('#c9c2cf','#8d8794',[300,330,480])}
<div class="ctr" style="top:900px"><span class="sx stroke" style="font:400 255px/1 BHS;color:#fff;-webkit-text-stroke:16px #c4e4ff;transform:scaleX(.9) translateX(0);transform-origin:center;text-shadow:0 10px 24px #5a7ea899">두피스파</span></div>
<div class="ctr" style="top:1150px"><span class="stroke" style="font:400 150px/1 BHS;color:#fff;-webkit-text-stroke:12px #c4e4ff;text-shadow:0 8px 20px #5a7ea899">직장인 후기</span></div>
<div class="ctr" style="top:1345px"><span style="background:#fff;color:#111;font:500 38px 'Noto Sans KR';padding:6px 16px;letter-spacing:-1px">야근 7개월차 직장인의 두피 구조 후기☆</span></div>
${star(110,820,110,-8)}${star(860,1230,100,10)}
<div class="abs emo" style="left:760px;top:790px;font-size:130px;transform:rotate(12deg);filter:drop-shadow(0 4px 6px #0004)">💆</div>`;
// ② neodinyeojin '아우터별 겨울코디3' 구조: 분홍 라벨 → 한 줄 제목(흰색+연보라 외곽) → 하단 컷아웃 스티커, 민트 손글씨 스티커
D['2_라벨한줄형']=`${bg('#d9c7b0','#a38d78',[330,260,420])}
<div class="ctr" style="top:1005px"><span style="background:#f8c8dc;color:#222;font:500 38px 'Noto Sans KR';padding:8px 22px;letter-spacing:-1px">야근하는 직장인의 두피 구조작전.・°</span></div>
<div class="ctr" style="top:1085px"><span class="stroke" style="font:400 118px/1.2 'Gowun Dodum';color:#fff;-webkit-text-stroke:12px #d9c0f0;text-shadow:0 8px 18px #6a4f8c88">두피스파 솔직후기</span></div>
<div class="abs" style="left:690px;top:640px;white-space:nowrap;font:400 100px/1 Gamja;color:#8ff0c4;transform:rotate(-11deg);text-shadow:0 4px 10px #0007">후기 공개!</div>
<div class="abs emo" style="left:200px;top:1330px;font-size:190px;filter:drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 12px 14px #0005);transform:rotate(-6deg)">🧖‍♀️</div>
<div class="abs emo" style="left:470px;top:1370px;font-size:190px;filter:drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 12px 14px #0005)">🧴</div>
<div class="abs emo" style="left:730px;top:1330px;font-size:190px;filter:drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 12px 14px #0005);transform:rotate(8deg)">✨</div>`;
// ③ won__up 구조: 좌측 정렬 하늘색 라벨 → 연노랑 얇은 장평 헤드라인 2줄(들여쓰기) → 우하단 흰 미니박스
D['3_좌측헤드형']=`${bg('#a9b9c9','#6f7d86',[460,980,460])}
<div class="abs" style="left:70px;top:420px;background:#8fd6f0;color:#111;font:500 44px 'Noto Sans KR';padding:6px 18px;letter-spacing:-1px">02년생 직장인 7개월차</div>
<div class="abs" style="left:70px;top:510px;color:#f6f1a6;text-shadow:0 3px 14px #0006,0 0 3px #0003"><div class="sx" style="font:400 160px/1.12 'Noto Sans KR';transform:scaleX(.8);letter-spacing:-5px">두피스파 갔다가</div><br><div class="sx" style="font:400 160px/1.12 'Noto Sans KR';transform:scaleX(.8);letter-spacing:-5px;margin-left:60px">정신 놓고 왔어요</div></div>
<div class="abs" style="left:400px;top:880px;white-space:nowrap;background:#fff;color:#111;font:500 44px 'Noto Sans KR';padding:6px 20px;letter-spacing:-1px">퇴근하고 바로 갔음;;</div>`;
// ④ jurnistory 구조: 중앙 정렬 시리즈 로고(녹색 극장평 헤드) + 크레용 지구 + 흰색 Ep. 소제목
D['4_시리즈로고형']=`${bg('#4a403b','#1f1a18')}
<svg class="abs" style="left:250px;top:700px" width="580" height="580" viewBox="0 0 580 580"><defs><filter id="cr"><feTurbulence baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -2.2 1.5"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
<circle cx="290" cy="290" r="270" fill="#87b7dc"/><path d="M90 200 C140 130 230 120 260 180 C240 260 150 300 110 260Z M330 110 C420 90 500 160 480 250 C440 270 380 230 350 180Z M300 360 C380 330 460 380 430 470 C380 520 300 480 290 420Z" fill="#4e9a45"/></svg>
<div class="ctr" style="top:290px"><div style="font:900 235px/0.98 'Noto Sans KR';color:#58bf4a;letter-spacing:-12px;transform:scaleX(.56);text-shadow:0 4px 0 #0003">직장인<br>두피 구조</div></div>
<div class="ctr" style="top:830px"><div style="font:900 190px/1 'Noto Sans KR';color:#58bf4a;letter-spacing:-8px;transform:scaleX(.62)">Project</div></div>
<div class="ctr" style="top:1330px"><div style="font:500 130px/1 'Noto Sans KR';color:#fff;letter-spacing:-6px;transform:scaleX(.7);text-shadow:0 4px 12px #0007">Ep.1 두피스파 Day</div></div>
`;
// ⑤ joeykim 구조: 작은 캡션 → 흰색 장평 헤드라인 + 민트 강조 줄 (피사체 아래쪽 중앙정렬)
D['5_캡션헤드형']=`${bg('#e3c4bd','#a98079',[330,200,420])}
<div class="ctr" style="top:1040px"><span style="font:500 42px 'Noto Sans KR';color:#fff;text-shadow:0 2px 8px #0008;letter-spacing:-1px">02년생 직장인 7개월차 · 저 지금</span></div>
<div class="abs" style="left:50%;top:1100px;transform:translateX(-50%) scaleX(.82);white-space:nowrap;font:500 165px/1.1 'Noto Sans KR';color:#fff;letter-spacing:-6px;text-shadow:0 5px 18px #0008">두피스파 받았는데</div>
<div class="abs" style="left:50%;top:1290px;transform:translateX(-50%) scaleX(.82);white-space:nowrap;font:500 165px/1.1 'Noto Sans KR';color:#8ff0c4;letter-spacing:-6px;text-shadow:0 5px 18px #0008">이 정도였어..?</div>`;

const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920}});
const names=Object.keys(D);
for(const n of names){
  fs.writeFileSync(`thumbs/v3/${n}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${D[n]}`);
  await p.goto('file://'+path.resolve(`thumbs/v3/${n}.html`));
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
  await p.screenshot({path:`thumbs/v3/${n}.png`});
}
const sh=names.map(n=>`<figure><img src="${n}.png"><figcaption>${n.replace('_',' ')}</figcaption></figure>`).join('');
fs.writeFileSync('thumbs/v3/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(5,1fr);gap:18px;font-family:sans-serif;width:1800px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:20px;text-align:center;margin-top:8px}figure{margin:0}</style>${sh}`);
const grid=names.map(n=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${n}.png" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('')+`<div style="aspect-ratio:3/4;background:#ddd"></div>`;
fs.writeFileSync('thumbs/v3/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 미리보기 (3:4 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
await p.setViewportSize({width:1860,height:700});
await p.goto('file://'+path.resolve('thumbs/v3/_sheet.html'));await p.waitForTimeout(400);
await p.screenshot({path:'thumbs/v3/_sheet.png',fullPage:true});
await p.setViewportSize({width:540,height:700});
await p.goto('file://'+path.resolve('thumbs/v3/_grid.html'));await p.waitForTimeout(400);
await p.screenshot({path:'thumbs/v3/_grid.png',fullPage:true});
await b.close();
