import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const NM='../../../../node_modules';
const links=[`${NM}/@fontsource/nanum-myeongjo/800.css`,`${NM}/@fontsource/nanum-pen-script/400.css`,`${NM}/pretendard/dist/web/static/Pretendard-Medium.css`,`${NM}/pretendard/dist/web/static/Pretendard-SemiBold.css`,`${NM}/pretendard/dist/web/static/Pretendard-Bold.css`].map(h=>`<link rel=stylesheet href="${h}">`).join('');
const css=`*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#141414;font-family:'Pretendard',sans-serif;color:#fff}
.abs{position:absolute}.nw{white-space:nowrap}
.glass{position:absolute;background:linear-gradient(135deg,rgba(255,255,255,.46),rgba(255,255,255,.14));backdrop-filter:blur(12px) saturate(1.6);-webkit-backdrop-filter:blur(12px) saturate(1.6);border:1.3px solid rgba(255,255,255,.62);box-shadow:0 5px 14px rgba(20,30,100,.28),inset 0 1.5px 1px rgba(255,255,255,.85),inset 0 -7px 10px rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,60,.25)}
.win{position:absolute;background:#fff;color:#222;border-radius:12px;box-shadow:0 8px 22px rgba(10,20,80,.3);overflow:hidden}
.dots i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}`;
// ---- 아이콘 ----
const ic={
 sparkle:c=>`<svg width="60%" height="60%" viewBox="0 0 100 100"><path d="M50 2 C54 34 66 46 98 50 C66 54 54 66 50 98 C46 66 34 54 2 50 C34 46 46 34 50 2Z" fill="${c}"/></svg>`,
 swap:c=>`<svg width="56%" height="56%" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h15M16 4l4 4-4 4M20 16H5M8 12l-4 4 4 4"/></svg>`,
 note:c=>`<svg width="54%" height="54%" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`,
 copy:c=>`<svg width="54%" height="54%" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>`,
 person:c=>`<svg width="62%" height="62%" viewBox="0 0 24 24" fill="${c}"><circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c.6-4.4 4.2-7 8.5-7s7.9 2.6 8.5 7z"/></svg>`,
 heart:c=>`<svg width="56%" height="56%" viewBox="0 0 24 24" fill="${c}"><path d="M12 21C4 14.5 2.5 10.5 4 7.5 5.7 4.3 10 4.5 12 8c2-3.5 6.3-3.7 8-.5 1.5 3-.0 7-8 13.5z"/></svg>`,
};
// ---- 스펙 (357x640 좌표계) ----
const L=[
 {id:'A_프로필_블루',bg:'blue',items:[
  {t:'box',x:28,y:48,w:52,h:52,r:14,icon:'sparkle'},{t:'box',x:205,y:62,w:112,h:34,r:17,label:'02년생'},
  {t:'box',x:28,y:140,w:136,h:34,r:17,label:'직장인 7개월차'},{t:'circle',x:272,y:134,w:46,icon:'heart'},
  {t:'text',x:16,y:292,label:'안녕, 나는 니즈',fs:44,caret:true},
  {t:'box',x:60,y:392,w:178,h:34,r:17,label:'일상 · 회사 · 뷰티'},
  {t:'circle',x:22,y:452,w:54,icon:'swap'},{t:'circle',x:268,y:446,w:44,icon:'note'},
  {t:'box',x:40,y:545,w:200,h:40,r:20,label:'릴스로 기록 중'},{t:'circle',x:286,y:552,w:40,icon:'copy'}]},
 {id:'B_명함_핑크',bg:'pink',items:[
  {t:'box',x:20,y:36,w:317,h:176,r:26,label:''},
  {t:'circle',x:42,y:62,w:70,icon:'person'},{t:'text',x:128,y:70,label:'니즈',fs:34},{t:'text',x:128,y:122,label:'02년생 · 직장인 7개월차',fs:15,pen:false},
  {t:'box',x:20,y:236,w:96,h:38,r:19,label:'일상'},{t:'box',x:130,y:236,w:96,h:38,r:19,label:'회사'},{t:'box',x:240,y:236,w:96,h:38,r:19,label:'뷰티'},
  {t:'box',x:20,y:300,w:317,h:104,r:24,label:'릴스로 기록 중',icon:'sparkle',fs:22},
  {t:'box',x:20,y:428,w:150,h:84,r:22,label:'직장인'},{t:'box',x:187,y:428,w:150,h:84,r:22,label:'02년생'},
  {t:'dock',x:22,y:556,n:6}]},
 {id:'C_창_스티키',bg:'sky',items:[
  {t:'win',x:22,y:26,w:313,h:196,title:'소개',lines:['니즈','02년생 직장인 7개월차','일상, 회사, 뷰티를','릴스로 기록합니다']},
  {t:'win2',x:66,y:196,w:291,h:172,rows:['일상','회사','뷰티']},
  {t:'note',x:130,y:380,w:70,h:70},{t:'box',x:90,y:470,w:176,h:38,r:19,label:'나한테 궁금한 거?',yellow:true},
  {t:'dock',x:22,y:556,n:7}]},
 {id:'D_채팅_웜',bg:'warm',items:[
  {t:'bubble',x:24,y:56,side:'l',label:'안녕하세요?'},{t:'bubble',x:150,y:124,side:'r',label:'나는 니즈예요'},
  {t:'bubble',x:70,y:192,side:'r',label:'02년생 직장인 7개월차'},{t:'bubble',x:24,y:270,side:'l',label:'뭐 하는 계정이에요?'},
  {t:'bubble',x:50,y:344,side:'r',label:'일상 + 회사 + 뷰티 릴스'},
  {t:'box',x:22,y:548,w:313,h:44,r:22,label:'메시지 입력...',dim:true}]},
];
// ---- 배경 3D 튜브 ----
const BG={
 blue:{base:'#4f7fe6',tubes:[['#a9d0ff','#3a63d8',-30,-120,150,1500,-14],['#8ebcff','#3057cf',140,-100,170,1500,-14],['#b9d9ff','#4a74e4',290,-140,150,1500,-14],['#9cc7ff','#3862d6',440,-120,160,1500,-14]]},
 pink:{base:'#f3a9d0',tubes:[['#ffe0f0','#e17db5',-40,-100,170,1500,12],['#f2d1ff','#c98ae6',130,-140,160,1500,12],['#ffd0e6','#e784bb',300,-100,170,1500,12],['#e6d0ff','#b87ee0',460,-140,150,1500,12]]},
 sky:{base:'#3d7ff0',tubes:[['#c2a9ff','#5b6ff0',-20,-60,130,900,0],['#7fc4ff','#2f72e8',110,-60,130,900,0],['#ffc9f0','#a77cff',240,-60,130,900,0],['#7fd0ff','#2f6fe0',370,-60,130,900,0]],arch:true},
 warm:{base:'#ff9a62',tubes:[['#ffe7a3','#ff8f5a',-30,-120,160,1500,-16],['#ffd08a','#ff7f4a',130,-100,170,1500,-16],['#fff0b8','#ff9a5c',300,-140,150,1500,-16],['#ffd9a0','#ff7a47',450,-100,160,1500,-16]]},
};
const bgHtml=(k)=>{const b=BG[k];return `<div class="abs" style="inset:0;background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.35),transparent 55%),${b.base}"></div>`+b.tubes.map(([c1,c2,x,y,w,h,r])=>`<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${w/2}px;transform:rotate(${r}deg);background:linear-gradient(100deg,${c1},${c2});box-shadow:inset -18px -10px 34px rgba(0,0,40,.22),inset 14px 8px 26px rgba(255,255,255,.55)"></div>`).join('')};
// ---- 유리 렌더 ----
const glassItem=(it,k)=>{const wb=(t)=>t;
 if(it.t==='box')return `<div class="glass" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.h}px;border-radius:${it.r}px;font-size:${it.fs||15}px;${it.yellow?'background:linear-gradient(135deg,rgba(255,236,150,.85),rgba(255,214,90,.55));color:#6a4a00;text-shadow:none;':''}${it.dim?'opacity:.8;justify-content:flex-start;padding-left:18px;font-weight:500;':''}">${it.icon?`<span style="width:${(it.fs||15)*1.2}px;height:${(it.fs||15)*1.2}px;margin-right:8px;display:inline-flex">${ic[it.icon]('#fff')}</span>`:''}${it.label||''}</div>`;
 if(it.t==='circle')return `<div class="glass" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.w}px;border-radius:50%">${ic[it.icon]('#fff')}</div>`;
 if(it.t==='text')return `<div class="abs nw" style="left:${it.x}px;top:${it.y}px;font:700 ${it.fs}px/1.1 'Pretendard';letter-spacing:${it.fs>30?-2.5:-.3}px;color:#fff;text-shadow:0 2px 10px rgba(0,0,60,.22)">${it.label}${it.caret?'<span style="display:inline-block;width:2.5px;height:'+it.fs*.95+'px;background:#fff;margin-left:4px;vertical-align:-4px"></span>':''}</div>`;
 if(it.t==='dock'){const n=it.n,w=313,g=8,s=(w-g*(n-1)-20)/n;return `<div class="glass" style="left:${it.x}px;top:${it.y}px;width:${w}px;height:${s+20}px;border-radius:24px;justify-content:flex-start;padding:0 10px;gap:${g}px">${Array.from({length:n},(_,i)=>`<div style="width:${s}px;height:${s}px;border-radius:${s*.26}px;background:linear-gradient(135deg,${['#fff','#ffd1e6','#c9e4ff','#fff3b0','#d5ffd9','#e8d1ff','#ffe0c9'][i%7]},rgba(255,255,255,.55));box-shadow:0 2px 5px rgba(0,0,60,.25)"></div>`).join('')}</div>`}
 if(it.t==='win')return `<div class="win" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.h}px"><div style="padding:9px 12px;background:#f3f3f6;border-bottom:1px solid #e4e4ea" class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span style="font:600 12px Pretendard;color:#777;margin-left:8px">${it.title}</span></div><div style="padding:12px 16px;font:500 15px/1.5 Pretendard"><div style="font:700 22px Pretendard;margin-bottom:4px">${it.lines[0]}</div>${it.lines.slice(1).map(l=>`<div>${l}</div>`).join('')}</div></div>`;
 if(it.t==='win2')return `<div class="win" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.h}px"><div style="padding:12px 16px">${it.rows.map((r,i)=>`<div style="display:flex;align-items:center;margin-bottom:10px"><div style="width:5px;height:34px;border-radius:3px;background:${['#5aa0ff','#8fd36b','#ff8fc2'][i]};margin-right:12px"></div><div style="flex:1;background:${['#e4f0ff','#e8f7de','#ffe4f1'][i]};border-radius:8px;padding:8px 12px;font:600 15px Pretendard">${r}</div></div>`).join('')}</div></div>`;
 if(it.t==='note')return `<div class="abs" style="left:${it.x}px;top:${it.y}px;width:${it.w}px;height:${it.h}px;background:linear-gradient(160deg,#ffe98a,#ffc83a);box-shadow:0 6px 12px rgba(0,0,0,.25);clip-path:polygon(0 0,100% 0,100% 82%,82% 100%,0 100%)"></div>`;
 if(it.t==='bubble'){const r=it.side==='r';return `<div class="abs nw" style="left:${it.x}px;top:${it.y}px;${r?'background:linear-gradient(#4aa0ff,#1f7bf2);color:#fff;':'background:rgba(235,235,240,.9);color:#222;'}border-radius:20px;padding:9px 16px;font:600 16px Pretendard;box-shadow:0 4px 10px rgba(0,0,60,.22)">${it.label}</div>`}
 return '';};
