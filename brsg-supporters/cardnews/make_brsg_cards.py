"""바른생각 12월 미션 카드뉴스 (일상 · 뷰티 세트와 같은 정사각형 그리드 규칙)

- 1080×1080, 상단 · 하단 미니 글자 없음, 사방 80px, 8px 배수 간격
- 카드 = 제목 블록(칩 + 제목) + 그리드 블록
- 사진: 바른생각 공식 인스타그램 SOX-MAS 이벤트 이미지(photos/soxmas/)
사용: python3 make_brsg_cards.py → cards-soxmas.html, 이어서 node render.js cards-soxmas.html
"""
from pathlib import Path
from make_life_cards import BASE, EXTRA_CSS, themed, ttl, cell, numcell, row, grid, steps, sched, card

HERE = Path(__file__).parent
SX = dict(accent="#FFE14D", dark="#2A0B0A", overlay="44,8,8", fill="229,50,45", brand="#E5322D",
          deep="#B4231F", tint="#FDECEA", ink="#1E1C1C", line="#F2DCDA", muted="#8A7270", accent_rgb="255,225,77")
P = "photos/soxmas/"
# 공식 이미지가 밝은 노랑 · 빨강 일러스트라 흰 글자가 묻히지 않게 배경을 더 어둡게 덮어요
SX_CSS = """<style>
.is-photo.soft .bg{filter:blur(10px) saturate(1.1);transform:scale(1.08)}
.is-photo .bg::after,.is-photo.top .bg::after{background:linear-gradient(180deg,rgba(44,8,8,.78) 0%,rgba(44,8,8,.70) 50%,rgba(44,8,8,.82) 100%)}
</style>
"""

CARDS = [
    card("sx", 1, P + "p3.jpg", [ttl("SOX-MAS", "바른생각<br><em>SOX-MAS</em>", hero=True),
         row(P + "p1.jpg", [cell("기획전", "최대<br>50% 할인", "fill"), cell("배송", "BEST 라인<br>무료배송"),
                            cell("증정", "바른생각 양말<br>2세트"), cell("이벤트", "커플양말<br>100원")])], top=True, soft=True),
    card("sx", 2, P + "p4.jpg", [ttl("01 기획전", "SOX-MAS <em>기획전</em>", ghost=True),
         grid([numcell("할인", "50", "%", "fill", "최대 할인"), cell("배송", "무료배송", d="BEST 라인 구매 시"),
               cell("증정", "바른생각 양말 2세트", "wide", "매일 선착순 50명"),
               cell("어디서", "바른생각 네이버 스마트스토어", "wide")])], soft=True),
    card("sx", 3, P + "p2.jpg", [ttl("02 EVENT", "내 트리에 <em>양말 걸기</em>"),
         steps([("이름만 입력하면 내 트리 완성", "이벤트 페이지에서 바로"), ("링크를 친구 · 연인에게 공유", ""),
                ("친구가 양말과 메시지를 걸어 줘요", "많이 걸릴수록 트리가 따뜻해져요"),
                ("12/7부터 양말 받기 클릭", "")])], soft=True),
    card("sx", 4, P + "p5.jpg", [ttl("03 100원", "커플양말 2세트 <em>100원</em>", ghost=True),
         row(P + "p4.jpg", [cell("STEP 1", "스토어<br>알림받기", "fill"), cell("STEP 2", "이벤트 상품<br>5개 찜하기"),
                            cell("STEP 3", "라운지<br>가입"), cell("혜택", "4종 랜덤<br>무료배송")])], soft=True),
    card("sx", 5, P + "p3.jpg", [ttl("CHECK", "참여 전 <em>꼭 확인</em>"),
         sched([("양말 받기", "11/30~12/6은 트리 만들기만", "12/7부터"), ("매일 선착순 50명", "소진 시 조기 종료", "~12/31"),
                ("1인 1회", "네이버 ID 기준", "1회"), ("커플양말 4종 중 랜덤", "순차 출고", "무료배송")])], soft=True),
]

if __name__ == "__main__":
    head = themed(BASE, SX)
    head = head[:head.index("<title>") + 7] + "바른생각 SOX-MAS 카드뉴스" + head[head.index("</title>"):]
    html = head + EXTRA_CSS + SX_CSS + "</head>\n<body>\n" + "".join(CARDS) + "</body>\n</html>\n"
    (HERE / "cards-soxmas.html").write_text(html, encoding="utf-8")
    print("cards-soxmas.html", len(CARDS), "cards")
