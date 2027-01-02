"""Assemble the artifact page (index.html) from posts/posts.json + cardnews/png."""
import html
import json
import sys
from pathlib import Path

ROOT = Path(__file__).parent
posts = json.loads((ROOT / "posts" / "posts.json").read_text(encoding="utf-8"))
CAPTIONS = {}
for i, p in enumerate(posts, 1):
    for num, cap in p["images"]:
        CAPTIONS[num] = cap

TABS = [("미션 1 · 1회차", "컬처클럽 소개"), ("미션 1 · 2회차", "브랜드 제대로 알기"),
        ("미션 1 · 3회차", "캠페인 연대기"), ("미션 2", "바른생각 젤"), ("미션 3", "올리브영 콘돔"), ("올리브영 체험단", "원더바스 팩클렌저"), ("체험단", "BAS 옐로우 탈취제"), ("재테크", "연말정산 막차"), ("재테크", "파킹통장 vs CMA"), ("체험단", "선유도 두피스파"), ("재테크", "ISA 만기 활용법"), ("재테크", "잠자는 내 돈 찾기"), ("일상", "12월 성수 팝업 BEST 5"), ("재테크", "고향사랑기부제"), ("체험단", "모모글로우 콜라겐 젤리"), ("일상", "서울윈터페스타 데이트 코스"), ("재테크", "월세 세액공제"), ("일상", "연말 선물 추천"), ("재테크", "자동차세 연납"), ("뷰티", "겨울 건조 피부 루틴"), ("재테크", "청약통장 소득공제"), ("뷰티", "MLBB 틴트 추천"), ("12월 미션 3", "SOX-MAS 양말 이벤트"), ("뷰티", "비슷한 성분 비교"), ("재테크", "K-패스 모두의카드"), ("체험단", "영등포 천사곱창"), ("재테크", "연말정산 간소화"), ("체험단", "곡물도감 흑임자두유"), ("재테크", "2027 최저임금"), ("체험단", "성수 반지공방 유니유"), ("12월 미션 1", "바른생각 핫핏"), ("12월 미션 2", "배-따순생각"), ("재테크", "52주 적금 챌린지"), ("재테크", "2027 국민연금"), ("재테크", "새해 신용점수 관리"), ("체험단", "바스틀리 대나무 롤타월")]
SET = sys.argv[1] if len(sys.argv) > 1 else "brsg"
MONEY = [8, 9, 11, 12, 14, 17, 19, 21, 25, 27, 29, 33, 34, 35]
LIFE = [13, 15, 16, 18, 20, 22, 24]
REVIEW = [26, 28, 30, 36]
SHOW = (MONEY[::-1] if SET == "money" else LIFE[::-1] if SET == "life" else REVIEW[::-1] if SET == "review"
        else [i for i in range(1, len(posts) + 1) if i not in MONEY + LIFE + REVIEW])
REVIEWS = json.loads((ROOT / "posts" / "reviews.json").read_text(encoding="utf-8"))

