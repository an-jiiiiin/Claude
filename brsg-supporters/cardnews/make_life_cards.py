"""일상 · 뷰티 카드뉴스 생성기 (골드브레드 최종 레이아웃 기준)

- 1080×1080 정사각형: 네이버 블로그 모바일 썸네일 1:1 크롭에 맞춤
- 상단 시리즈명 · 페이지 번호, 하단 캡션 없음
- 사방 80px 여백, 12컬럼 그리드, 간격은 8px 배수
- 카드 = 제목 블록(칩 + 제목) + 그리드 블록(사진 판 + 셀, 셀 그리드, 단계 목록, 비교표)

사용: python3 make_life_cards.py [세트 ...]  →  cards-<세트>.html 생성 후 node render.js 로 렌더
"""
import sys
from pathlib import Path

HERE = Path(__file__).parent
BASE = (HERE / "square-base.html").read_text(encoding="utf-8")

# 골드브레드 템플릿 색 → 세트별 색
GOLD = {"accent": "#F5C76B", "dark": "#22180A", "overlay": "30,20,8", "fill": "168,116,26",
        "brand": "#C8922E", "deep": "#8A5E12", "tint": "#FBF1DC", "ink": "#2A1E10",
        "line": "#EFE2C8", "muted": "#8E7F68", "accent_rgb": "245,199,107"}

THEMES = {
    "ss": dict(accent="#FFC9DC", dark="#2A0F1C", overlay="38,10,24", fill="194,56,106", brand="#C2386A",
               deep="#A32B57", tint="#FCE8EF", ink="#2A1620", line="#F2DCE4", muted="#8E7780", accent_rgb="255,201,220"),
    "wf": dict(accent="#FFD98A", dark="#0C1526", overlay="8,16,36", fill="47,90,158", brand="#2F5A9E",
               deep="#234780", tint="#E6EEFA", ink="#121C2E", line="#DCE5F2", muted="#76809A", accent_rgb="255,217,138"),
    "gf": dict(accent="#FFD3B5", dark="#2A0E12", overlay="40,12,16", fill="178,58,72", brand="#B23A48",
               deep="#962E3B", tint="#FBE9EA", ink="#2A1416", line="#F2DADD", muted="#8E7476", accent_rgb="255,211,181"),
    "dr": dict(accent="#E3D3FF", dark="#1A1230", overlay="26,16,44", fill="116,84,176", brand="#7454B0",
               deep="#5E3F99", tint="#F0EAFA", ink="#1E1630", line="#E3DAF2", muted="#80779A", accent_rgb="227,211,255"),
    "ml": dict(accent="#FFD2C4", dark="#2A1210", overlay="40,18,14", fill="160,82,79", brand="#A0524F",
               deep="#84403E", tint="#F8EAE6", ink="#2A1816", line="#F0DED9", muted="#8E7975", accent_rgb="255,210,196"),
    "ig": dict(accent="#B8F0DF", dark="#0C2A22", overlay="10,36,30", fill="46,138,116", brand="#2E8A74",
               deep="#226E5C", tint="#E3F4EF", ink="#12241F", line="#D6EBE4", muted="#74908A", accent_rgb="184,240,223"),
}

EXTRA_CSS = """<style>
/* ── 일상 · 뷰티 세트 공통 그리드 컴포넌트 ── */
.plate.photo{padding:0;background-size:cover;background-position:center;overflow:hidden}
.grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}
.grid2 .cell{padding:32px;border-radius:24px;gap:12px;min-width:0}
.grid2 .cell .k{font-size:22px;letter-spacing:.02em}
.grid2 .cell .v{font-size:34px;line-height:1.3}
.grid2 .cell .d{font-size:22px;line-height:1.5}
.grid2 .cell .num{font-size:72px;line-height:1}
.grid2 .cell .num small{font-size:34px;font-weight:800;margin-left:4px}
.grid2 .wide{grid-column:1/-1}
.cmp.c3 div{grid-template-columns:248px minmax(0,1fr) 128px}
.cmp.c3 span:last-child{text-align:right}
.ttl .lead{font-size:30px;line-height:1.5;margin:0}
.ttl .hero{font-size:88px}
</style>
"""


