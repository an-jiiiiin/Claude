"""Assemble index.html from posts/posts.json + cardnews/png (일리의 잡학다식 베이킹 시리즈 5편 원고 작업 페이지)."""
import html
import json
from pathlib import Path

ROOT = Path(__file__).parent
posts = json.loads((ROOT / "posts" / "posts.json").read_text(encoding="utf-8"))
META = {  # slug -> (탭 번호, 탭 제목, 카드 접두어)
    "goldbread": ("1편", "골드오븐 · 골드발효기", "gb"),
    "oven-vs-proofer": ("2편", "오븐 vs 발효기 차이", "ov"),
    "oven-compare": ("3편", "업소용 오븐 4종 비교", "cm"),
    "why-proofer": ("4편", "발효기 · 소금빵", "pf"),
    "stollen": ("5편", "슈톨렌 만들기", "st"),
    "meringue-roll": ("6편", "머랭롤 만들기", "mr"),
}
tabs, panels, data = [], [], {}
for i, p in enumerate(posts):
    n, tname, pre = META[p["slug"]]
    ep = p["slug"]
    caps = [cap for _, cap in p["images"]]
    cards = "".join(
        f'<figure class="cn"><img src="cardnews/png/{pre}-{k}.png" alt="카드뉴스 {k}: {html.escape(caps[k-1])}" width="1080" height="1080" loading="lazy">'
        f'<figcaption><b>{k}</b> {html.escape(caps[k-1])}</figcaption></figure>' for k in range(1, len(caps) + 1))
    tabs.append(f'<a class="tab" href="#{ep}" data-ep="{ep}"><span class="tab-n">{n}</span><span class="tab-t">{tname}</span></a>')
    panels.append(f'''
<section class="panel" id="panel-{ep}" data-ep="{ep}" hidden>
  <div class="meta">
    <span class="pill">공백 포함 {p["chars"]:,}자</span>
    <span class="pill">공백 제외 {p["chars_nospace"]:,}자</span>
    <span class="pill">카드뉴스 {len(caps)}장</span>
  </div>
  <div class="block">
    <div class="block-head"><h2>제목</h2><button class="btn ghost" data-copy="title" data-i="{i}">제목 복사</button></div>
    <p class="post-title">{html.escape(p["title"])}</p>
  </div>
  <div class="block">
    <div class="block-head"><h2>본문</h2>
      <div class="btns"><button class="btn" data-copy="rich" data-i="{i}">서식 포함 복사</button>
      <button class="btn ghost" data-copy="plain" data-i="{i}">텍스트만 복사</button></div>
    </div>
    <div class="paper"><div class="post" id="post-{i}">{p["html"]}</div></div>
  </div>
  <div class="block"><div class="block-head"><h2>카드뉴스</h2><span class="hint">이미지를 길게 눌러 저장하세요</span></div>
  <div class="cn-grid">{cards}</div></div>
</section>''')
    data[str(i)] = {"title": p["title"], "plain": p["plain"]}
