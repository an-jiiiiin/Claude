"""Write cards-<set>.html for the 4 follow-up posts, reusing the look of cards-goldbread.html.

Run: python3 make_cards.py && for f in cards-ovp cards-cmp cards-prf cards-stl; do node render.js $f.html; done
Every card is 1080x1080 (Naver mobile list thumbnails crop to a square).
"""
import re
from pathlib import Path

ROOT = Path(__file__).parent
base = (ROOT / "cards-goldbread.html").read_text(encoding="utf-8")
head = base[: base.index("</head>")]

EXTRA = """<style>
/* ── 후속 편 전용 컴포넌트 ── */
.duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}
.duo figure{margin:0;display:flex;flex-direction:column;gap:16px}
.duo .plate{height:340px;aspect-ratio:auto;padding:28px}
.duo figcaption{font-size:30px;font-weight:800;text-align:center}
.duo figcaption em{font-style:normal;color:#F5C76B}
.cmp{display:flex;flex-direction:column;gap:12px}
.cmp div{display:grid;grid-template-columns:200px minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:center;
  padding:20px 28px;border-radius:22px;background:rgba(255,255,255,.13);border:2px solid rgba(255,255,255,.2);backdrop-filter:blur(16px)}
.cmp div.h{background:rgba(168,116,26,.92);border-color:rgba(245,199,107,.4)}
.cmp b{font-size:26px;font-weight:800;color:#F5C76B}
.cmp div.h b,.cmp div.h span{color:#fff}
.cmp span{font-size:30px;font-weight:800;letter-spacing:-.02em;line-height:1.3}
.cmp span small{display:block;font-size:20px;font-weight:600;color:rgba(255,255,255,.75);margin-top:4px}
.ing{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px 24px}
.ing div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:18px 24px;border-radius:18px;
  background:rgba(255,255,255,.13);border:2px solid rgba(255,255,255,.2);backdrop-filter:blur(16px)}
.ing b{font-size:28px;font-weight:700}
.ing span{font-size:28px;font-weight:800;color:#F5C76B;font-variant-numeric:tabular-nums;white-space:nowrap}
.steps{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.steps.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.steps li{display:flex;gap:20px;align-items:center;padding:18px 24px;border-radius:20px;
  background:rgba(255,255,255,.13);border:2px solid rgba(255,255,255,.2);backdrop-filter:blur(16px)}
.steps li>b{flex:none;width:48px;height:48px;border-radius:14px;background:#F5C76B;color:#22180A;display:grid;place-items:center;font-size:26px;font-weight:900}
.steps li span{font-size:28px;font-weight:800;letter-spacing:-.02em;line-height:1.3}
.steps li small{display:block;font-size:21px;font-weight:600;color:rgba(255,255,255,.78);margin-top:2px}
.note{font-size:24px;font-weight:700;color:#F5C76B;text-align:center}
.lead{max-width:none}
</style>
"""


def card(cid, bg, body, cls="", pos="center"):
    return (f'<section class="card is-photo{cls}" id="{cid}">\n'
            f'  <div class="bg" style="background-image:url(photos/{bg});background-position:{pos}"></div>\n'
            f'  <div class="c-body"><div class="stack">{body}</div></div>\n</section>\n')


def ttl(chip, title, hero=False, ghost=False, lead=""):
    t = "h1" if hero else "h2"
    c = "hero" if hero else "h1"
    g = " ghost" if ghost else ""
    l = f'<p class="lead">{lead}</p>' if lead else ""
    return f'<div class="ttl"><span class="chip{g}">{chip}</span><{t} class="{c}">{title}</{t}>{l}</div>'


def row(img, alt, cells):
    return (f'<div class="row"><div class="plate"><img src="photos/product/{img}" alt="{alt}"></div>'
            f'<div class="cells">{cells}</div></div>')


def cell(k, v, fill=False, num=False, wide=False):
    cls = "cell" + (" fill" if fill else "") + (" wide" if wide else "")
    val = f'<span class="num">{v}</span>' if num else f'<span class="v">{v}</span>'
    return f'<div class="{cls}"><span class="k">{k}</span>{val}</div>'


def steps(items, two=False):
    li = "".join(f"<li><b>{i}</b><span>{a}{f'<small>{b}</small>' if b else ''}</span></li>" for i, (a, b) in enumerate(items, 1))
    return f'<ol class="steps{" two" if two else ""}">{li}</ol>'


def ing(items):
    return '<div class="ing">' + "".join(f"<div><b>{a}</b><span>{b}</span></div>" for a, b in items) + "</div>"


def cmp(rows):
    out = []
    for i, (a, b, c) in enumerate(rows):
        out.append(f'<div class="{"h" if i == 0 else ""}"><b>{a}</b><span>{b}</span><span>{c}</span></div>')
    return '<div class="cmp">' + "".join(out) + "</div>"