def themed(css: str, t: dict) -> str:
    for k, v in GOLD.items():
        css = css.replace(v, t[k])
    return css


# ── 블록 빌더 ─────────────────────────────
def ttl(chip, title, hero=False, ghost=False, lead=""):
    c = "chip ghost" if ghost else "chip"
    tag, cls = ("h1", "hero") if hero else ("h2", "h1")
    ld = f'<p class="lead">{lead}</p>' if lead else ""
    return f'<div class="ttl"><span class="{c}">{chip}</span><{tag} class="{cls}">{title}</{tag}>{ld}</div>'


def cell(k, v, cls="", d=""):
    dd = f'<span class="d">{d}</span>' if d else ""
    return f'<div class="cell {cls}"><span class="k">{k}</span><span class="v">{v}</span>{dd}</div>'


def numcell(k, n, unit, cls="", d=""):
    dd = f'<span class="d">{d}</span>' if d else ""
    return f'<div class="cell {cls}"><span class="k">{k}</span><span class="num">{n}<small>{unit}</small></span>{dd}</div>'


def row(photo, cells):
    return (f'<div class="row"><div class="plate photo" style="background-image:url({photo})"></div>'
            f'<div class="cells">{"".join(cells)}</div></div>')


def grid(cells):
    return f'<div class="grid2">{"".join(cells)}</div>'


def steps(items, two=False):
    lis = "".join(f'<li><b>{i}</b><span>{a}' + (f'<small>{b}</small>' if b else "") + '</span></li>'
                  for i, (a, b) in enumerate(items, 1))
    return f'<ol class="steps{" two" if two else ""}">{lis}</ol>'


def cmp(head, rows):
    h = f'<div class="h"><b>{head[0]}</b><span>{head[1]}</span><span>{head[2]}</span></div>'
    body = "".join(f'<div><b>{a}</b><span>{b}</span><span>{c}</span></div>' for a, b, c in rows)
    return f'<div class="cmp c3">{h}{body}</div>'


def sched(rows):
    return '<div class="sched">' + "".join(
        f'<div><b>{a}' + (f'<small>{b}</small>' if b else "") + f'</b><span>{c}</span></div>' for a, b, c in rows) + '</div>'


def card(pid, n, bg, blocks, top=False, soft=False, pos="center"):
    cls = "card is-photo" + (" top" if top else "") + (" soft" if soft else "")
    return (f'<section class="{cls}" id="{pid}-{n}">\n'
            f'  <div class="bg" style="background-image:url({bg});background-position:{pos}"></div>\n'
            f'  <div class="c-body"><div class="stack">{"".join(blocks)}</div></div>\n</section>\n')