panel = '<nav class="tabs" aria-label="원고 회차">' + "".join(tabs) + "</nav>" + "".join(panels)
DATA = json.dumps(data, ensure_ascii=False)
REV = "[]"
page = f'''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>일리의 잡학다식 · 베이킹 시리즈 원고 6편</title>
<meta name="claude:search" content="네이버 블로그에 붙여 넣을 베이킹 시리즈 원고 6편 작업 페이지예요. 골드오븐·골드발효기, 오븐과 발효기 차이, 업소용 오븐 비교, 발효기와 소금빵, 슈톨렌 만들기, 머랭롤 만들기. 제목·본문 복사와 회차별 카드뉴스 5장 저장. 블로그 원고, 카드뉴스, 베이킹 장비 정리 글.">
<meta name="claude:viewport-fit-sides" content="cover">
<style>
/* Layout: 한 열 작업대 — 상단 회차 탭, 아래로 제목 · 본문(블로그 미리보기) · 카드뉴스 그리드 */
@font-face{{font-family:Pretendard;font-weight:400;src:url(fonts/Pretendard-Regular.woff2) format("woff2");font-display:swap}}
@font-face{{font-family:Pretendard;font-weight:700;src:url(fonts/Pretendard-Bold.woff2) format("woff2");font-display:swap}}
@font-face{{font-family:Pretendard;font-weight:800;src:url(fonts/Pretendard-ExtraBold.woff2) format("woff2");font-display:swap}}
:root{{
  --brand:#A8741A; --brand-ink:#8A5E12; --tint:#FBF1DC;
  --bg:#FAF6EE; --surface:#FFFFFF; --fg:#1E1C1C; --muted:#7A7170; --line:#EADFC9;
  --paper:#FFFFFF;
  --sans:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;
}}
@media (prefers-color-scheme: dark){{:root:not([data-theme="light"]){{
  --brand:#E0A84A; --brand-ink:#F0C77E; --tint:#3A2C14;
  --bg:#171414; --surface:#221E1E; --fg:#F3EEEE; --muted:#A79C9B; --line:#3A3332; color-scheme:dark}}}}
:root[data-theme="dark"]{{
  --brand:#E0A84A; --brand-ink:#F0C77E; --tint:#3A2C14;
  --bg:#171414; --surface:#221E1E; --fg:#F3EEEE; --muted:#A79C9B; --line:#3A3332; color-scheme:dark}}
*{{box-sizing:border-box}}
[hidden]{{display:none!important}}
body{{background:var(--bg);color:var(--fg);font-family:var(--sans);font-size:15px;line-height:1.6;word-break:keep-all}}
.wrap{{max-width:860px;margin:0 auto;padding-block:28px 64px;
  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}}
header.top h1{{margin:0;font-size:clamp(24px,5vw,32px);font-weight:800;letter-spacing:-.02em;text-wrap:balance}}
header.top h1 b{{color:var(--brand)}}
header.top p{{margin:6px 0 0;color:var(--muted);text-wrap:pretty}}
.tabs{{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin:22px 0 18px}}
.tab{{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border-radius:12px;border:1.5px solid var(--line);
  background:var(--surface);color:var(--fg);text-decoration:none;min-width:0}}
.tab-n{{font-size:12px;font-weight:800;color:var(--brand);letter-spacing:.04em}}
.tab-t{{font-weight:700;font-size:14px;line-height:1.35}}
.tab[aria-current="page"]{{background:var(--brand);border-color:var(--brand);color:#fff}}
.tab[aria-current="page"] .tab-n{{color:rgba(255,255,255,.8)}}
.tab:focus-visible,.btn:focus-visible{{outline:3px solid var(--brand);outline-offset:2px}}
.panel{{display:flex;flex-direction:column;gap:18px}}
.meta{{display:flex;flex-wrap:wrap;gap:6px}}
.pill{{font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--tint);color:var(--brand-ink);font-variant-numeric:tabular-nums}}
.block{{display:flex;flex-direction:column;gap:10px}}
.block-head{{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}}
.block-head h2{{margin:0;font-size:13px;font-weight:800;letter-spacing:.06em;color:var(--muted)}}
.btns{{display:flex;gap:6px;flex-wrap:wrap}}
.btn{{font:inherit;font-size:13px;font-weight:700;padding:8px 14px;border-radius:999px;border:1.5px solid var(--brand);
  background:var(--brand);color:#fff;cursor:pointer}}
.btn.ghost{{background:transparent;color:var(--brand)}}
.btn.done{{background:var(--fg);border-color:var(--fg);color:var(--bg)}}
.post-title{{margin:0;padding:14px 16px;background:var(--surface);border:1.5px solid var(--line);border-radius:12px;font-weight:800;font-size:17px;line-height:1.45}}
/* 블로그 본문 미리보기는 실제 붙여 넣을 모습 그대로 — 항상 흰 종이 */
.paper{{background:#FFFFFF;border-radius:14px;border:1.5px solid var(--line);padding:28px 16px;overflow-x:auto}}
.post{{max-width:560px;margin:0 auto;color-scheme:light}}
.hint{{font-size:12px;color:var(--muted)}}
.cn-grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}}
.cn{{margin:0;display:flex;flex-direction:column;gap:6px;min-width:0}}
.cn img{{width:100%;height:auto;aspect-ratio:1/1;border-radius:8px;border:1px solid var(--line);display:block;max-width:100%}}
.cn figcaption{{font-size:12px;line-height:1.4;color:var(--muted)}}
.cn figcaption b{{color:var(--brand)}}
.rv-list{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}}
.rv{{background:var(--surface);border:1.5px solid var(--line);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:10px;min-width:0}}
.rv-head{{display:flex;justify-content:space-between;align-items:start;gap:10px}}
.rv-p{{margin:0;font-weight:800;line-height:1.4}}
.rv-s{{margin:2px 0 0;color:var(--brand);letter-spacing:2px}}
.rv-t{{margin:0;line-height:1.75}}
.rv-c{{margin:0;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}}
.notes{{margin-top:36px;padding:18px;border-radius:14px;background:var(--surface);border:1.5px solid var(--line);font-size:14px}}
.notes h3{{margin:0 0 8px;font-size:15px}}
.notes ul{{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px}}
.toast{{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(20px + env(safe-area-inset-bottom,0px));
  background:var(--fg);color:var(--bg);padding:10px 18px;border-radius:999px;font-weight:700;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none}}
.toast.show{{opacity:1}}
@media (prefers-reduced-motion:reduce){{.toast{{transition:none}}}}
</style>
<div class="wrap">
  <header class="top">
    <h1><b>일리의 잡학다식</b> 베이킹 시리즈 원고</h1>
    <p>네이버 블로그 붙여 넣기용 · 6편 · 편마다 본문 + 카드뉴스 5장</p>
  </header>
  {{panel}}
  <aside class="notes">
    <h3>붙여 넣기 전에 확인해 주세요</h3>
    <ul>
      <li>'서식 포함 복사'는 PC 네이버 블로그 에디터에서 서식이 가장 잘 유지돼요. 모바일 앱은 굵기·색 일부가 빠질 수 있어요.</li>
      <li>점선 박스는 사진 넣는 자리예요. 같은 번호의 카드뉴스로 바꿔 넣으면 돼요.</li>
      <li>카드뉴스는 1080×1080 정사각형이라 네이버 모바일 목록 썸네일(정사각형)에서도 잘리지 않아요. 1번 카드를 대표 사진으로 지정하세요.</li>
      <li>카드뉴스 배경은 Wikimedia Commons의 CC 라이선스 사진이에요. 편마다 본문 맨 아래 출처를 달아 두었어요. 골드브래드 제품 사진이 아니라 분위기용 빵 사진이에요. 본문 맨 아래 출처 표기는 지우지 마세요.</li>
      <li>1편 1~3번 카드 등 제품 사진은 골드브래드 공식몰(우녹스몰) 대표 이미지예요. 쇼핑몰 저작물이라 블로그에 올리기 전에 골드브래드에 사용 허락을 받는 걸 권해요. 카드에서는 작은 글씨를 뺐고, 출처는 본문 맨 아래 "제품 사진 : 골드브래드 공식몰"로 남겨 두었어요.</li>
      <li>가격 · 배송비는 2026년 12월 21일 공식몰 기준이에요. 일부 상품은 품절 표시가 있었으니 올리기 전에 한 번 더 확인해 주세요.</li>
      <li>2차 발효 30~38℃ · 75~85%는 일반 제빵 기준이에요. 제품 설정 범위는 설명서 기준으로 확인해 주세요.</li>
      <li>납품 규모(대수 · 거래처 수)는 공개 자료가 없어 넣지 않았어요. 수상은 우녹스 브랜드로 받은 2016 한국소비자만족지수 1위예요.</li>
      <li>🙂 점선 알약 모양은 스티커 넣는 자리예요. 네이버 에디터 스티커로 바꿔 넣고 지워 주세요. 링크 박스는 URL을 붙여 넣으면 링크 카드(OG)로 바뀌어요.</li>
      <li>3편 오븐 비교 : 가격은 2026년 12월 21일 우녹스몰 기준이에요. 우녹스 베이커럭스 최고 온도와 스메그 ALFA43 국내 판매가는 확인하지 못해서 본문에 "확인 필요"로 적어 두었어요.</li>
      <li>올려 두신 1편 글의 "현금구매 최대 75만 원 할인"은 공식 자료로 확인하지 못해서, 새 글에는 '현금구매(회원) 특가 메뉴가 있다'는 사실만 넣었어요.</li>
      <li>4~6편 레시피의 온도 · 시간 · 배합은 일반적인 기준값이에요. 직접 구워 본 결과로 숫자를 다듬어 주세요.</li>
      <li>6편 머랭롤은 쓸 수 있는 CC 사진을 구하지 못해서 카드 5장 모두 사진 없이 금빛 그라데이션 배경으로 만들었어요. 직접 구운 머랭롤 사진이 있으면 그걸로 바꾸는 걸 추천해요 (특히 1번 대표 사진).</li>
    </ul>
  </aside>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
'''.replace("{panel}", panel) + '''
<script>
const DATA = ''' + DATA + ''';
const FIRST = "goldbread";
const REV = ''' + REV + ''';
const toast = document.getElementById("toast");
let tt;
function say(msg){ toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(()=>toast.classList.remove("show"), 1800); }
function show(){
  const want = location.hash.slice(1); const ep = document.querySelector(`.panel[data-ep="${want}"]`) ? want : FIRST;
  document.querySelectorAll(".panel").forEach(p => p.hidden = p.dataset.ep !== ep);
  document.querySelectorAll(".tab").forEach(t => { if (t.dataset.ep === ep) t.setAttribute("aria-current","page"); else t.removeAttribute("aria-current"); });
}
window.addEventListener("hashchange", show); show();
function selectAndCopy(el){
  const r = document.createRange(); r.selectNodeContents(el);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  let ok = false; try { ok = document.execCommand("copy"); } catch(e) {}
  if (!ok) say("선택해 두었어요. 직접 복사해 주세요"); else { s.removeAllRanges(); return true; }
  return false;
}
async function copyText(text){
  try { await navigator.clipboard.writeText(text); return true; } catch(e) {
    const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly",""); ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select(); let ok=false; try { ok = document.execCommand("copy"); } catch(_){} ta.remove(); return ok;
  }
}
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  const i = +b.dataset.i, kind = b.dataset.copy; let ok = false;
  if (kind === "title") ok = await copyText(DATA[i].title);
  else if (kind === "review") ok = await copyText(REV[i]);
  else if (kind === "plain") ok = await copyText(DATA[i].plain);
  else {
    const el = document.getElementById("post-" + i);
    try {
      await navigator.clipboard.write([new ClipboardItem({
        "text/html": new Blob([el.innerHTML], {type:"text/html"}),
        "text/plain": new Blob([DATA[i].plain], {type:"text/plain"})
      })]); ok = true;
    } catch(err) { ok = selectAndCopy(el); }
  }
  if (ok) { say("복사했어요"); const t = b.textContent; b.classList.add("done"); b.textContent = "복사 완료"; setTimeout(()=>{b.classList.remove("done"); b.textContent=t;},1500); }
});
</script>
'''
(ROOT / "index.html").write_text(page, encoding="utf-8")
print("index.html written", len(page))