SETS = {
    "ovp": [
        card("ov-1", "dough-rise.jpg", ttl("BAKING BASICS", "오븐 vs <em>발효기</em><br>뭐가 달라?", hero=True)
             + '<div class="duo"><figure><div class="plate"><img src="photos/product/oven.png" alt="오븐"></div>'
               '<figcaption>굽는 <em>오븐</em></figcaption></figure>'
               '<figure><div class="plate"><img src="photos/product/proofer.png" alt="발효기"></div>'
               '<figcaption>키우는 <em>발효기</em></figcaption></figure></div>', " top"),
        card("ov-2", "bg1.jpg", ttl("OVEN", "오븐은 <em>굽는</em> 기계", ghost=True)
             + row("oven.png", "오븐", cell("쓰는 온도", "150~<br>250℃", fill=True) + cell("핵심", "열풍 순환<br>고르게 굽기")
                   + cell("하는 일", "굽기 · 데우기<br>건조") + cell("필요한 빵", "모든<br>베이킹"))),
        card("ov-3", "baskets.jpg", ttl("PROOFER", "발효기는 <em>키우는</em> 기계")
             + row("proofer.png", "발효기", cell("쓰는 온도", "25~40℃", fill=True) + cell("습도", "70~90%<br>유지")
                   + cell("하는 일", "1차 · 2차<br>발효") + cell("필요한 빵", "이스트<br>넣는 빵"))),
        card("ov-4", "bg4.jpg", ttl("COMPARE", "한눈에 <em>비교</em>", ghost=True)
             + cmp([("구분", "오븐", "발효기"), ("온도", "150~250℃", "25~40℃"), ("습도", "거의 조절 안 함", "70~90%"),
                    ("목적", "익히기", "부풀리기"), ("시간", "10~50분", "30분~2시간")])),
        card("ov-5", "loaves.jpg", ttl("CHECK", "오븐 발효 기능 <em>아쉬운 점</em>")
             + steps([("습도 조절이 약해요", "반죽 겉이 마르기 쉬워요"), ("굽기 전 반죽을 꺼내야 해요", "예열 10~15분 동안 식거나 과발효"),
                      ("한 판씩만 돌릴 수 있어요", "발효 중엔 오븐을 못 써요")])
             + '<p class="note">빵을 자주 굽는다면 발효기는 따로!</p>', " soft"),
    ],
    "cmp": [
        card("cm-1", "bg2.jpg", ttl("OVEN COMPARE", "제빵 오븐<br><em>4종 비교</em>", hero=True)
             + row("oven.png", "골드오븐", cell("01", "골드오븐", fill=True) + cell("02", "우녹스<br>샵프로")
                   + cell("03", "에카<br>EKF 423") + cell("04", "스메그<br>ALFA43")), " top"),
        card("cm-2", "loaves.jpg", ttl("CHECK POINT", "오븐 고를 때 <em>볼 5가지</em>", ghost=True)
             + steps([("단수 · 팬 크기", "한 번에 몇 판, 어떤 팬"), ("온도 범위", "최고 온도 · 저온 가능 여부"),
                      ("스팀", "하드계열 · 겉바삭"), ("전력", "3kW 안팎 감당되는지"), ("A/S", "국내 공식 서비스센터")])),
        card("cm-3", "bg4.jpg", ttl("SPEC", "4단 컨벡션 <em>비교표</em>")
             + cmp([("브랜드", "핵심 스펙", "가격"), ("골드오븐", "최고 300℃<small>8가지 모드</small>", "195만 원"),
                    ("우녹스 샵프로", "460×330 팬 4단<small>국내 공식 A/S</small>", "260~270만 원"),
                    ("에카 EKF 423", "30~260℃ · 스팀<small>429×345 팬 4단</small>", "242만 원"),
                    ("스메그 ALFA43", "50~250℃<small>435×320 팬 4단</small>", "국내가 확인")])),
        card("cm-4", "bg3.jpg", ttl("ILLI PICK", "용도별 <em>오븐 추천</em>", ghost=True)
             + steps([("골드오븐", "피자 · 고온 굽기까지 한 대로"), ("우녹스 샵프로", "카페에서 매일 많이 굽는다"),
                      ("에카 EKF 423", "스팀 · 프로그램으로 레시피 고정"), ("스메그 ALFA43", "이미 스메그 팬 · 발효기가 있다")])),
        card("cm-5", "bg5.jpg", ttl("BEFORE BUY", "사기 전 <em>체크리스트</em>")
             + steps([("전기 용량", "대부분 3kW 안팎"), ("가진 팬이 맞는 규격인지", ""), ("설치 자리 깊이", "대부분 60~72cm"),
                      ("국내 정식 수입 · 공식 A/S", ""), ("개봉 후 반품 조건", "오븐류는 반품 불가인 곳이 많아요")]), " soft"),
    ],
    "prf": [
        card("pf-1", "saltbread.jpg", ttl("HOME BAKING", "발효기<br><em>써야 하는 이유</em>", hero=True,
                                           lead="+ 소금빵 · 머랭롤 만드는 법"), " top", "center 40%"),
        card("pf-2", "dough-rise.jpg", ttl("WHY PROOFER", "발효기 <em>써야 하는 이유</em>", ghost=True)
             + row("proofer.png", "발효기", cell("레시피가 같아도", "발효가 다르면<br>다른 빵", fill=True, wide=True)
                   + cell("온도 고정", "계절 상관없이<br>같은 결과") + cell("습도 유지", "70~90%<br>겉 마름 방지"))),
        card("pf-3", "saltbread.jpg", ttl("SALT BREAD", "소금빵 <em>재료</em>")
             + ing([("강력분", "250g"), ("설탕", "15g"), ("소금", "5g"), ("인스턴트 이스트", "4g"), ("물", "165g"),
                    ("반죽용 버터", "15g"), ("속 버터", "8g × 8개"), ("토핑", "굵은 소금")])
             + '<p class="note">8개 분량 · 속 버터는 차갑게 막대 모양</p>', pos="center 75%"),
        card("pf-4", "bg3.jpg", ttl("PROCESS", "소금빵 <em>6단계</em>", ghost=True)
             + steps([("반죽", "버터는 나중에 · 반죽 온도 26~27℃"), ("1차 발효", "27℃ · 75% · 50~60분"),
                      ("분할 · 휴지", "8개 · 물방울 모양 · 15분"), ("성형", "25cm로 밀고 버터 넣어 말기"),
                      ("2차 발효", "30~32℃ · 75~80% · 30~40분"), ("굽기", "소금 올려 200~210℃ · 12~15분")], two=True)
             + '<p class="note">2차 발효는 32℃를 넘기지 마세요 · 버터가 녹아요</p>'),
        card("pf-5", "bg5.jpg", ttl("BONUS", "머랭롤 <em>만드는 법</em>")
             + ing([("흰자", "4개 (140g)"), ("설탕", "180g"), ("옥수수전분", "1작은술"), ("레몬즙", "1작은술")])
             + steps([("뿔이 설 때까지 휘핑", "설탕은 3~4번 나눠서"), ("33×23cm 팬에 펴서 굽기", "170℃ 10분 → 150℃ 15분"),
                      ("크림 · 과일 올려 말기", "냉장 1시간 휴지")]), " soft"),
    ],
    "stl": [
        card("st-1", "stollen1.jpg", ttl("CHRISTMAS", "슈톨렌<br><em>만드는 법</em>", hero=True,
                                          lead="과일 절임부터 숙성 · 보관까지"), " top"),
        card("st-2", "stollen2.jpg", ttl("INGREDIENTS", "슈톨렌 <em>재료</em>", ghost=True)
             + ing([("강력분", "250g"), ("우유", "100g"), ("이스트", "6g"), ("설탕", "40g"), ("소금", "3g"),
                    ("노른자", "1개"), ("무염버터", "100g"), ("구운 아몬드", "40g"), ("럼 절임 과일", "230g"), ("마지팬 (선택)", "120g")])
             + '<p class="note">2개 분량 · 과일은 하루 전 럼 40ml에 절이기</p>'),
        card("st-3", "dough-rise.jpg", ttl("PROCESS", "슈톨렌 <em>8단계</em>")
             + steps([("과일 절임", "하룻밤 이상"), ("사전반죽", "28℃ · 30분"), ("본반죽", "버터 넣어 매끈하게"),
                      ("과일 넣기", "저속으로 살살"), ("1차 발효", "28℃ · 75% · 60~90분"), ("성형", "마지팬 넣고 접기"),
                      ("2차 발효", "30℃ · 75% · 40~50분"), ("굽기", "170℃ · 40~45분")], two=True)),
        card("st-4", "stollen1.jpg", ttl("COATING", "하얀 옷 <em>입히기</em>", ghost=True)
             + steps([("뜨거울 때 녹인 버터 듬뿍", "오븐에서 꺼내자마자"), ("버터 2~3번 반복", "스며들면 또 바르기"),
                      ("설탕 코팅", "버터 위에 골고루"), ("슈가파우더 두껍게", "완전히 식은 뒤")]), pos="70% center"),
        card("st-5", "stollen2.jpg", ttl("KEEP", "숙성 · 보관 · <em>먹는 법</em>")
             + steps([("랩으로 꽁꽁 · 서늘한 곳", "1~3주 숙성"), ("가운데를 잘라 얇게", "양쪽에서 한 조각씩"),
                      ("잘린 면끼리 붙여 보관", "마르지 않게 다시 싸 두기"), ("선물 포장", "유산지 + 리본")]), " soft"),
    ],
}

for name, cards in SETS.items():
    (ROOT / f"cards-{name}.html").write_text(head + EXTRA + "</head>\n<body>\n" + "".join(cards) + "</body>\n</html>\n",
                                             encoding="utf-8")
    print("wrote", f"cards-{name}.html", len(cards), "cards")
