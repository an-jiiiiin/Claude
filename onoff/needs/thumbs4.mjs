import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../node_modules';
const links=[300,400,500].map(w=>`<link rel="stylesheet" href="${NM}/@fontsource/noto-sans-kr/${w}.css">`).join('');
const css=`*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:'Noto Sans KR'}.abs{position:absolute}.nw{white-space:nowrap}
.hint{position:absolute;bottom:34px;left:0;right:0;text-align:center;color:#fff9;font:500 26px 'Noto Sans KR'}`;
const bg=(a,b,sx,sy,sw)=>`<div class="abs" style="inset:0;background:linear-gradient(170deg,${a},${b})"></div><div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,#fff5 0,#0000 22%)"></div>
<svg class="abs" style="left:${sx}px;top:${sy}px;filter:blur(7px);opacity:.7" width="${sw}" height="${sw*1.5}" viewBox="0 0 400 600"><ellipse cx="200" cy="150" rx="100" ry="125" fill="#2a201d"/><path d="M40 600 C40 400 90 310 200 290 C310 310 360 400 360 600Z" fill="#6b5f63"/></svg>
<div class="abs" style="inset:0;background:linear-gradient(#0000 60%,#0004)"></div><div class="hint">▼ 영상 첫 프레임 자리 ▼</div>`;
// 한 줄 렌더: 글자 수에 맞춰 자동 크기, 강조 구간 {..}는 흰 박스 + 검정 글씨
const fit=t=>{const n=[...t.replace(/[{}]/g,'')].length;return Math.min(170,Math.floor(900/(n*0.69)))};
const line=(t,top,indent,fs)=>{
  const html=t.replace(/\{(.+?)\}/g,'<span style="display:inline-block;line-height:1.02;background:#fff;color:#111;padding:0 14px;text-shadow:none">$1</span>');
  return `<div class="abs nw" style="left:${70+indent}px;top:${top}px;transform:scaleX(.8);transform-origin:left top;font:400 ${fs}px/1.12 'Noto Sans KR';letter-spacing:-5px;color:#f6f1a6;text-shadow:0 3px 14px #0006,0 0 3px #0003">${html}</div>`;
};
const V=[
 {id:'1_호기심',type:'호기심',l1:'두피스파',l2:'받고 알았다',label:'02년생 직장인 7개월차',mini:'매일 감는데도;;',top:480,bgc:['#a9b9c9','#6f7d86'],sil:[470,1000,450]},
 {id:'2_직장인공감',type:'직장인 공감',l1:'7개월 일했더니',l2:'두피가 {이렇게} 됨',label:'02년생 직장인',mini:'두피스파 후기',top:520,bgc:['#c9bdb0','#8d7f75'],sil:[440,1020,470]},
 {id:'3_질문형',type:'질문형',l1:'두피스파',l2:'진짜 필요함?',label:'7개월차 직장인',mini:'받아보고 솔직하게 말함',top:430,bgc:['#b7c4b0','#74866f'],sil:[480,960,440]},
 {id:'4_정보형',type:'정보형',l1:'두피스파 가기 전',l2:'이건 {알고 가요}',label:'02년생 직장인 7개월차',mini:'나만 몰랐던 것;;',top:560,bgc:['#d0b9c3','#946f7d'],sil:[430,1040,480]},
 {id:'5_퇴근후',type:'상황',l1:'퇴근하고',l2:'두피스파 간 이유',label:'02년생 직장인 7개월차',mini:'어제 다녀옴',top:500,bgc:['#9fb0c8','#5f6f8f'],sil:[460,990,460]},
 {id:'6_반전',type:'반전',l1:'머리 매일 감는데',l2:'두피스파 가보니',label:'7개월차 직장인',mini:'이건 좀 놀람;;',top:450,bgc:['#c7c0a8','#857d62'],sil:[470,980,450]},
 {id:'7_결과먼저',type:'결과 먼저',l1:'두피스파 받고',l2:'{제일 먼저} 한 일',label:'02년생 직장인',mini:'영상 끝까지 보면 나옴',top:540,bgc:['#d9c0b4','#9a7566'],sil:[450,1030,470]},
 {id:'8_솔직',type:'솔직 후기',l1:'두피스파',l2:'솔직히 말할게요',label:'02년생 직장인 7개월차',mini:'느낀 그대로 말함',top:500,bgc:['#a8c0bd','#648480'],sil:[470,1000,450],flag:'협찬 여부 확인 필요'},
];
const html=v=>{const f1=fit(v.l1),f2=fit(v.l2),lh=Math.round(Math.max(f1,f2)*1.12);const mt=v.top+lh*2+30;
return `${bg(...v.bgc,...v.sil)}
<div class="abs nw" style="left:70px;top:${v.top-90}px;background:#8fd6f0;color:#111;font:500 44px 'Noto Sans KR';padding:6px 18px;letter-spacing:-1px">${v.label}</div>
${line(v.l1,v.top,0,f1)}${line(v.l2,v.top+lh,60,f2)}
<div class="abs nw" style="left:430px;top:${mt}px;background:#fff;color:#111;font:500 44px 'Noto Sans KR';padding:6px 20px;letter-spacing:-1px">${v.mini}</div>`};
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const v of V){fs.writeFileSync(`thumbs/v4/${v.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${html(v)}`);
 await p.goto('file://'+path.resolve(`thumbs/v4/${v.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.screenshot({path:`thumbs/v4/${v.id}.png`});}
const sh=V.map(v=>`<figure><img src="${v.id}.png"><figcaption>${v.id.replace('_',' ')}</figcaption></figure>`).join('');
fs.writeFileSync('thumbs/v4/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:30px;background:#f4f1ec;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;font-family:sans-serif;width:1800px}img{width:100%;border-radius:12px;display:block}figcaption{font-size:22px;text-align:center;margin-top:8px}figure{margin:0}</style>${sh}`);
const grid=V.map(v=>`<div style="aspect-ratio:3/4;overflow:hidden;background:#222"><img src="${v.id}.png" style="width:100%;margin-top:-12.5%;display:block"></div>`).join('');
fs.writeFileSync('thumbs/v4/_grid.html',`<meta charset=utf-8><body style="margin:0;background:#fff;width:540px"><div style="padding:14px 12px;font:bold 22px sans-serif">프로필 그리드 미리보기 (3:4 크롭)</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${grid}</div>`);
await p.setViewportSize({width:1860,height:1500});await p.goto('file://'+path.resolve('thumbs/v4/_sheet.html'));await p.waitForTimeout(400);await p.screenshot({path:'thumbs/v4/_sheet.png',fullPage:true});
await p.setViewportSize({width:540,height:700});await p.goto('file://'+path.resolve('thumbs/v4/_grid.html'));await p.waitForTimeout(400);await p.screenshot({path:'thumbs/v4/_grid.png',fullPage:true});
await b.close();
