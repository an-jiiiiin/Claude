"""바른생각 12월 미션 카드뉴스 (일상 · 뷰티 세트와 같은 정사각형 그리드 규칙)

- 1080×1080, 상단 · 하단 미니 글자 없음, 사방 80px, 8px 배수 간격
- 카드 = 제목 블록(칩 + 제목) + 그리드 블록
- 사진: 바른생각 공식 인스타그램 SOX-MAS 이벤트 이미지(photos/soxmas/)
사용: python3 make_brsg_cards.py [soxmas|hotfit|baettasun] → cards-<key>.html, 이어서 node render.js cards-<key>.html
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

def dark_css(o):
    return ("<style>\n.is-photo.soft .bg{filter:blur(8px) saturate(1.05);transform:scale(1.08)}\n"
            f".is-photo .bg::after,.is-photo.top .bg::after{{background:linear-gradient(180deg,rgba({o},.74) 0%,rgba({o},.66) 50%,rgba({o},.80) 100%)}}\n"
            "</style>\n")


# 12월 미션 1 · 바른생각 핫핏 (사진: 직접 찍은 사진 photos/hotfit/)
HF = dict(accent="#FFC4B5", dark="#2A0E08", overlay="40,12,6", fill="226,65,42", brand="#E2412A",
          deep="#B93220", tint="#FDECE8", ink="#1E1C1C", line="#F4D9D3", muted="#8A706B", accent_rgb="255,196,181")
H = "photos/hotfit/"
HF_CARDS = [
    card("hf", 1, H + "p3.jpg", [ttl("HOT FIT", "바른생각<br><em>핫핏</em>", hero=True),
         row(H + "p1.jpg", [cell("특징", "발열<br>워밍 윤활제", "fill"), cell("소재", "천연<br>라텍스"),
                            cell("사용감", "끈적임 없이<br>산뜻"), cell("구매", "올리브영")])], top=True, soft=True),
    card("hf", 2, H + "p4.jpg", [ttl("01 POINT", "따뜻함을 더한 <em>3가지</em>", ghost=True),
         steps([("WARMING LUBRICANT", "워밍 윤활제로 따뜻하고 부드러워요"),
                ("NATURAL LATEX", "천연 라텍스라 신축성이 좋아요"),
                ("MORE FRESH", "수용성 윤활제라 끈적임 없이 산뜻해요")])], soft=True),
    card("hf", 3, H + "p2.jpg", [ttl("02 SPEC", "한눈에 보는 <em>스펙</em>"),
         grid([numcell("길이", "180", "mm", "fill", "이상"), numcell("폭", "52", "mm", "", "표기 기준"),
               cell("구성", "10개입 · 개별 포장", "wide", "작고 얇아 파우치에 쏙"),
               cell("인증", "ISO 4074 · 식약처 GMP", "wide", "생체적합성 시험 · 전기 검사 완료")])], soft=True),
    card("hf", 4, H + "p5.jpg", [ttl("03 DESIGN", "박스부터 <em>깔끔하게</em>", ghost=True),
         row(H + "p4.jpg", [cell("박스", "화이트 +<br>레드 불꽃", "fill"), cell("개별 포장", "레드 파우치"),
                            cell("로고", "하얀<br>불꽃"), cell("뒷면", "제조번호<br>유통기한")])], soft=True),
    card("hf", 5, H + "p6.jpg", [ttl("CHECK", "사용 전 <em>꼭 확인</em>"),
         sched([("고무 알레르기가 있다면", "천연 라텍스 제품", "의사 상담"), ("한 번에 한 개", "일회용 제품", "1회"),
                ("직사광선은 피해서", "서늘하고 건조한 곳", "보관"), ("올바르게 사용하기", "임신 · 성병 위험을 줄여요", "필수")])], soft=True),
]

# 12월 미션 2 · 바른생각 배-따순생각 (사진: 직접 찍은 사진 photos/baettasun/)
BT = dict(accent="#FFE04A", dark="#2B1604", overlay="43,22,4", fill="224,123,18", brand="#E07B12",
          deep="#B8620A", tint="#FFF1DF", ink="#1E1C1C", line="#F5E1C8", muted="#8A7660", accent_rgb="255,224,74")
B = "photos/baettasun/"
BT_CARDS = [
    card("bt", 1, B + "p5.jpg", [ttl("WARM PATCH", "바른생각<br><em>배-따순생각</em>", hero=True),
         row(B + "p1.jpg", [cell("지속", "약<br>12시간", "fill"), cell("온열감", "약<br>45°C"),
                            cell("사이즈", "복부를 감싸는<br>큰 사이즈"), cell("구성", "8개입<br>대용량")])], top=True, soft=True),
    card("bt", 2, B + "p4.jpg", [ttl("01 POINT", "아랫배 온열패치 <em>포인트</em>", ghost=True),
         grid([numcell("지속시간", "12", "시간", "fill", "약 12시간 온기 유지"), numcell("온열감", "45", "°C", "", "따뜻한 온열감"),
               cell("사이즈", "복부를 감싸는 큰 사이즈", "wide"),
               cell("첨가", "따뜻한 성질의 한약재", "wide", "무향이라 출근길에도 부담 없어요")])], soft=True),
    card("bt", 3, B + "p6.jpg", [ttl("02 HOW TO", "이렇게 <em>붙여요</em>"),
         steps([("겉 봉지를 뜯고 패치 꺼내기", "사용 직전에 뜯어요"), ("뒷면 이형지 벗기기", ""),
                ("속옷 위에 붙이기", "피부에 직접 닿지 않게"), ("1시간에 한 번 피부 확인", "")])], soft=True),
    card("bt", 4, B + "p7.jpg", [ttl("03 PACKAGE", "올리브영 <em>단독 기획</em>", ghost=True),
         row(B + "p2.jpg", [cell("구성", "8개입<br>대용량", "fill"), cell("향", "무향"),
                            cell("타입", "붙이는<br>파스형"), cell("포장", "하나씩<br>개별 포장")])], soft=True),
    card("bt", 5, B + "p3.jpg", [ttl("CHECK", "저온 화상 <em>주의</em>"),
         sched([("피부에 직접 붙이지 않기", "꼭 속옷 위에", "필수"), ("잘 때는 사용하지 않기", "최고 온도 54°C 이하", "주의"),
                ("전기장판 · 난방 기구와 함께 X", "온도가 급히 올라가요", "주의"), ("뜨겁다고 느껴지면", "바로 떼고 사용 중지", "즉시")])], soft=True),
]

SETS = {"soxmas": ("바른생각 SOX-MAS 카드뉴스", SX, SX_CSS, CARDS),
        "hotfit": ("바른생각 핫핏 카드뉴스", HF, dark_css(HF["overlay"]), HF_CARDS),
        "baettasun": ("바른생각 배-따순생각 카드뉴스", BT, dark_css(BT["overlay"]), BT_CARDS)}

if __name__ == "__main__":
    import sys
    for key in (sys.argv[1:] or SETS):
        title, theme, css, cards = SETS[key]
        head = themed(BASE, theme)
        head = head[:head.index("<title>") + 7] + title + head[head.index("</title>"):]
        html = head + EXTRA_CSS + css + "</head>\n<body>\n" + "".join(cards) + "</body>\n</html>\n"
        (HERE / f"cards-{key}.html").write_text(html, encoding="utf-8")
        print(f"cards-{key}.html", len(cards), "cards")