# ── 세트별 내용 ───────────────────────────
def set_ss():
    p = "photos/seongsu/"
    return "12월 성수 팝업 카드뉴스", [
        card("ss", 1, p + "bg1.jpg", [ttl("DECEMBER POP-UP", "12월 성수 팝업<br><em>BEST 5</em>", hero=True),
             row(p + "bg2.jpg", [cell("01 · ~12.28", "올리브영<br>어워즈", "fill"), cell("02 · ~12.30", "토리든"),
                                 cell("03 · ~2.10", "온그리디언츠"), cell("04 · 05", "베리시<br>쿠에른")])], top=True),
        card("ss", 2, p + "bg2.jpg", [ttl("01 · 02 BEAUTY", "올리브영 어워즈<br><em>&amp; 토리든</em>", ghost=True),
             cmp(("팝업", "기간 · 시간", "장소"), [
                 ("올리브영 어워즈", "~12.28<small>매일 10:00~22:00</small>", "올리브영N"),
                 ("토리든", "~12.30<small>매일 10:00~22:00</small>", "뷰티 맨션")]),
             grid([cell("어워즈 혜택", "QR 스탬프 4개<br>럭키 드로우", "fill"), cell("토리든 혜택", "수상템 체험<br>포토존")])]),
        card("ss", 3, p + "bg3.jpg", [ttl("03 PINK", "온그리디언츠 <em>딸기하우스</em>"),
             grid([cell("기간", "~2027.2.10", d="LECT 성수 · 연무장길 65"), numcell("할인", "60", "%", "fill", "최대 할인"),
                   cell("방문 선물", "핑크 타포린백 + 핑크 로션 80ml", "wide", "팝업 한정 랜덤박스 · 붕어빵 트럭"),
                   cell("운영", "매일 12:00~21:00", "wide")])]),
        card("ss", 4, p + "bg4.jpg", [ttl("04 · 05 HOLIDAY", "베리시 X 헬로키티<br><em>&amp; 쿠에른</em>", ghost=True),
             cmp(("팝업", "기간 · 시간", "장소"), [
                 ("베리시 X 헬로키티", "~12.31<small>매일 11:00~22:00</small>", "연무장길"),
                 ("쿠에른 홀리데이", "~2027.1.17<small>매일 10:00~22:00</small>", "태너리")]),
             grid([cell("베리시", "6만 원 이상<br>행운 카드 뽑기", "fill"), cell("쿠에른", "트리 마을<br>핫초콜릿 바")])]),
        card("ss", 5, p + "bg5.jpg", [ttl("SCHEDULE", "한눈에 보는 <em>일정표</em>"),
             sched([("올리브영 어워즈", "올리브영N 성수", "~12.28"), ("토리든", "올리브영 뷰티 맨션 성수", "~12.30"),
                    ("베리시 X 헬로키티", "베리시 성수 플래그십", "~12.31"), ("쿠에른 홀리데이", "태너리", "~1.17"),
                    ("온그리디언츠", "LECT 성수", "~2.10")])], soft=True),
    ]


def set_wf():
    return "서울윈터페스타 카드뉴스", [
        card("wf", 1, "photos/seongsu/bg1.jpg", [ttl("WINTER DATE", "서울윈터페스타<br><em>데이트 코스</em>", hero=True),
             row("photos/seongsu/bg4.jpg", [cell("~1.10", "광화문<br>마켓", "fill"), cell("~1.10", "서울라이트<br>광화문"),
                                            cell("~1.31", "서울<br>빛초롱축제"), cell("~2.9", "서울광장<br>스케이트장")])], top=True),
        card("wf", 2, "photos/seongsu/bg4.jpg", [ttl("01 MARKET", "광화문 마켓<br><em>시간이 멈춘 산타마을</em>", ghost=True),
             grid([cell("기간", "12.11 ~ 1.10"), cell("장소", "광화문광장 남측<br>~ 세종로공원"),
                   cell("운영시간", "일~목 17:30~22:00 · 금~토 ~22:30", "fill wide", "12.31은 다음 날 00:30까지"),
                   cell("함께 보기 · 서울라이트 광화문", "매일 18:00~23:00", "wide", "광화문광장 북측 · 미디어파사드 1.3까지")])]),
        card("wf", 3, "photos/seongsu/bg1.jpg", [ttl("02 LIGHT", "서울빛초롱축제<br><em>청계천 빛 산책</em>"),
             grid([cell("기간", "12.11 ~ 1.31", d="새해에도 여유 있게"), cell("점등", "매일<br>18:00~23:00", "fill"),
                   cell("구간", "청계광장 분수대 ~ 삼일교", "wide", "한지등 · 미디어아트 · 캐릭터 빛 조형물"),
                   cell("가는 길", "종각역 5번 · 광화문역 5번 출구", "wide")])], pos="20% 30%"),
        card("wf", 4, "photos/seongsu/bg4.jpg", [ttl("03 SKATE", "서울광장 <em>스케이트장</em>", ghost=True),
             grid([numcell("이용료", "1,000", "원", "fill", "스케이트화 · 헬멧 · 무릎보호대 포함"), cell("기간", "12.18 ~ 2.9", d="시청역 5번 출구"),
                   cell("운영시간", "일~목 10:00~21:30 · 금·토 10:00~00:30", "wide", "12.24 · 12.31은 01:00까지")])], pos="50% 8%"),
        card("wf", 5, "photos/hidden/bg5.jpg", [ttl("COURSE", "일리 추천 <em>데이트 코스</em>"),
             steps([("서울광장 스케이트장", "오후 · 시청역에서 시작"), ("청계천 빛초롱 산책", "18시 점등 이후"),
                    ("광화문 마켓 · 서울라이트", "따뜻한 간식으로 마무리"), ("청계천은 더 추워요", "핫팩 필수 · 평일 저녁 추천")])], soft=True),
    ]