panels, tabs = [], []
for i in SHOW:
    p = posts[i - 1]
    tabs.append(
        f'<a class="tab" href="#ep{i}" data-ep="ep{i}"><span class="tab-n">{TABS[i-1][0]}</span>'
        f'<span class="tab-t">{TABS[i-1][1]}</span></a>'
    )
    extra = ""
    if i <= 3:
        cards = "".join(
            f'<figure class="cn"><img src="png/c{i}-{n}.png" alt="카드뉴스 {i}-{n}: {html.escape(CAPTIONS.get(f"{i}-{n}", ""))}" '
            f'width="1080" height="1350" loading="lazy"><figcaption><b>{i}-{n}</b> {html.escape(CAPTIONS.get(f"{i}-{n}", ""))}</figcaption></figure>'
            for n in range(1, 6)
        )
        n_photo = "카드뉴스 5장"
    elif i == 6:
        cards = ""
        n_photo = "사진 15장 + GIF 1개"
    elif i == 7:
        cards = ""
        n_photo = "사진 15장 + 영상 2개 + GIF 1개"
    elif i == 8:
        caps = ["표지", "연금계좌 세액공제 한도", "환급액 표", "카드 25% 공식", "12월 체크리스트"]
        cards = "".join(
            f'<figure class="cn"><img src="png/f-{n}.png" alt="재테크 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 9:
        caps = ["표지", "파킹통장", "CMA", "한눈에 비교", "쓰임새별 공식"]
        cards = "".join(
            f'<figure class="cn"><img src="png/pk-{n}.png" alt="파킹통장 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 11:
        caps = ["표지", "ISA 기본 구조", "만기 후 선택지 3가지", "연금계좌 이전 추가 세액공제", "ISA 만기 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/isa-{n}.png" alt="ISA 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 12:
        caps = ["표지", "어카운트인포 계좌 정리", "카드포인트 현금화", "휴면예금과 숨은 보험금", "연말 10분 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/hp-{n}.png" alt="숨은 돈 찾기 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 13:
        caps = ["표지", "올리브영 어워즈 · 토리든", "온그리디언츠 딸기하우스", "베리시 X 헬로키티 · 쿠에른", "한눈에 보는 일정표"]
        cards = "".join(
            f'<figure class="cn"><img src="png/ss-{n}.png" alt="성수 팝업 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 14:
        caps = ["표지", "고향사랑기부제 기본 구조", "구간별 세액공제율", "고향사랑e음 기부 순서", "고향사랑 연말 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/hl-{n}.png" alt="고향사랑기부제 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 24:
        caps = ["표지", "톤 케어 성분 비교", "보습 장벽 성분 비교", "피부 고민별 성분 조합", "성분 고르기 꿀팁"]
        cards = "".join(
            f'<figure class="cn"><img src="png/ig-{n}.png" alt="성분 비교 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 22:
        caps = ["표지", "롬앤 더 쥬시 래스팅 틴트", "롬앤 제로 벨벳 틴트", "어뮤즈 듀 틴트 · 3CE 블러 워터 틴트", "뽀용 멀멀립 바르는 법"]
        cards = "".join(
            f'<figure class="cn"><img src="png/ml-{n}.png" alt="MLBB 틴트 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 20:
        caps = ["표지", "STEP 1 세안", "STEP 2 보습", "STEP 3 자외선 차단", "생활 속 습관"]
        cards = "".join(
            f'<figure class="cn"><img src="png/dr-{n}.png" alt="겨울 보습 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 18:
        caps = ["표지", "3만 원 이하", "5만 원 이하", "받는 사람별 고르는 법", "선물 고르기 꿀팁"]
        cards = "".join(
            f'<figure class="cn"><img src="png/gf-{n}.png" alt="연말 선물 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 16:
        caps = ["표지", "광화문 마켓 · 서울라이트 광화문", "서울빛초롱축제", "서울광장 스케이트장", "추천 코스와 꿀팁"]
        cards = "".join(
            f'<figure class="cn"><img src="png/wf-{n}.png" alt="서울윈터페스타 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 15:
        cards = ""
        n_photo = "공정위 이미지 + 사진 11장 + 링크"
    elif i == 17:
        caps = ["표지", "월세 세액공제 대상 요건", "총급여별 공제율", "준비 서류와 경정청구", "월세 공제 체크리스트"]
        cards = "".join(
            f'<figure class="cn"><img src="png/mr-{n}.png" alt="월세 세액공제 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 19:
        caps = ["표지", "자동차세 연납 기본 구조", "신청 시기별 할인율", "위택스 연납 신청 순서", "1월 연납 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/ct-{n}.png" alt="자동차세 연납 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 35:
        caps = ["표지", "신용점수 기본 구조", "연체 관리가 가장 중요", "비금융정보 등록", "새해 신용 관리 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/cs-{n}.png" alt="신용점수 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 34:
        caps = ["표지", "보험료율 인상 일정", "월급별 본인 부담", "지역가입자 보험료 변화", "1월 월급명세서 체크리스트"]
        cards = "".join(
            f'<figure class="cn"><img src="png/np-{n}.png" alt="2027 국민연금 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 33:
        caps = ["표지", "52주 적금 기본 방식", "금액 단위별 1년 모이는 돈", "역방향 챌린지", "새해 저축 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/wk-{n}.png" alt="52주 적금 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 29:
        caps = ["표지", "2027년 최저임금 한눈에", "주휴수당 계산법", "수습 기간 감액 기준", "1월 월급 체크리스트"]
        cards = "".join(
            f'<figure class="cn"><img src="png/mw-{n}.png" alt="2027 최저임금 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 27:
        caps = ["표지", "연말정산 일정", "부양가족 자료제공 동의", "간소화에 안 나오는 공제", "1월 연말정산 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/ye-{n}.png" alt="연말정산 간소화 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 25:
        caps = ["표지", "기본형 환급률", "모두의카드 기준금액", "자동으로 유리한 방식 적용", "새해 교통비 루틴"]
        cards = "".join(
            f'<figure class="cn"><img src="png/kp-{n}.png" alt="K-패스 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i == 21:
        caps = ["표지", "청약통장 소득공제 대상", "납입 한도와 절세 예시", "무주택확인서 제출", "12월 청약통장 체크리스트"]
        cards = "".join(
            f'<figure class="cn"><img src="png/sb-{n}.png" alt="청약통장 소득공제 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1350" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장"
    elif i in (31, 32):
        key, nm = ("hf", "핫핏") if i == 31 else ("bt", "배-따순생각")
        caps = (["핫핏 표지", "따뜻함 3가지 포인트", "스펙 정리", "디자인과 개별 포장", "사용 전 확인"] if i == 31 else
                ["배-따순생각 표지", "온열패치 포인트", "붙이는 법", "올리브영 단독 기획", "저온 화상 주의"])
        cards = "".join(
            f'<figure class="cn"><img src="png/{key}-{n}.png" alt="{nm} 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1080" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장 + 직접 찍은 사진 " + ("6장" if i == 31 else "7장")
    elif i == 23:
        caps = ["SOX-MAS 표지", "기획전 혜택", "양말 걸기 참여 방법", "커플양말 100원 받는 법", "참여 전 확인"]
        cards = "".join(
            f'<figure class="cn"><img src="png/sx-{n}.png" alt="SOX-MAS 카드뉴스 {n}: {caps[n-1]}" width="1080" height="1080" loading="lazy">'
            f'<figcaption><b>{n}</b> {caps[n-1]}</figcaption></figure>' for n in range(1, 6))
        n_photo = "카드뉴스 5장 + 직접 캡처 5장"
    elif i == 36:
        cards = ""
        n_photo = "스폰서 배너 + 사진 15장 + 동영상 1개 + 링크 박스"
    elif i == 30:
        cards = ""
        n_photo = "사진 19장 + GIF 1개 + 지도 + 공정위 문구"
    elif i == 28:
        cards = ""
        n_photo = "대표 사진 + 사진 12장 + 홈페이지 사진 1장 + GIF 1개 + 링크 박스"
    elif i == 26:
        cards = ""
        n_photo = "사진 16장 + GIF 1개 + 지도 + 공정위 문구"
    elif i == 10:
        cards = ""
        n_photo = "사진 15장 + GIF 1개 + 지도 + 공정위 배너"
    else:
        m = i - 2
        cards = (f'<figure class="cn"><img src="png/m{m}-cover.png" alt="미션 {m} 표지 카드뉴스" width="1080" height="1350" loading="lazy">'
                 f'<figcaption><b>표지</b> 글 맨 위 대표 이미지</figcaption></figure>')
        n_photo = f"표지 1장 + 직접 찍은 사진 {len(p['images']) - 1}장"
        revs = [r for r in REVIEWS if r["mission"] == m]
        items = "".join(
            f'<div class="rv"><div class="rv-head"><div><p class="rv-p">{html.escape(r["product"])}</p>'
            f'<p class="rv-s" aria-label="별점 {r["stars"]}점">{"★" * r["stars"]}</p></div>'
            f'<button class="btn ghost" data-copy="review" data-i="{REVIEWS.index(r)}">리뷰 복사</button></div>'
            f'<p class="rv-t">{html.escape(r["text"]).replace(chr(10), "<br>")}</p>'
            f'<p class="rv-c">{len(r["text"].replace(chr(10), " "))}자</p></div>'
            for r in revs
        )
        extra = f'''
  <div class="block">
    <div class="block-head"><h2>올리브영 앱 리뷰</h2><span class="hint">리뷰 작성 후 캡처해서 제출</span></div>
    <div class="rv-list">{items}</div>
  </div>'''
    cards_block = (f'<div class="block"><div class="block-head"><h2>카드뉴스</h2><span class="hint">이미지를 길게 눌러 저장하세요</span></div>'
                   f'<div class="cn-grid">{cards}</div></div>') if cards else ""
    panels.append(f'''
<section class="panel" id="panel-ep{i}" data-ep="ep{i}" hidden>
  <div class="meta">
    <span class="pill">공백 포함 {p["chars"]:,}자</span>
    <span class="pill">공백 제외 {p["chars_nospace"]:,}자</span>
    <span class="pill">{n_photo}</span>
  </div>
  <div class="block">
    <div class="block-head"><h2>제목</h2><button class="btn ghost" data-copy="title" data-i="{i-1}">제목 복사</button></div>
    <p class="post-title">{html.escape(p["title"])}</p>
  </div>
  <div class="block">
    <div class="block-head"><h2>본문</h2>
      <div class="btns"><button class="btn" data-copy="rich" data-i="{i-1}">서식 포함 복사</button>
      <button class="btn ghost" data-copy="plain" data-i="{i-1}">텍스트만 복사</button></div>
    </div>
    <div class="paper"><div class="post" id="post-{i-1}">{p["html"]}</div></div>
  </div>{extra}
  {cards_block}
</section>''')

DATA = json.dumps({str(i - 1): {"title": posts[i - 1]["title"], "plain": posts[i - 1]["plain"]} for i in SHOW}, ensure_ascii=False)
REV = json.dumps([r["text"] for r in REVIEWS] if SET not in ("money", "life", "review") else [], ensure_ascii=False)

page = f'''<!DOCTYPE html>
<html lang="ko">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>바른생각 서포터즈 원고</title>
<meta name="claude:search" content="네이버 블로그 원고 작업 페이지예요. 탭마다 제목과 서식이 들어간 본문 미리보기가 있고 복사 버튼으로 블로그 에디터에 붙여 넣을 수 있어요. 카드뉴스 이미지와 올리기 전 확인 목록도 함께 보여 줘요. 블로그 원고 모음, 포스팅 초안 작업대라고도 할 수 있어요.">
<meta name="claude:viewport-fit-sides" content="cover">
<style>
/* Layout: 한 열 작업대 — 상단 회차 탭, 아래로 제목 · 본문(블로그 미리보기) · 카드뉴스 그리드 */
@font-face{{font-family:Pretendard;font-weight:400;src:url(fonts/Pretendard-Regular.woff2) format("woff2");font-display:swap}}
@font-face{{font-family:Pretendard;font-weight:700;src:url(fonts/Pretendard-Bold.woff2) format("woff2");font-display:swap}}
@font-face{{font-family:Pretendard;font-weight:800;src:url(fonts/Pretendard-ExtraBold.woff2) format("woff2");font-display:swap}}
:root{{
  --brand:#E5322D; --brand-ink:#B4231F; --tint:#FDECEA;
  --bg:#F7F4F3; --surface:#FFFFFF; --fg:#1E1C1C; --muted:#7A7170; --line:#E9E1DF;
  --paper:#FFFFFF;
  --sans:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;
}}
@media (prefers-color-scheme: dark){{:root:not([data-theme="light"]){{
  --brand:#FF5A52; --brand-ink:#FF8A84; --tint:#3A1E1D;
  --bg:#171414; --surface:#221E1E; --fg:#F3EEEE; --muted:#A79C9B; --line:#3A3332; color-scheme:dark}}}}
:root[data-theme="dark"]{{
  --brand:#FF5A52; --brand-ink:#FF8A84; --tint:#3A1E1D;
  --bg:#171414; --surface:#221E1E; --fg:#F3EEEE; --muted:#A79C9B; --line:#3A3332; color-scheme:dark}}
*{{box-sizing:border-box}}
[hidden]{{display:none!important}}
body{{background:var(--bg);color:var(--fg);font-family:var(--sans);font-size:15px;line-height:1.6;word-break:keep-all}}
.wrap{{max-width:860px;margin:0 auto;padding-block:28px 64px;
  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}}
header.top h1{{margin:0;font-size:clamp(24px,5vw,32px);font-weight:800;letter-spacing:-.02em;text-wrap:balance}}
header.top h1 b{{color:var(--brand)}}
header.top p{{margin:6px 0 0;color:var(--muted)}}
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
.cn img{{width:100%;height:auto;object-fit:contain;border-radius:8px;border:1px solid var(--line);display:block;max-width:100%}}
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
    <h1><b>바른생각</b> 서포터즈 11 · 12월 미션</h1>
    <p>미션 1 컬처클럽 3회 연재 · 미션 2 바른생각 젤 · 미션 3 올리브영 콘돔 · 올리브영 체험단 원더바스 · BAS 옐로우 탈취제 · 선유도 두피스파 · 12월 미션 1 바른생각 핫핏 · 미션 2 배-따순생각 · 미션 3 SOX-MAS 양말 이벤트</p>
  </header>
  <nav class="tabs" aria-label="회차">{"".join(tabs)}</nav>
  {"".join(panels)}
  <aside class="notes">
    <h3>붙여 넣기 전에 확인해 주세요</h3>
    <ul>
      <li>'서식 포함 복사'는 PC 네이버 블로그 에디터에서 서식이 가장 잘 유지돼요. 모바일 앱은 굵기·색 일부가 빠질 수 있어요.</li>
      <li>12월 미션 1 · 2 (업로드 12/31 23:59까지): 맨 위 띵커스 표기 문구를 넣었어요. 미션 1은 제목 '바른생각 핫핏', 본문 '바른생각 핫핏 · 올리브영 콘돔'이에요. 미션 2는 제목 '다이소 배따순생각'(제목에 올리브영 없음), 본문 '다이소 배따순생각 · 아랫배 온열패치'예요. 카드뉴스는 직접 찍은 사진으로 만들었어요. 두 미션 모두 올리브영 온라인몰 리뷰 캡처도 따로 제출해야 해요.</li>
      <li>12월 미션 3 (업로드 12/31 23:59까지): 맨 위 띵커스 표기 문구, 제목 키워드 '바른생각', 본문 키워드 '바른생각 양말 · 커플양말'이 들어 있어요. 이미지는 5장 이상 필수라 카드뉴스 5장과 직접 캡처 5곳을 넣었어요. 카드뉴스 사진은 바른생각 공식 인스타그램 이벤트 이미지예요. 링크 박스 두 곳은 링크 › URL 입력으로 넣고, 트리를 만들어 친구에게 공유한 화면을 꼭 캡처해 주세요.</li>
      <li>점선 박스는 사진 넣는 자리예요. 같은 번호의 카드뉴스로 바꿔 넣으면 돼요.</li>
      <li>필수 키워드: 제목 '바른생각 컬처클럽', 본문 '바른생각 · 바른 도파민 클럽 · 바른생각 컬처클럽'이 세 편 모두 들어 있어요.</li>
      <li>컬처클럽 이전 회차 테마(연기·토크·다이닝)와 브랜드 키컬러는 공식 자료로 한 번 더 확인해 주세요.</li>
      <li>미션 2 본문 키워드: 올리브영 마사지젤 · 마사지젤 · 마사지젤 추천 · 수용성젤이 들어 있고 '러브젤' '윤활제'는 쓰지 않았어요.</li>
      <li>미션 3 본문 키워드: 편의점 콘돔 · 올리브영 콘돔 · 초박형 콘돔(에어핏) · 극초박형 콘돔(익스트림 에어핏)이 들어 있어요.</li>
      <li>올리브영 리뷰는 패키지 문구와 구매 이유 위주로 썼어요. 실제로 써 본 느낌을 한두 줄 더하면 더 자연스러워요.</li>
      <li>원더바스: 공정위 문구는 맨 첫 줄에 있어요. 실선 박스 두 곳은 구매 링크를 에디터의 링크 › URL 입력으로 넣는 자리예요. 공백 제외 1,200자 이상, 사진 15장과 GIF 1개 자리가 들어 있어요.</li>
      <li>BAS: 공정위 문구가 첫 줄에 있고 '냄새엔 BAS' 문구가 인용과 마무리에 들어 있어요. 링크 박스에는 체험단 페이지의 구매 링크 전체 주소를 링크 › URL 입력으로 넣어 주세요.</li>
      <li>선유도 두피스파: 맨 위에 리뷰노트 공정위 배너 이미지(#협찬)를 '공정위 이미지 주소 복사'로 넣고, 지도 자리에는 에디터의 장소 기능으로 주소를 첨부해 주세요.</li>
    </ul>
  </aside>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
const DATA = {DATA};
const FIRST = "ep{SHOW[0]}";
const REV = {REV};
const toast = document.getElementById("toast");
let tt;
function say(msg){{ toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(()=>toast.classList.remove("show"), 1800); }}
function show(){{
  const want = location.hash.slice(1); const ep = document.querySelector(`.panel[data-ep="${{want}}"]`) ? want : FIRST;
  document.querySelectorAll(".panel").forEach(p => p.hidden = p.dataset.ep !== ep);
  document.querySelectorAll(".tab").forEach(t => {{ if (t.dataset.ep === ep) t.setAttribute("aria-current","page"); else t.removeAttribute("aria-current"); }});
}}
window.addEventListener("hashchange", show); show();
function selectAndCopy(el){{
  const r = document.createRange(); r.selectNodeContents(el);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  let ok = false; try {{ ok = document.execCommand("copy"); }} catch(e) {{}}
  if (!ok) say("선택해 두었어요. 직접 복사해 주세요"); else {{ s.removeAllRanges(); return true; }}
  return false;
}}
async function copyText(text){{
  try {{ await navigator.clipboard.writeText(text); return true; }} catch(e) {{
    const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly",""); ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select(); let ok=false; try {{ ok = document.execCommand("copy"); }} catch(_){{}} ta.remove(); return ok;
  }}
}}
document.addEventListener("click", async e => {{
  const b = e.target.closest("[data-copy]"); if (!b) return;
  const i = +b.dataset.i, kind = b.dataset.copy; let ok = false;
  if (kind === "title") ok = await copyText(DATA[i].title);
  else if (kind === "review") ok = await copyText(REV[i]);
  else if (kind === "plain") ok = await copyText(DATA[i].plain);
  else {{
    const el = document.getElementById("post-" + i);
    try {{
      await navigator.clipboard.write([new ClipboardItem({{
        "text/html": new Blob([el.innerHTML], {{type:"text/html"}}),
        "text/plain": new Blob([DATA[i].plain], {{type:"text/plain"}})
      }})]); ok = true;
    }} catch(err) {{ ok = selectAndCopy(el); }}
  }}
  if (ok) {{ say("복사했어요"); const t = b.textContent; b.classList.add("done"); b.textContent = "복사 완료"; setTimeout(()=>{{b.classList.remove("done"); b.textContent=t;}},1500); }}
}});
</script>
'''
if SET == "money":
    import re
    page = page.replace("<title>바른생각 서포터즈 원고</title>", "<title>일리 재테크 원고</title>")
    page = re.sub(r"<h1><b>바른생각</b>.*?</h1>", "<h1><b>일리의 잡학다식</b> 재테크 원고</h1>", page)
    page = re.sub(r"(</h1>\n    <p>).*?(</p>)", r"\1격일 재테크 연재 · 최신 편이 맨 앞이에요\2", page, count=1)
    for a, b in [("#E5322D", "#1E7A5F"), ("#B4231F", "#16634C"), ("#FDECEA", "#E2F2EC"),
                 ("#FF5A52", "#4FC79E"), ("#FF8A84", "#8BDDBF"), ("#3A1E1D", "#173A2E"),
                 ("#F7F4F3", "#F3F7F5"), ("#E9E1DF", "#DCE8E3")]:
        page = page.replace(a, b)
    page = re.sub(r"<ul>\s*<li>'서식 포함 복사'.*?</ul>", """<ul>
      <li>'서식 포함 복사'는 PC 네이버 블로그 에디터에서 서식이 가장 잘 유지돼요. 모바일 앱은 굵기·색 일부가 빠질 수 있어요.</li>
      <li>점선 박스는 사진 넣는 자리예요. 같은 번호의 카드뉴스로 바꿔 넣으면 돼요.</li>
      <li>잠자는 내 돈 찾기 · 고향사랑기부제 · 월세 세액공제 · 자동차세 연납 · 청약통장 소득공제 · K-패스 · 연말정산 간소화 · 2027 최저임금 · 52주 적금 · 2027 국민연금 · 신용점수 카드뉴스 배경은 AI로 생성한 이미지예요. 실제 상품이나 기관 화면이 아니에요.</li>
      <li>2027 최저임금 편의 수습 감액 제외 업무 범위는 고용노동부 안내로 한 번 더 확인해 주세요.</li>
      <li>연말정산 간소화 1월 15일 개통 · 1월 20일 확정 자료는 예상 일정이에요. 국세청 보도자료로 확정 날짜를 확인해 주세요.</li>
      <li>K-패스 시차 출퇴근 우대는 2026년 12월 31일까지예요. 2027년 기준금액과 우대 연장 여부는 K-패스 누리집 공지를 확인해 주세요.</li>
      <li>청약통장 소득공제의 무주택확인서 제출 방법과 5년 내 해지 추징 예외는 거래 은행 안내로 한 번 더 확인해 주세요.</li>
      <li>자동차세 연납 2027년 1월 신청 기간은 예상 일정이에요. 1월 중순 위택스 · 이택스 공지로 확정 날짜를 확인해 주세요.</li>
      <li>월세 세액공제는 2026년 월세분 현행 기준이에요. 2027년부터 청년 공제율 · 한도를 높이는 개편안은 국회 통과 여부를 확인해 주세요.</li>
      <li>고향사랑기부제 공제율 100% · 44% · 16.5%는 지방소득세 포함 2026년 기부분 기준이에요. 2027년 지역별 차등 개편안은 확정 여부를 확인해 주세요.</li>
      <li>어카운트인포에서 바로 해지할 수 있는 계좌 금액 기준은 자료마다 달라서 본문에 숫자를 넣지 않았어요. 올리기 전에 공식 안내를 확인해 주세요.</li>
      <li>숫자와 제도는 글 쓰는 시점 기준이에요. 금리와 세법은 바뀔 수 있어요.</li>
    </ul>""", page, count=1, flags=re.S)
    (ROOT / "money.html").write_text(page, encoding="utf-8")
    print("money.html written", len(page))
elif SET == "life":
    import re
    # 일상 카드뉴스는 1080×1080 정사각형 (네이버 모바일 썸네일 1:1)
    page = page.replace('width="1080" height="1350"', 'width="1080" height="1080"').replace("aspect-ratio:4/5", "aspect-ratio:1/1")
    page = page.replace("<title>바른생각 서포터즈 원고</title>", "<title>일리의 잡학다식 일상 꿀팁 원고</title>")
    page = re.sub(r"<h1><b>바른생각</b>.*?</h1>", "<h1><b>일리의 잡학다식</b> 일상 꿀팁 원고</h1>", page)
    page = re.sub(r"(</h1>\n    <p>).*?(</p>)", r"\1뷰티 · 팝업 · 일상 꿀팁 · 최신 편이 맨 앞이에요\2", page, count=1)
    for a, b in [("#E5322D", "#C2386A"), ("#B4231F", "#A32B57"), ("#FDECEA", "#FCE8EF"),
                 ("#FF5A52", "#F07AA5"), ("#FF8A84", "#F7A9C6"), ("#3A1E1D", "#3D1A28"),
                 ("#F7F4F3", "#FBF5F7"), ("#E9E1DF", "#EFDDE4")]:
        page = page.replace(a, b)
    page = re.sub(r"<ul>\s*<li>'서식 포함 복사'.*?</ul>", """<ul>
      <li>'서식 포함 복사'는 PC 네이버 블로그 에디터에서 서식이 가장 잘 유지돼요. 모바일 앱은 굵기·색 일부가 빠질 수 있어요.</li>
      <li>점선 박스는 사진 넣는 자리예요. 같은 번호의 카드뉴스로 바꿔 넣으면 돼요. 카드뉴스는 1080×1080 정사각형이라 모바일 썸네일로 잘리지 않아요.</li>
      <li>성수 팝업 카드뉴스 배경은 AI로 생성한 이미지예요. 실제 매장 사진이 아니에요. 직접 다녀온 사진이 있으면 그걸로 바꾸는 게 더 좋아요.</li>
      <li>성분 비교: 글루타치온이 식약처 미백 고시 성분이 아니라는 점, 먹는 글루타치온이 일반 식품이라는 점은 2024년 엘르 · 코메디닷컴 기사 기준이에요. 그 뒤로 고시가 바뀌었는지 확인해 주세요. 성분별 함량 기준은 확인하지 못해서 넣지 않았어요. 카드 5번 배경은 일러스트 느낌으로 나왔어요.</li>
      <li>MLBB 틴트: 호수 이름과 색 설명은 언니의파우치 · 글로우픽 리뷰를 기준으로 했어요. 피그피그는 자료마다 호수 번호가 달라서 넣지 않았고, 가격은 자주 바뀌어서 뺐어요. 단종되거나 리뉴얼된 호수가 있을 수 있으니 올리기 전에 올리브영에서 판매 중인지 확인해 주세요. 직접 발라 본 후기를 한두 줄 넣으면 더 좋아요.</li>
      <li>겨울 건조 피부: 미지근한 물 세안 · 톡톡 두드려 물기 닦기 · 세안 직후 보습 · 가습기 · 장갑 · 물 많이 마시는 것만으로는 해결 안 됨은 미국피부과학회와 피부과 전문의 조언을 기준으로 했어요. '아침 저녁 루틴'은 일리 경험담 형식이라 실제 루틴에 맞게 고쳐 주세요.</li>
      <li>연말 선물: 특정 브랜드 없이 품목과 가격대만 정리했어요. 실제 가격은 브랜드마다 달라요. 직접 받거나 준 선물이 있으면 한두 줄 넣으면 더 좋아요. 카드뉴스 배경은 AI로 생성한 이미지예요.</li>
      <li>서울윈터페스타: 일정 · 운영시간 · 이용료는 서울시 공식 안내(2026 서울윈터페스티벌) 기준이에요. 빛초롱축제 입장료는 공식 안내에 적혀 있지 않아서 본문에 넣지 않았어요. 카드뉴스 배경은 앞서 만든 AI 이미지를 다시 쓴 거라 성수 팝업 글과 겹쳐요.</li>
      <li>모모글로우 체험단: 공정위 문구와 표시 이미지가 맨 위에 있어요. 제목에 '모모글로우' '모모앤쥬시', 본문에 '모모글로우' 3회 이상 · '모모앤쥬시' · '콜라겐 젤리'가 들어 있어요. 링크 박스에는 공식몰 주소를 링크 › URL 입력으로 넣어 주세요.</li>
      <li>모모글로우 성분과 칼로리는 패키지 표기 그대로예요. 맛 표현(망고는 달콤 · 천도복숭아는 상큼)과 먹은 기간은 실제 느낌대로 고쳐 주세요. 식품이라 효능 표현은 넣지 않았어요.</li>
      <li>일정과 혜택은 12월 초 팝업 소개 매거진(위픽 레터 · 팝가) 기준이에요. 사은품은 선착순이라 일찍 끝날 수 있어요. 올리기 전에 각 브랜드 공식 SNS를 확인해 주세요.</li>
    </ul>""", page, count=1, flags=re.S)
    (ROOT / "life.html").write_text(page, encoding="utf-8")
    print("life.html written", len(page))
elif SET == "review":
    import re
    page = page.replace("<title>바른생각 서포터즈 원고</title>", "<title>일리의 잡학다식 체험단 후기 원고</title>")
    page = re.sub(r"<h1><b>바른생각</b>.*?</h1>", "<h1><b>일리의 잡학다식</b> 체험단 후기 원고</h1>", page)
    page = re.sub(r"(</h1>\n    <p>).*?(</p>)", r"\1맛집 · 뷰티 · 협찬 체험단 후기 · 최신 편이 맨 앞이에요\2", page, count=1)
    for a, b in [("#E5322D", "#A9432B"), ("#B4231F", "#8A3421"), ("#FDECEA", "#FBE9E2"),
                 ("#FF5A52", "#E07A5C"), ("#FF8A84", "#EDA48C"), ("#3A1E1D", "#3A1F17"),
                 ("#F7F4F3", "#FAF5F2"), ("#E9E1DF", "#EBDDD6")]:
        page = page.replace(a, b)
    page = re.sub(r"<ul>\s*<li>'서식 포함 복사'.*?</ul>", """<ul>
      <li>'서식 포함 복사'는 PC 네이버 블로그 에디터에서 서식이 가장 잘 유지돼요. 모바일 앱은 굵기·색 일부가 빠질 수 있어요.</li>
      <li>점선 박스는 사진 넣는 자리예요. '보내 주신 사진'은 이미 받은 사진이고 '추가 촬영'은 가지고 계신 다른 사진으로 채우면 돼요.</li>
      <li>영등포 천사곱창 미션: 키워드 영등포맛집 · 영등포역맛집 · 영등포곱창(제목과 본문에 모두 들어 있음) ✅ · 사진 15장 이상(16자리) ✅ · 1,000자 이상 ✅ · 지도 첨부(에디터 › 장소에서 주소 검색) ✅ · 동영상 또는 GIF(움짤 자리 1곳) ✅ · 공정위 표기(맨 위 문구) ✅</li>
      <li>천사곱창: 가이드에서 '방문형 필수 체크 사항' 아래가 잘려 있어요. 공정위 문구나 배너 위치, 금지 표현, 업로드 기한이 따로 있으면 알려 주세요. 메뉴 가격과 영업시간은 가이드에 없어서 넣지 않았어요.</li>
      <li>천사곱창: 맛 표현(바삭 · 고소 · 잡내 없음)과 '가격 부담 없음'은 실제 느낌대로 고쳐 주세요. 반찬 이름도 실제와 다르면 바꿔 주세요.</li>
      <li>곡물도감 흑임자두유 미션: 제목에 상품명 '곡물도감'과 키워드 '흑임자두유' ✅ · 홍진경님 활용(가이드 예시 문구) ✅ · 필수 사진 5종(패키지 · 제품 · 마시는 본인 · 컵에 붓기 · 들고 다니기) 자리 ✅ · 필수 컷 3종(투명컵 붓기 · 밝은 배경 마시기 · 꾸덕한 제형) ✅ · 맨 아래 링크 박스(지정 링크) ✅ · 공정위 문구 맨 위 ✅</li>
      <li>곡물도감: 네이버 클립은 따로 꼭 발행해야 해요. 키워드 챌린지도 신청해 주세요. 홍진경님 사진은 곡물도감 홈페이지에 있는 것만 써야 해요. 대표 사진은 제품이 찍힌 사진으로 해 주세요.</li>
      <li>곡물도감: 다이어트 · 탈모 · 혈당 · 몸무게 같은 효능 표현은 빼고 '식단관리'로 바꿨어요. 가이드의 시스테인 · 머리카락 문구도 넣지 않았어요. 성분과 열량은 가이드 기준(74kcal · 단백질 7g)이라 패키지와 한 번 더 맞춰 보세요.</li>
      <li>곡물도감: 맛 표현(꾸덕한데 부드러움 · 꼬소함 · 회색빛), 마신 시간대, 올리브유 조합을 해 봤다는 부분은 실제 느낌대로 고쳐 주세요.</li>
      <li>성수 반지공방 유니유 미션 (업로드 12/30까지 요청): 키워드 성수반지공방 · 서울반지공방 · 성수공방 제목과 본문에 모두 ✅ · 사진 15장 이상(19자리) ✅ · 1,000자 이상 ✅ · 지도 첨부(에디터 › 장소에서 '연무장7가길 10-1' 검색) ✅ · 동영상 또는 GIF(연마 움짤 자리) ✅ · 공정위 문구 맨 위 ✅ · 브랜드명 '유니유' 본문 노출 ✅</li>
      <li>유니유: 업체가 부탁한 장면(디자인 고민 4컷 · 만들기 · 연마 · 완성 클로즈업 · 향수 제작 · 서로 끼워 주기 · 착용컷 4컷 · 향수 뿌리기 · 인테리어 · 완성 후 촬영)을 모두 사진 자리로 넣었어요. 가격은 빼고 경험 위주로 썼어요. 인스타 릴스를 올리면 @uniu.class를 공동작업자로 지정해 주세요.</li>
      <li>유니유: '짝꿍'과 간 것으로 썼어요. 같이 간 사람, 고른 디자인, 향 취향, 편지 쓰며 느낀 점은 실제대로 고쳐 주세요.</li>
      <li>바스틀리 미션 (아싸뷰): 제목 키워드(나무를 베지않는 라이프 · 바스틀리 · 대나무 티슈 · 친환경 제품 1위 · 고급 프리미엄 티슈) ✅ · 본문 키워드(같은 키워드 + Vastly) ✅ · 1,500자 이상 ✅ · 사진 15장 이상 ✅ · 동영상 자리 1곳 ✅ · 맨 위 스폰서 배너(아싸뷰 '코드 복사'로 첫 문단에 링크 첨부) ✅ · 인스타그램 링크 박스 ✅</li>
      <li>바스틀리: 롤타월 정보(50매 · 1겹 · 100gsm · 300x300mm)는 흰색 Vastly 패키지 그대로예요. 함께 온 Guaranteed 롤은 브랜드 관계를 몰라서 본문에 이름을 넣지 않았어요. 로션티슈 4겹 · 특허 케이스는 가이드 설명이라 '~대요'로 썼어요.</li>
      <li>바스틀리: 사용감(도톰함 · 안 찢어짐 · 얼굴 닦기 · 빨아서 다시 쓰기)과 쓴 장소는 실제 느낌대로 고쳐 주세요. '건강' 같은 효능 표현은 넣지 않았어요. 써 보고 좋으면 @vastly_korea · @vastly_official 팔로우도 부탁했어요.</li>
    </ul>""", page, count=1, flags=re.S)
    (ROOT / "review.html").write_text(page, encoding="utf-8")
    print("review.html written", len(page))
else:
    (ROOT / "index.html").write_text(page, encoding="utf-8")
    print("index.html written", len(page))