// ---- 손그림 렌더 ----
const sk=(it)=>{const S='stroke="#1a1a1a" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"';const pen=(x,y,t,fs)=>`<text x="${x}" y="${y}" font-family="Nanum Pen Script" font-size="${fs}" fill="#1a1a1a">${t}</text>`;
 if(it.t==='box'&&!it.label&&!it.icon)return `<rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="${it.r}" ${S}/>`;
 if(it.t==='box')return `<rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="${it.r}" ${S}/>${it.icon&&!it.label?'<circle cx="'+(it.x+it.w/2)+'" cy="'+(it.y+it.h/2)+'" r="8" '+S+'/>':pen(it.x+(it.w)/2-(it.label.length*(it.fs?9:6.5)),it.y+it.h/2+(it.fs?8:6),it.label,it.fs?32:22)}`;
 if(it.t==='circle')return `<circle cx="${it.x+it.w/2}" cy="${it.x?it.y+it.w/2:0}" r="${it.w/2}" ${S}/><circle cx="${it.x+it.w/2}" cy="${it.y+it.w/2}" r="${it.w/7}" ${S}/>`;
 if(it.t==='text')return pen(it.x,it.y+it.fs*.8,it.label+(it.caret?'|':''),it.fs*(it.pen===false?1.0:1.12));
 if(it.t==='dock'){const n=it.n,w=313,g=8,s=(w-g*(n-1)-20)/n;return `<rect x="${it.x}" y="${it.y}" width="${w}" height="${s+20}" rx="22" ${S}/>`+Array.from({length:n},(_,i)=>`<rect x="${it.x+10+i*(s+g)}" y="${it.y+10}" width="${s}" height="${s}" rx="${s*.26}" ${S}/>`).join('')}
 if(it.t==='win'||it.t==='win2'){const h=it.h;return `<rect x="${it.x}" y="${it.y}" width="${it.w}" height="${h}" rx="8" ${S}/><circle cx="${it.x+12}" cy="${it.y+12}" r="3" ${S}/><circle cx="${it.x+24}" cy="${it.y+12}" r="3" ${S}/><circle cx="${it.x+36}" cy="${it.y+12}" r="3" ${S}/>`+(it.t==='win'?[0,1,2,3].map(i=>`<path d="M${it.x+16} ${it.y+(i?52:44)+i*26} q 20 -8 40 0 t 40 0 t 40 0 t ${i?60:30} 0" ${S}/>`).join(''):it.rows.map((r,i)=>`<rect x="${it.x+16}" y="${it.y+22+i*44}" width="${it.w-36}" height="32" rx="7" ${S}/>`).join(''))}
 if(it.t==='note')return `<path d="M${it.x} ${it.y} h${it.w} v${it.h*.8} l-${it.w*.18} ${it.h*.2} h-${it.w*.82}z" ${S}/><path d="M${it.x+it.w*.82} ${it.y+it.h*.8} v${it.h*.2}" ${S}/>`;
 if(it.t==='bubble'){const w=it.label.length*19+30,r=it.side==="r";return `<rect x="${it.x}" y="${it.y}" width="${w}" height="34" rx="17" ${S}/>`+pen(it.x+14,it.y+25,it.label,24)}
 return '';};