def set_gf():
    p = "photos/gift/"
    return "연말 선물 카드뉴스", [
        card("gf", 1, p + "bg1.jpg", [ttl("GIFT GUIDE", "연말 선물<br><em>가격대별 추천</em>", hero=True),
             row(p + "bg2.jpg", [cell("UNDER 3만", "가볍게<br>실용 소품", "fill"), cell("UNDER 5만", "향 선물<br>겨울 소품"),
                                 cell("FOR WHO", "받는 사람별<br>고르는 법"), cell("TIP", "포장 ·<br>손편지")])], top=True),
        card("gf", 2, p + "bg2.jpg", [ttl("UNDER 30,000", "3만 원 이하 <em>가볍게</em>", ghost=True),
             steps([("핸드크림 세트", "겨울에 매일 쓰는 실용템"), ("립밤 · 립오일", "파우치에 쏙 미니 사이즈"),
                    ("수면양말 · 니트양말", "포근한 연말 감성"), ("드립백 · 티백 세트", "커피 좋아하는 동료에게"),
                    ("미니 캔들", "책상 위 작은 힐링템")])]),
        card("gf", 3, p + "bg3.jpg", [ttl("UNDER 50,000", "5만 원 이하 <em>마음 더</em>"),
             steps([("디퓨저", "집 분위기를 바꾸는 향 선물"), ("텀블러", "매일 손이 가는 실용템"),
                    ("머플러 · 장갑", "베이지 · 그레이 · 네이비가 안전"), ("향수 미니어처 세트", "여러 향을 골라 쓰는 재미"),
                    ("바디 기프트 세트", "바디워시 + 로션 구성")])]),
        card("gf", 4, p + "bg4.jpg", [ttl("FOR WHO", "받는 사람별로 <em>고르기</em>", ghost=True),
             grid([cell("친구", "뷰티템<br>향 선물"), cell("직장 동료", "커피<br>핸드크림", "fill"),
                   cell("고마운 분", "머플러처럼<br>오래 쓰는 것"), cell("가족", "바디 세트<br>겨울 소품")])]),
        card("gf", 5, p + "bg5.jpg", [ttl("TIP", "선물 고르기 <em>꿀팁</em>"),
             steps([("옵션 고르는 모바일 선물하기", "받는 사람이 직접 고를 수 있는 상품도 있어요"),
                    ("크리스마스 직전 택배는 일찍", ""), ("짧은 손편지 한 장 더하기", ""),
                    ("취향 타는 향 · 색은 무난하게", "")])], soft=True),
    ]


def set_dr():
    p = "photos/dry/"
    return "겨울 건조 피부 카드뉴스", [
        card("dr", 1, p + "bg1.jpg", [ttl("BEAUTY TIP", "겨울 건조 피부<br><em>3단계 루틴</em>", hero=True),
             row(p + "bg3.jpg", [cell("STEP 1", "세안은<br>순하고 짧게", "fill"), cell("STEP 2", "보습은<br>씻자마자"),
                                 cell("STEP 3", "겨울에도<br>자외선 차단"), cell("HABIT", "가습기<br>장갑")])], top=True),
        card("dr", 2, p + "bg2.jpg", [ttl("STEP 1", "세안은 <em>순하고 짧게</em>", ghost=True),
             grid([cell("물 온도", "뜨거운 물 X<br>미지근한 물 O"), cell("세안제", "향이 강하지 않은<br>순한 제품"),
                   numcell("샤워 시간", "10", "분 안쪽", "fill"), cell("물기", "문지르지 말고<br>톡톡")])]),
        card("dr", 3, p + "bg3.jpg", [ttl("STEP 2", "보습은 <em>씻자마자 바로</em>"),
             grid([cell("핵심", "세안 직후 바로 바르기", "fill wide", "피부에 남은 수분을 가둬 줘요"),
                   cell("제형", "로션보다<br>꾸덕한 크림"), cell("입술 · 손", "립밤 · 핸드크림<br>수시로")])]),
        card("dr", 4, p + "bg4.jpg", [ttl("STEP 3", "겨울에도 <em>자외선 차단</em>", ghost=True),
             grid([cell("흐린 날 · 눈 오는 날", "자외선은 여전히 있어요", "wide"),
                   cell("특히 주의", "눈은 햇빛을<br>반사해요", "fill", "스키장 · 눈길"), cell("순서", "보습 크림<br>→ 선크림")])]),
        card("dr", 5, p + "bg5.jpg", [ttl("HABIT", "생활 속 <em>건조 피부 습관</em>"),
             steps([("잘 때 가습기 틀어 두기", ""), ("외출할 땐 장갑 챙기기", ""), ("난방 바람 직접 쐬지 않기", ""),
                    ("각질은 세게 문지르지 않기", "증상이 심하면 피부과 전문의와 상담")])]),
    ]


def set_ml():
    p = "photos/mlbb/"
    return "MLBB 틴트 카드뉴스", [
        card("ml", 1, p + "bg1.jpg", [ttl("BEAUTY PICK", "뽀용한 멀멀립<br><em>MLBB 틴트</em>", hero=True),
             row(p + "bg2.jpg", [cell("01 GLOWY", "롬앤<br>쥬시 래스팅", "fill"), cell("02 VELVET", "롬앤<br>제로 벨벳"),
                                 cell("03 DEWY", "어뮤즈<br>듀 틴트"), cell("04 BLUR", "3CE<br>블러 워터")])], top=True),
        card("ml", 2, p + "bg2.jpg", [ttl("01 GLOWY", "롬앤 <em>더 쥬시 래스팅 틴트</em>", ghost=True),
             cmp(("호수", "색감", "톤"), [("02 누카다미아", "내추럴 레드 브라운<small>MLBB 누드톤</small>", "웜톤"),
                                       ("03 베어 그레이프", "포도빛 핑크 베이지<small>차분한 컬러</small>", "쿨톤"),
                                       ("05 · 20", "쥬쥬브 · 쥬쥬피그<small>MLBB 좋아하면 함께 추천</small>", "MLBB")]),
             grid([cell("제형", "촉촉한 착색 · 유리알 광택", "fill wide", "3.5g")])]),
        card("ml", 3, p + "bg3.jpg", [ttl("02 VELVET", "롬앤 <em>제로 벨벳 틴트</em>"),
             cmp(("호수", "색감", "톤"), [("17 토스티 누드", "모래빛 웜톤 누드<small>베이스립</small>", "웜톤"),
                                       ("18 페탈 태슬", "흰기 연핑크 + 회색<small>쿨톤 베이스립</small>", "쿨톤")]),
             grid([cell("CHECK", "각질 부각 주의 · 립밤 먼저", "dark wide")])]),
        card("ml", 4, p + "bg4.jpg", [ttl("03 DEWY · 04 BLUR", "어뮤즈 &amp; <em>3CE</em>", ghost=True),
             cmp(("호수", "색감", "포인트"), [("어뮤즈 05 힙지로", "누드 피치 MLBB<small>햇빛 피해서 보관</small>", "베이스립"),
                                         ("3CE 레이다운", "차분한 MLBB", "블러"),
                                         ("3CE 디어마치", "탁기가 덜한 컬러", "봄웜"),
                                         ("3CE 체이싱 로즈", "생기 있는 로즈 MLBB", "블러")])]),
        card("ml", 5, p + "bg5.jpg", [ttl("HOW TO", "뽀용 멀멀립 <em>바르는 법</em>"),
             steps([("립밤 바르고 휴지로 살짝 누르기", "1~2분 뒤에"), ("틴트는 입술 안쪽에만 콕콕", ""),
                    ("손가락으로 톡톡 경계 흐리기", ""), ("컨실러로 라인 살짝 지우기", "발색은 입술색 · 조명에 따라 달라요")])]),
    ]