const sparkle=`<svg width="64" height="64" viewBox="0 0 100 100"><g stroke="#ff7a45" stroke-width="7" stroke-linecap="round">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x1=50+Math.cos(a)*14,y1=50+Math.sin(a)*14,x2=50+Math.cos(a)*46,y2=50+Math.sin(a)*46;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`}).join('')}</g></svg>`;
const frame=(L)=>`
<div class="abs nw" style="left:520px;top:372px;display:flex;align-items:center;gap:10px">${sparkle}<span style="font:800 78px 'Nanum Myeongjo';letter-spacing:-3px">니즈</span></div>
<div class="abs nw" style="left:60px;top:712px;font:800 64px 'Nanum Myeongjo';letter-spacing:-3px">손그림</div>
<div class="abs" style="left:28px;top:810px;width:357px;height:633px;background:#f5f2ea;box-shadow:0 6px 18px rgba(0,0,0,.35);overflow:hidden"><svg width="357" height="640" viewBox="0 0 357 640"><defs><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3"/></filter></defs><g filter="url(#rough)">${L.items.map(sk).join('')}</g></svg></div>
<div class="abs" style="left:420px;top:490px;width:626px;height:1122px;overflow:hidden;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,.45)"><div class="abs" style="left:0;top:0;width:357px;height:640px;transform:scale(1.7535);transform-origin:0 0;overflow:hidden">${bgHtml(L.bg)}${L.items.map(i=>glassItem(i,L.bg)).join('')}</div></div>
<div class="abs nw" style="left:0;right:0;top:1668px;text-align:center;font:800 64px 'Nanum Myeongjo';letter-spacing:-3px;color:#f2f2f2">02년생 직장인 <span style="background:linear-gradient(90deg,#f4a6c3,#ffd1dc);-webkit-background-clip:text;color:transparent">니즈</span>를 소개해요</div>`;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const l of L){fs.writeFileSync(`intro/v1/${l.id}.html`,`<meta charset=utf-8>${links}<style>${css}</style>${frame(l)}`);
 await p.goto('file://'+path.resolve(`intro/v1/${l.id}.html`));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.screenshot({path:`intro/v1/${l.id}.png`});}
fs.writeFileSync('intro/v1/_sheet.html',`<meta charset=utf-8><style>body{margin:0;padding:24px;background:#2a2a2a;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;font-family:sans-serif;width:1700px}img{width:100%;border-radius:10px;display:block}figcaption{color:#ddd;font-size:20px;text-align:center;margin-top:8px}figure{margin:0}</style>${L.map(l=>`<figure><img src="${l.id}.png"><figcaption>${l.id}</figcaption></figure>`).join('')}`);
await p.setViewportSize({width:1750,height:1000});await p.goto('file://'+path.resolve('intro/v1/_sheet.html'));await p.waitForTimeout(600);await p.screenshot({path:'intro/v1/_sheet.png',fullPage:true});
await b.close();