def set_ig():
    p = "photos/ingr/"
    return "성분 비교 카드뉴스", [
        card("ig", 1, p + "bg1.jpg", [ttl("BEAUTY LAB", "비슷한 성분<br><em>차이 비교</em>", hero=True),
             row(p + "bg2.jpg", [cell("TONE", "글루타치온<br>vs 나이아신", "fill"), cell("TONE", "비타민C 유도체<br>알부틴"),
                                 cell("BARRIER", "세라마이드<br>히알루론산"), cell("BARRIER", "판테놀<br>스쿠알란")])], top=True),
        card("ig", 2, p + "bg2.jpg", [ttl("01 TONE CARE", "톤 케어 성분 <em>비교</em>", ghost=True),
             cmp(("성분", "특징", "미백 고시"), [("글루타치온", "항산화 성분으로 인기<small>단독으로는 미백 기능성 표시 어려움</small>", "X"),
                                           ("나이아신아마이드", "데일리로 무난한 성분", "O"),
                                           ("비타민C 유도체", "순수 비타민C보다 안정적<small>고시 성분 4종</small>", "O"),
                                           ("알부틴", "미백 기능성 고시 성분", "O")]),
             grid([cell("CHECK", "미백 제품은 기능성 화장품 문구 확인", "dark wide")])]),
        card("ig", 3, p + "bg3.jpg", [ttl("02 BARRIER", "보습 장벽 성분 <em>비교</em>"),
             cmp(("성분", "역할", "타입"), [("세라마이드", "각질층 지질 채우기<small>장벽이 약할 때 가장 직접적</small>", "장벽"),
                                         ("히알루론산", "수분을 끌어당겨 붙잡기", "수분"),
                                         ("판테놀", "수분 유지 · 진정 돕기", "진정"),
                                         ("스쿠알란", "유분막으로 수분 증발 줄이기", "오일")])]),
        card("ig", 4, p + "bg4.jpg", [ttl("03 MATCH", "피부 고민별 <em>성분 조합</em>", ghost=True),
             grid([cell("칙칙한 톤", "나이아신아마이드<br>비타민C 유도체", "fill"), cell("속당김", "히알루론산<br>판테놀"),
                   cell("장벽이 약할 때", "세라마이드<br>판테놀"), cell("겉이 거칠 때", "스쿠알란<br>세라마이드"),
                   cell("TIP", "톤 케어 하나 + 장벽 케어 하나", "wide")])]),
        card("ig", 5, p + "bg5.jpg", [ttl("TIP", "일리의 <em>성분 고르기 꿀팁</em>"),
             steps([("기능성 화장품 문구부터 확인", "미백은 고시 성분 기준"), ("새 성분은 한 번에 하나씩", ""),
                    ("톤 케어 하는 날엔 선크림", ""), ("자극이 느껴지면 장벽 케어 먼저", "심하면 피부과 전문의와 상담")])], soft=True),
    ]


SETS = {"ss": ("seongsu", set_ss), "wf": ("winterfesta", set_wf), "gf": ("gift", set_gf),
        "dr": ("dryskin", set_dr), "ml": ("mlbb", set_ml), "ig": ("ingredient", set_ig)}

if __name__ == "__main__":
    for key in (sys.argv[1:] or SETS):
        name, fn = SETS[key]
        title, cards = fn()
        head = themed(BASE, THEMES[key]).replace("<title>", "<title>", 1)
        head = head[:head.index("<title>") + 7] + title + head[head.index("</title>"):]
        html = head + EXTRA_CSS + "</head>\n<body>\n" + "".join(cards) + "</body>\n</html>\n"
        (HERE / f"cards-{name}.html").write_text(html, encoding="utf-8")
        print(f"cards-{name}.html", len(cards), "cards")
