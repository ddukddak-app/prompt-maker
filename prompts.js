/* 뚝딱 프롬프트 — 데이터
   window.PROMPT_THEMES: 13개 테마
   window.PROMPT_TEMPLATES: 13개 테마 × 10개 = 정확히 130개 (고유 id)

   규칙
   1) tpl 은 압축 영문 JSON. 이미지 안에 실제로 그려질 한글 문구만 "..." 안에 한글로 남긴다.
   2) 인물 테마(1~11)의 모든 tpl 에는 "EXACT same person ..." 얼굴 고정 규칙이 들어간다.
      두 번 등장하는 템플릿(dual:true)에는 "both_figures_same_person" 이 반드시 들어간다.
   3) 비인물 테마(12~13)의 모든 tpl 에는 "EXACT same subject (pet/food/car/object/scene) ..." 규칙이 들어간다.
   4) 필드(fields)의 key 는 tpl 안의 {key} 를 모두 치환한다. options 가 있으면 선택형(영문 값 저장),
      없으면 텍스트형(한글 그대로 그림 속 문구로 들어감).
   5) preview (선택): "previews/{id}.jpg" 예시 이미지 경로. 있으면 카드와 상세 시트에 실제 예시 그림이 보인다.
      없으면 카드에는 같은 비율의 테마 컬러 포스터가 대신 보인다.
*/

/* ── 공용 선택지 (선택형 빈칸) ───────────────────────────── */
window.PROMPT_OPTIONS = {
  WEAR: [
    { l: "패딩 조끼 + 츄리닝", v: "a padded vest over a tracksuit" },
    { l: "등산복 + 배낭", v: "hiking clothes and a small backpack" },
    { l: "깔끔한 정장", v: "a neat business suit" },
    { l: "후드티 + 반바지", v: "a hoodie and shorts" },
    { l: "한복", v: "a traditional hanbok" },
    { l: "교복", v: "a school uniform" },
    { l: "캐주얼 재킷 + 청바지", v: "a casual jacket and jeans" },
    { l: "편한 집안옷", v: "comfy loungewear" }
  ],
  PROP: [
    { l: "아이스 아메리카노", v: "a plastic cup of iced americano" },
    { l: "편의점 비닐봉투", v: "a convenience store plastic bag" },
    { l: "등산 스틱", v: "a pair of trekking poles" },
    { l: "장바구니", v: "a reusable grocery bag" },
    { l: "핸드폰", v: "a smartphone" },
    { l: "커피 한 잔", v: "a warm cup of coffee" },
    { l: "빈손", v: "empty hands" }
  ],
  MOOD: [
    { l: "뿌듯한 미소", v: "a proud happy smile" },
    { l: "진지한 무표정", v: "a deadpan serious face" },
    { l: "억울한 표정", v: "a wronged teary look" },
    { l: "의기양양", v: "a confident triumphant grin" },
    { l: "활짝 웃음", v: "a big bright laugh" },
    { l: "썸타는 미소", v: "a shy charming smile" }
  ]
};

/* ── 13개 테마 ──────────────────────────────────────────── */
window.PROMPT_THEMES = [
  { id: "art",     name: "미술관·명화",       color: "#6D28D9", icon: "ti-art" },
  { id: "history", name: "조각·사극·역사",     color: "#B91C1C", icon: "ti-history" },
  { id: "ink",     name: "펜화·벽화·트릭아트", color: "#1F2937", icon: "ti-ink" },
  { id: "press",   name: "신문·잡지·포스터",   color: "#1D4ED8", icon: "ti-press" },
  { id: "tv",      name: "예능·뉴스·병맛",     color: "#BE185D", icon: "ti-tv" },
  { id: "goods",   name: "피규어·굿즈·상패",   color: "#A16207", icon: "ti-goods" },
  { id: "toon",    name: "만화·애니·캐릭터",   color: "#C2410C", icon: "ti-toon" },
  { id: "mini",    name: "미니어처·환상·여행", color: "#0F766E", icon: "ti-mini" },
  { id: "crew",    name: "우정·가족·모임",     color: "#15803D", icon: "ti-crew" },
  { id: "card",    name: "프로필·감성·카드",   color: "#57534E", icon: "ti-card" },
  { id: "japan",   name: "일본·레트로",       color: "#9F1239", icon: "ti-japan" },
  { id: "petfood", name: "반려동물·음식·맛집", color: "#7C2D12", icon: "ti-pet" },
  { id: "scene",   name: "자동차·사물·풍경",   color: "#0369A1", icon: "ti-scene" }
];

/* ── 130개 템플릿 ───────────────────────────────────────── */
window.PROMPT_TEMPLATES = [

  /* ═══════ 1. 미술관·명화 ═══════ */
  {
    id: "art-01", theme: "art", dual: true, preview: "previews/art-01.jpg",
    title: "갤러리 임파스토 유화",
    desc: "미술관 벽에 걸린 거대한 유화 속 나 + 뒷짐 지고 감상하는 나",
    tags: ["미술관", "유화", "임파스토", "감상", "인생샷", "갤러리"],
    fields: [
      { key: "plaque", label: "액자 명패 제목", def: "영원한 나" },
      { key: "outfit", label: "그림 속 의상", def: "a royal ceremonial robe with gold embroidery", options: [
        { l: "왕실 예복", v: "a royal ceremonial robe with gold embroidery" },
        { l: "정장", v: "a tailored dark suit" },
        { l: "한복", v: "a traditional hanbok" },
        { l: "화가 작업복", v: "a paint-stained artist smock" }
      ] },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a padded vest over a tracksuit", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic art gallery interior with a monumental impasto oil painting","scene":"a viewer seen from behind in the foreground wearing {wear}, gazing up at a giant ornate gold-frame canvas; inside the canvas the uploaded person appears from the chest up wearing {outfit}, thick palette-knife oil brushstrokes, dramatic chiaroscuro","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"warm museum spotlights, soft floor reflection","camera":"35mm eye level, shallow depth of field","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-02", theme: "art", dual: true, preview: "previews/art-02.jpg",
    title: "풍경 속 초대형 금테 유화",
    desc: "초대형 금테 풍경화 속 주인공으로 들어가 버린 나, 감상하는 나는 덤",
    tags: ["미술관", "풍경화", "금테", "계곡", "설산", "대형 액자"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "나의 계곡" },
      { key: "place", label: "그림 속 풍경", def: "a misty green valley with a waterfall", options: [
        { l: "안개 낀 계곡", v: "a misty green valley with a waterfall" },
        { l: "눈 덮인 설산", v: "snow-covered alpine peaks at sunrise" },
        { l: "단풍 숲", v: "a crimson autumn forest path" },
        { l: "해질녘 바다 절벽", v: "a sunset sea cliff with crashing waves" }
      ] },
      { key: "mood", label: "그림 속 표정", def: "a proud happy smile", options: window.PROMPT_OPTIONS.MOOD },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a neat business suit", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic museum gallery, giant golden-frame romantic landscape oil painting","scene":"a huge landscape oil painting fills the wall showing {place}; standing inside the painted landscape is the uploaded person, full body, wearing travel clothes with a {mood}; in the foreground the same person seen from behind in {wear} admires the painting","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"soft gallery ceiling light, varnished canvas sheen","camera":"24mm wide, eye level, deep focus","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-03", theme: "art", dual: true, preview: "previews/art-03.jpg",
    title: "루브르 명화 패러디",
    desc: "모나리자 자리를 꿰찬 나, 벨벳 로프 너머로 구경 온 것도 나",
    tags: ["루브르", "모나리자", "명화", "르네상스", "패러디", "미술관"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "모나 민수" },
      { key: "outfit", label: "그림 속 의상", def: "a dark Renaissance dress with a fine veil", options: [
        { l: "르네상스 드레스", v: "a dark Renaissance dress with a fine veil" },
        { l: "르네상스 귀족 예복", v: "a rich Renaissance nobleman doublet" },
        { l: "한복", v: "an elegant traditional hanbok" },
        { l: "정장", v: "a modern black suit" }
      ] },
      { key: "wear", label: "구경하는 나의 옷차림", def: "a hoodie and shorts", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic grand museum gallery, Renaissance oil masterpiece parody","scene":"a mysterious half-length Renaissance oil portrait in a gilded frame behind bulletproof glass: the uploaded person with a subtle enigmatic smile, folded hands, sfumato softness, wearing {outfit}; velvet rope, a few blurred tourists, and in front the same person in {wear} leaning in for a selfie","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"warm museum spotlights, glass reflections","camera":"35mm, candid eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-04", theme: "art", dual: false, preview: "previews/art-04.jpg",
    title: "고흐 별이 빛나는 밤 초상",
    desc: "소용돌이치는 별밤 한가운데 서 있는 나, 두꺼운 유화 붓질",
    tags: ["고흐", "별이 빛나는 밤", "초상", "후기인상파", "유화"],
    fields: [
      { key: "sign", label: "서명 문구", def: "별밤의 나 · 2026" },
      { key: "outfit", label: "의상", def: "a cobalt blue painter jacket", options: [
        { l: "파란 작업복", v: "a cobalt blue painter jacket" },
        { l: "정장", v: "a dark formal coat" },
        { l: "한복", v: "a deep blue hanbok" },
        { l: "겨울 코트", v: "a heavy winter coat and scarf" }
      ] },
      { key: "mood", label: "표정", def: "a proud happy smile", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"Vincent van Gogh oil painting, thick swirling impasto brushstrokes, starry night sky","scene":"a bust portrait of the uploaded person wearing {outfit} with {mood}, set against a swirling cobalt night sky with glowing yellow stars and a crescent moon, dark cypress trees, expressive halftone-like brushwork","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{sign}"],"lighting":"luminous moonlit yellow-blue contrast","camera":"painted portrait, chest-up","negative":"no different person, no celebrity, no generic face, no photo texture, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-05", theme: "art", dual: false, preview: "previews/art-05.jpg",
    title: "클림트 황금빛 초상",
    desc: "금박과 기하 패턴 속, 우아하게 빛나는 나의 초상",
    tags: ["클림트", "금박", "황금", "초상", "아르누보"],
    fields: [
      { key: "sign", label: "작품 문구", def: "황금빛 나" },
      { key: "outfit", label: "의상", def: "a golden geometric-pattern gown", options: [
        { l: "황금 기하무늬 드레스", v: "a golden geometric-pattern gown" },
        { l: "검은 정장", v: "a sharp black suit" },
        { l: "한복", v: "a royal hanbok with gold thread" },
        { l: "실크 가운", v: "a flowing silk robe" }
      ] },
      { key: "mood", label: "표정", def: "a shy charming smile", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"Gustav Klimt oil painting, gold leaf, ornate Byzantine mosaics, Art Nouveau","scene":"an elegant half-length portrait of the uploaded person with {mood}, wearing {outfit}, surrounded by shimmering gold leaf, spirals, eyes and geometric mosaic patterns, dark warm background, gilded frame edge visible","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{sign}"],"lighting":"rich golden glow, soft varnished oil","camera":"painted portrait, chest-up","negative":"no different person, no celebrity, no generic face, no photo texture, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-06", theme: "art", dual: true, preview: "previews/art-06.jpg",
    title: "수채화 전시회 + 감상",
    desc: "물 맑은 수채화 한 점으로 걸린 나, 손에 커피 들고 구경하는 나",
    tags: ["수채화", "전시회", "미술관", "감상", "화이트 갤러리"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "봄날의 민수" },
      { key: "prop", label: "감상하는 내 손에 든 것", def: "a warm cup of coffee", options: window.PROMPT_OPTIONS.PROP },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a casual jacket and jeans", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"bright white contemporary gallery, soft watercolor painting on textured cotton paper","scene":"a large luminous watercolor portrait of the uploaded person hanging on a white wall, wet-on-wet washes, loose ink outlines, delicate paper grain; in front the same person in {wear} stands from behind holding {prop}, head tilted, admiring it","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"bright diffused daylight, gallery shadows","camera":"35mm, eye level, soft focus","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-07", theme: "art", dual: false, preview: "previews/art-07.jpg",
    title: "인상파 정원 유화",
    desc: "모네의 정원에 앉아 있는 나, 반짝이는 초록빛 붓터치",
    tags: ["모네", "인상파", "정원", "유화", "야외", "꽃"],
    fields: [
      { key: "season", label: "정원 계절", def: "a lush summer garden in full bloom", options: [
        { l: "꽃 만발 여름", v: "a lush summer garden in full bloom" },
        { l: "벚꽃 흩날리는 봄", v: "a spring garden with drifting cherry blossoms" },
        { l: "단풍 물든 가을", v: "an autumn garden with red maple leaves" }
      ] },
      { key: "mood", label: "표정", def: "a big bright laugh", options: window.PROMPT_OPTIONS.MOOD },
      { key: "prop", label: "손에 든 소품", def: "a warm cup of coffee", options: window.PROMPT_OPTIONS.PROP }
    ],
    tpl: `{"task":"photo_transform","style":"Claude Monet impressionist oil painting, broken dappled light, loose visible brushwork","scene":"the uploaded person seated in {season}, wearing a straw hat and light summer clothes, holding {prop}, with {mood}, surrounded by blooming flowers and weeping willows, a small pond with water lilies","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","lighting":"warm afternoon dappled sunlight","camera":"painted outdoor scene, medium shot","negative":"no different person, no celebrity, no generic face, no photo texture, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-08", theme: "art", dual: true, preview: "previews/art-08.jpg",
    title: "흑백 목탄화 대형 액자",
    desc: "거대한 나무 액자 속 목탄화가 된 나, 옆에서 감상하는 나",
    tags: ["목탄화", "흑백", "스케치", "액자", "미술관", "드로잉"],
    fields: [
      { key: "plaque", label: "액자 명패", def: "목탄 속 나" },
      { key: "mood", label: "그림 속 표정", def: "a deadpan serious face", options: window.PROMPT_OPTIONS.MOOD },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a padded vest over a tracksuit", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"black and white charcoal drawing on textured paper, huge dark wooden frame, gallery wall","scene":"a big charcoal portrait of the uploaded person with {mood}, smudged shadows, bold cross-hatching, eraser highlights; beside it the real same person in {wear} stands looking up with arms crossed","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"cool gallery light, monochrome tones","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no color, no watermark","aspect":"4:5"}`
  },
  {
    id: "art-09", theme: "art", dual: true, preview: "previews/art-09.jpg",
    title: "팝아트 앤디워홀 4분할",
    desc: "네 가지 색으로 복제된 나, 앤디워홀 스튜디오 감성",
    tags: ["팝아트", "앤디워홀", "4분할", "네온", "실크스크린"],
    fields: [
      { key: "palette", label: "컬러 팔레트", def: "hot pink, acid yellow, cyan and lime green", options: [
        { l: "네온 핑크·노랑·시안·라임", v: "hot pink, acid yellow, cyan and lime green" },
        { l: "파스텔 4색", v: "soft pastel pink, mint, butter yellow and lavender" },
        { l: "흑백 + 레드", v: "black, white and vivid red" }
      ] },
      { key: "sign", label: "하단 문구", def: "나 × 4" },
      { key: "mood", label: "표정", def: "a deadpan serious face", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"Andy Warhol pop art screen print, 2x2 grid of four identical portrait panels","scene":"a 4-panel pop art portrait of the uploaded person with {mood} in each panel, flattened colors, bold black outlines, halftone dots, each panel using a different colorway from {palette}","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"all four panels MUST show the exact same uploaded person","text_in_image":["{sign}"],"lighting":"flat graphic studio color","camera":"square poster layout","negative":"no different person, no celebrity, no generic face, no photo realism, no watermark","aspect":"1:1"}`
  },
  {
    id: "art-10", theme: "art", dual: true, preview: "previews/art-10.jpg",
    title: "유화 천장 프레스코화",
    desc: "천장에 그려진 나를 바닥에서 올려다보는 순간, 미켈란젤로풍",
    tags: ["천장화", "프레스코", "바로크", "미술관", "구름", "천사"],
    fields: [
      { key: "ribbon", label: "리본 문구", def: "민수, 하늘을 그리다" },
      { key: "pose", label: "천장 속 포즈", def: "leaning down from the clouds and reaching out a hand", options: [
        { l: "구름에서 손 내밀기", v: "leaning down from the clouds and reaching out a hand" },
        { l: "구름 위에서 손 흔들기", v: "sitting on a cloud and waving cheerfully" },
        { l: "팔짱 끼고 내려다보기", v: "standing above with arms crossed, looking down" }
      ] },
      { key: "wear", label: "바닥의 나 옷차림", def: "hiking clothes and a small backpack", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"Baroque ceiling fresco, oil painting on plaster, painted angels and swirling clouds","scene":"a low-angle view of an ornate palace ceiling covered by a grand fresco: the uploaded person deified among clouds, {pose}, flowing drapery, cherubs around, a painted ribbon; far below on the marble floor the same person in {wear} looks up with mouth open","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the ceiling fresco figure and the real viewer below MUST be the exact same uploaded person","text_in_image":["{ribbon}"],"lighting":"dramatic god rays through high windows","camera":"ultra wide low angle","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 2. 조각·사극·역사 ═══════ */
  {
    id: "hist-01", theme: "history", dual: true, preview: "previews/hist-01.jpg",
    title: "고대 로마 대리석 철학자",
    desc: "박물관 대리석 조각상이 된 나, 옆에서 똑같이 따라 하는 나",
    tags: ["로마", "대리석", "조각상", "철학자", "박물관", "토가"],
    fields: [
      { key: "plaque", label: "받침대 명패", def: "철학자 민수" },
      { key: "pose", label: "조각상 포즈", def: "one hand on the chin in deep thought", options: [
        { l: "턱 괴고 생각", v: "one hand on the chin in deep thought" },
        { l: "팔짱 끼고", v: "standing with arms crossed" },
        { l: "손바닥 내밀기", v: "extending an open palm in greeting" }
      ] },
      { key: "wear", label: "옆에 선 나의 옷차림", def: "a hoodie and shorts", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic museum hall, life-size ancient Roman white marble statue with fine weathered stone texture","scene":"a classical marble statue of the uploaded person in a draped toga, {pose}, standing on a carved stone pedestal; beside it the real same person in {wear} mimics the statue pose grinning for a photo","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the statue figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"warm museum spotlights, marble highlights","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-02", theme: "history", dual: true, preview: "previews/hist-02.jpg",
    title: "조선시대 어진 (곤룡포)",
    desc: "박물관에 걸린 내 어진 + 아이스 아메리카노 들고 뿌듯하게 구경",
    tags: ["조선", "어진", "곤룡포", "왕", "사극", "익선관"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "민수대왕 어진" },
      { key: "prop", label: "들고 있는 소품", def: "a plastic cup of iced americano", options: window.PROMPT_OPTIONS.PROP },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a padded vest over a tracksuit", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"Joseon dynasty royal portrait (Eojin) on aged silk scroll, museum display with glass and wooden frame","scene":"a dignified royal portrait of the uploaded person as a Joseon king: crimson gonryongpo dragon robe, black ikseongwan crown with gold ornaments, hands folded inside wide sleeves, seated on a red royal cushion; outside the frame the real same person in {wear} stands holding {prop}, looking up proudly","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"soft museum spotlight, warm silk tone","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-03", theme: "history", dual: true, preview: "previews/hist-03.jpg",
    title: "장군 갑옷 초상",
    desc: "바다를 호령하는 장군 초상 + 등산 스틱 든 등산복의 나",
    tags: ["장군", "갑옷", "조선", "충무공", "등산", "사극"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "충무 대장 민수" },
      { key: "wear", label: "감상하는 나의 옷차림", def: "hiking clothes and a small backpack", options: window.PROMPT_OPTIONS.WEAR },
      { key: "prop", label: "손에 든 소품", def: "a pair of trekking poles", options: window.PROMPT_OPTIONS.PROP }
    ],
    tpl: `{"task":"photo_transform","style":"Joseon general portrait oil painting, museum frame, dramatic stormy sea backdrop","scene":"a heroic portrait of the uploaded person as a Joseon general in dark lamellar armor and a plumed helmet, hand on the hilt of a sword, warship and rolling waves behind; next to the frame the real same person in {wear} gives a clumsy salute holding {prop}","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"dramatic museum spotlight, cool sea tones","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-04", theme: "history", dual: true, preview: "previews/hist-04.jpg",
    title: "선비 수묵화 초상",
    desc: "대쪽 같은 선비 수묵화 속 나 + 편의점 봉투 들고 머쓱한 나",
    tags: ["선비", "수묵화", "한지", "갓", "전통", "조선"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "선비 민수" },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a hoodie and shorts", options: window.PROMPT_OPTIONS.WEAR },
      { key: "prop", label: "손에 든 소품", def: "a convenience store plastic bag", options: window.PROMPT_OPTIONS.PROP }
    ],
    tpl: `{"task":"photo_transform","style":"traditional Korean ink wash painting (sumukhwa) on aged hanji paper, museum hanging scroll","scene":"a serene ink portrait of the uploaded person as a Joseon scholar: white durumagi robe, black gat hat, holding a brush, bamboo and plum branch in the background, elegant empty space; in front of the scroll the real same person in {wear} scratches their head holding {prop}","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"soft gallery light, paper texture","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-05", theme: "history", dual: true, preview: "previews/hist-05.jpg",
    title: "중전·왕비 어진",
    desc: "우아한 왕비 어진이 된 나, 현대 옷 입고 구경하는 나",
    tags: ["중전", "왕비", "어진", "한복", "사극", "궁궐"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "중전 민수 어진" },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a casual jacket and jeans", options: window.PROMPT_OPTIONS.WEAR },
      { key: "prop", label: "손에 든 소품", def: "a smartphone", options: window.PROMPT_OPTIONS.PROP }
    ],
    tpl: `{"task":"photo_transform","style":"Joseon royal queen portrait (Eojin) silk scroll with gold details, palace museum display","scene":"an elegant royal portrait of the uploaded person as a Joseon queen: ornate red royal hanbok with phoenix embroidery, tall jeweled hairpins, serene expression, palace screen behind; outside the frame the real same person in {wear} takes a photo holding {prop}","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"warm palace museum spotlight","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-06", theme: "history", dual: true, preview: "previews/hist-06.jpg",
    title: "청동 위인 동상",
    desc: "광장 한복판 동상이 된 나, 발밑에서 인증샷 찍는 나",
    tags: ["동상", "청동", "광장", "위인", "인증샷", "조각"],
    fields: [
      { key: "plaque", label: "동상 명패", def: "위인 민수 동상" },
      { key: "pose", label: "동상 포즈", def: "raising a fist to the sky", options: [
        { l: "하늘로 주먹", v: "raising a fist to the sky" },
        { l: "한 손을 앞으로", v: "pointing forward heroically" },
        { l: "팔짱 끼고 먼 곳", v: "arms crossed, gazing into the distance" }
      ] },
      { key: "wear", label: "인증샷 나의 옷차림", def: "a padded vest over a tracksuit", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic city plaza, giant weathered bronze statue on a granite pedestal with patina","scene":"a monumental bronze statue of the uploaded person in a heroic long coat, {pose}; at the base the real same person in {wear} makes a V sign next to the pedestal like a tourist snapshot, pigeons flying, city buildings behind","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the statue figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"golden hour side light, long shadows","camera":"24mm low angle wide","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-07", theme: "history", dual: true, preview: "previews/hist-07.jpg",
    title: "이집트 벽화 파라오",
    desc: "고대 이집트 무덤 벽화 속 파라오 + 벽 앞에서 구경하는 나",
    tags: ["이집트", "벽화", "파라오", "고대", "상형문자", "투어"],
    fields: [
      { key: "name", label: "카르투슈 이름", def: "파라오 민수" },
      { key: "wear", label: "벽 앞의 나 옷차림", def: "a hoodie and shorts", options: window.PROMPT_OPTIONS.WEAR },
      { key: "prop", label: "손에 든 소품", def: "a smartphone", options: window.PROMPT_OPTIONS.PROP }
    ],
    tpl: `{"task":"photo_transform","style":"ancient Egyptian tomb wall fresco, flat profile painting, ochre and turquoise pigments, hieroglyph border","scene":"a large wall painting of the uploaded person as a pharaoh in a striped nemes headdress and golden collar, holding a crook and flail, flat side-profile style; standing before the wall the real same person in {wear} looks up in awe holding {prop}, flashlight glow","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the mural figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{name}"],"lighting":"warm torchlight, dusty air","camera":"24mm eye level wide","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-08", theme: "history", dual: true, preview: "previews/hist-08.jpg",
    title: "중세 기사 유화",
    desc: "갑옷 입은 중세 기사 초상이 된 나, 미술관에서 감탄하는 나",
    tags: ["중세", "기사", "갑옷", "유화", "성", "미술관"],
    fields: [
      { key: "plaque", label: "액자 명패", def: "기사 민수 경" },
      { key: "wear", label: "감상하는 나의 옷차림", def: "a casual jacket and jeans", options: window.PROMPT_OPTIONS.WEAR },
      { key: "mood", label: "그림 속 표정", def: "a confident triumphant grin", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"medieval European oil portrait, carved gothic frame, museum gallery","scene":"a portrait of the uploaded person as a medieval knight in shining plate armor and a red cloak, with {mood}, sword resting on the shoulder, stone castle and misty mountains behind; beside the frame the real same person in {wear} imitates a knighting gesture","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the artwork figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"warm lantern and museum light","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-09", theme: "history", dual: false, preview: "previews/hist-09.jpg",
    title: "르네상스 석고 흉상",
    desc: "작업대 위에 놓인 나의 석고 흉상, 조각가의 아틀리에",
    tags: ["석고", "흉상", "르네상스", "조각가", "아틀리에", "미술실"],
    fields: [
      { key: "plaque", label: "받침대 명패", def: "걸작 민수 흉상" },
      { key: "mood", label: "흉상 표정", def: "a proud happy smile", options: window.PROMPT_OPTIONS.MOOD },
      { key: "setting", label: "놓인 장소", def: "a dusty sculptor's workbench with chisels and marble dust", options: [
        { l: "조각가 작업대", v: "a dusty sculptor's workbench with chisels and marble dust" },
        { l: "박물관 받침대", v: "a museum pedestal under a spotlight" },
        { l: "서재 책상", v: "a wooden study desk near an old bookshelf" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic Renaissance plaster bust, classical sculpture, soft studio light","scene":"a white plaster bust of the uploaded person with {mood}, draped fabric over one shoulder, sitting on {setting}, marbled texture with fine chisel marks and a bronze nameplate on the wooden base","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{plaque}"],"lighting":"dramatic window light from the side","camera":"50mm, three-quarter view","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "hist-10", theme: "history", dual: true, preview: "previews/hist-10.jpg",
    title: "광화문 스타일 영웅 석상",
    desc: "궁문 앞에 우뚝 선 영웅 석상 + 앞에서 엄숙하게 인증샷",
    tags: ["광화문", "석상", "영웅", "궁", "장군", "동상"],
    fields: [
      { key: "plaque", label: "석상 명패", def: "영웅 민수 대장" },
      { key: "pose", label: "석상 포즈", def: "both hands resting on a long sword", options: [
        { l: "검에 두 손 얹고", v: "both hands resting on a long sword" },
        { l: "팔짱 끼고", v: "arms crossed with a cape blowing" },
        { l: "오른손 치켜들고", v: "raising the right hand toward the sky" }
      ] },
      { key: "wear", label: "앞에 선 나의 옷차림", def: "hiking clothes and a small backpack", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic grand Korean palace gate plaza, massive weathered granite warrior statue","scene":"a towering granite statue of the uploaded person as a legendary hero in armor and a flowing cape, {pose}, standing before a grand palace gate with mountains behind; at the foot of the pedestal the real same person in {wear} stands at attention for a souvenir photo","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the statue figure and the real viewer MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"dramatic sunrise breaking through clouds","camera":"24mm low angle wide","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 3. 펜화·벽화·트릭아트 ═══════ */
  {
    id: "ink-01", theme: "ink", dual: true, preview: "previews/ink-01.jpg",
    title: "식당 벽 펜화 벽화",
    desc: "식당 벽에 거대하게 그려진 흑백 펜화 나 + 옆자리에서 밥 먹는 나",
    tags: ["펜화", "벽화", "식당", "흑백", "인테리어", "쌍둥이"],
    fields: [
      { key: "shop", label: "가게 간판 문구", def: "민수네 식당" },
      { key: "wear", label: "밥 먹는 나의 옷차림", def: "a padded vest over a tracksuit", options: window.PROMPT_OPTIONS.WEAR },
      { key: "food", label: "먹고 있는 음식", def: "a steaming bowl of kimchi stew", options: [
        { l: "김치찌개", v: "a steaming bowl of kimchi stew" },
        { l: "삼겹살", v: "sizzling pork belly on a grill" },
        { l: "국밥", v: "a hot bowl of pork soup" },
        { l: "냉면", v: "a bowl of cold noodles" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic cozy Korean restaurant interior, giant black-ink pen mural on white plaster wall","scene":"a huge hand-drawn black pen mural of the uploaded person laughing with chopsticks, covering the whole wall; at the table right beside the wall sits the real same person in {wear} eating {food}, looking like a living twin of the drawing; small signboard text","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the wall mural figure and the real person at the table MUST be the exact same uploaded person","text_in_image":["{shop}"],"lighting":"warm pendant lamps, steamy atmosphere","camera":"28mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-02", theme: "ink", dual: true, preview: "previews/ink-02.jpg",
    title: "집안 벽면 펜화 쌍둥이",
    desc: "우리 집 거실 벽에 그려 넣은 전신 펜화 + 똑같은 포즈의 진짜 나",
    tags: ["펜화", "벽화", "거실", "인테리어", "쌍둥이", "드로잉"],
    fields: [
      { key: "caption", label: "벽 문구", def: "우리 집 벽화" },
      { key: "wear", label: "서 있는 나의 옷차림", def: "comfy loungewear", options: window.PROMPT_OPTIONS.WEAR },
      { key: "mood", label: "표정", def: "a big bright laugh", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic bright living room, giant floor-to-ceiling black ink line mural on the wall","scene":"a full-body black pen line drawing of the uploaded person on the living room wall, with {mood}; the real same person in {wear} stands right beside it striking the exact same pose, holding a marker pen, like a twin","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the wall drawing figure and the real person MUST be the exact same uploaded person","text_in_image":["{caption}"],"lighting":"soft afternoon window light","camera":"24mm wide, eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-03", theme: "ink", dual: true, preview: "previews/ink-03.jpg",
    title: "스케치 액자 2개 트릭아트",
    desc: "현실 풍경과 스케치가 이어진 두 액자, 그 사이에 선 나",
    tags: ["트릭아트", "액자", "스케치", "착시", "미술관", "현실"],
    fields: [
      { key: "plaque", label: "액자 문구", def: "현실 → 스케치" },
      { key: "wear", label: "액자 사이의 나 옷차림", def: "a casual jacket and jeans", options: window.PROMPT_OPTIONS.WEAR },
      { key: "mood", label: "표정", def: "a shy charming smile", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic gallery wall, two large side-by-side frames creating an optical illusion transition","scene":"the left frame shows a colorful realistic photo of this room with the uploaded person walking; the right frame is a pencil sketch of the same scene and the same person continuing the walk; the real same person in {wear} stands between the frames with {mood}, one hand touching the frame edge so the pictures seem to connect","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the photo figure and the sketch figure and the real person MUST be the exact same uploaded person","text_in_image":["{plaque}"],"lighting":"clean gallery lighting, crisp shadows","camera":"28mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-04", theme: "ink", dual: true, preview: "previews/ink-04.jpg",
    title: "카페 벽 낙서 드로잉",
    desc: "카페 벽 낙서 속 나 + 커피 들고 윙크하는 진짜 나",
    tags: ["카페", "낙서", "드로잉", "벽화", "커피", "감성"],
    fields: [
      { key: "cafe", label: "카페 이름", def: "민수 카페" },
      { key: "prop", label: "손에 든 것", def: "a warm cup of coffee", options: window.PROMPT_OPTIONS.PROP },
      { key: "wear", label: "나의 옷차림", def: "a hoodie and shorts", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic hip cafe interior, wall covered with playful white marker doodles and sketches","scene":"a big line-doodle drawing of the uploaded person winking on the cafe wall, surrounded by doodled stars, coffee cups and arrows; the real same person in {wear} sits at the counter holding {prop}, winking back at the drawing","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the wall doodle figure and the real person MUST be the exact same uploaded person","text_in_image":["{cafe}"],"lighting":"warm cafe lamps, soft window light","camera":"35mm eye level, shallow depth","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-05", theme: "ink", dual: false, preview: "previews/ink-05.jpg",
    title: "연필화에서 손이 튀어나오는 착시",
    desc: "스케치북 속 연필화의 손이 종이를 뚫고 현실로 나와 악수",
    tags: ["연필화", "착시", "스케치북", "3D", "드로잉", "손"],
    fields: [
      { key: "caption", label: "스케치북 문구", def: "나와 악수" },
      { key: "mood", label: "그림 속 표정", def: "a confident triumphant grin", options: window.PROMPT_OPTIONS.MOOD },
      { key: "pencil", label: "연필 종류", def: "a classic 2B graphite pencil", options: [
        { l: "2B 흑연 연필", v: "a classic 2B graphite pencil" },
        { l: "색연필", v: "colored pencils" },
        { l: "목탄", v: "charcoal stick" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"hyperrealistic photo of a spiral sketchbook on a wooden desk, 3D optical illusion drawing","scene":"a detailed graphite pencil portrait of the uploaded person with {mood} drawn on the sketchbook page; the drawn hand breaks out of the paper into real 3D space, holding {pencil}, reaching toward the camera, paper edges curling, photoreal skin meets pencil hatching","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}"],"lighting":"soft desk lamp light, crisp shadows","camera":"50mm macro, tabletop angle","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-06", theme: "ink", dual: true, preview: "previews/ink-06.jpg",
    title: "공책에서 걸어 나오는 나",
    desc: "줄 노트 페이지 안 연필화 → 반쯤 현실로 걸어 나오는 나",
    tags: ["공책", "노트", "연필화", "착시", "걸어 나오기", "드로잉"],
    fields: [
      { key: "note", label: "공책에 적는 말", def: "오늘의 나" },
      { key: "mood", label: "표정", def: "a proud happy smile", options: window.PROMPT_OPTIONS.MOOD },
      { key: "wear", label: "옷차림", def: "a hoodie and shorts", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic open lined notebook on a desk, 3D pop-out drawing illusion","scene":"on the notebook page a pencil drawing of the uploaded person in {wear}; the figure steps out of the page: one leg and half the body are already full-color photoreal 3D stepping onto the desk, the other half still ink lines and hatching; {mood}","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the drawn figure on the page and the real figure stepping out MUST be the exact same uploaded person","text_in_image":["{note}"],"lighting":"warm desk lamp, soft paper shadows","camera":"50mm, slightly high angle","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-07", theme: "ink", dual: true, preview: "previews/ink-07.jpg",
    title: "칠판 분필화",
    desc: "교실 칠판에 분필로 그린 나 + 분필 들고 웃는 나",
    tags: ["칠판", "분필", "교실", "학교", "드로잉", "추억"],
    fields: [
      { key: "chalk", label: "칠판 문구", def: "오늘의 수업" },
      { key: "wear", label: "나의 옷차림", def: "a school uniform", options: window.PROMPT_OPTIONS.WEAR },
      { key: "mood", label: "표정", def: "a proud happy smile", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic Korean classroom, green chalkboard covered with white chalk drawing","scene":"a large chalk portrait of the uploaded person on the chalkboard, surrounded by chalk stars, arrows and doodles, faint chalk dust; standing next to the board the real same person in {wear} holds a piece of chalk with {mood}, pretending to finish the drawing","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the chalk drawing and the real person MUST be the exact same uploaded person","text_in_image":["{chalk}"],"lighting":"bright classroom daylight through windows","camera":"28mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-08", theme: "ink", dual: true, preview: "previews/ink-08.jpg",
    title: "아스팔트 3D 트릭아트",
    desc: "거리 바닥에 그린 3D 구덩이에서 기어 나오는 나 + 가장자리의 나",
    tags: ["트릭아트", "3D", "아스팔트", "거리", "착시", "분필화"],
    fields: [
      { key: "sign", label: "거리 표지판 문구", def: "행복대로" },
      { key: "wear", label: "가장자리의 나 옷차림", def: "a casual jacket and jeans", options: window.PROMPT_OPTIONS.WEAR },
      { key: "mood", label: "표정", def: "a wronged teary look", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic city street, giant 3D chalk optical illusion on asphalt","scene":"a huge anamorphic 3D chalk drawing of a deep pit in the middle of the street, the uploaded person climbing out of it looking {mood}; at the edge of the drawing the real same person in {wear} reaches out a hand and pretends to be pulled in, pedestrians watching","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the chalk-drawn figure and the real person MUST be the exact same uploaded person","text_in_image":["{sign}"],"lighting":"overcast daylight, strong 3D perspective shadows","camera":"high angle 3/4 view from above","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-09", theme: "ink", dual: true, preview: "previews/ink-09.jpg",
    title: "흑백 만화 컷을 찢고 나오는 나",
    desc: "만화 책 페이지의 흑백 나 → 종이를 찢고 현실로 튀어나오는 컬러 나",
    tags: ["만화", "흑백", "찢기", "착시", "페이지", "드로잉"],
    fields: [
      { key: "sfx", label: "만화 효과음", def: "쾅!" },
      { key: "mood", label: "나의 표정", def: "a confident triumphant grin", options: window.PROMPT_OPTIONS.MOOD },
      { key: "wear", label: "나의 옷차림", def: "a casual jacket and jeans", options: window.PROMPT_OPTIONS.WEAR }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic huge open black-and-white manga page, torn paper breaking out 3D effect","scene":"a manga panel with the uploaded person drawn in black ink screentone; the paper is ripped open from inside and the real full-color person in {wear} is stepping halfway out with {mood}, torn paper edges and speed lines around; bold sound effect lettering","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the manga panels figure and the real figure tearing out MUST be the exact same uploaded person","text_in_image":["{sfx}"],"lighting":"dramatic spotlights, paper shadows","camera":"35mm eye level","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "ink-10", theme: "ink", dual: true, preview: "previews/ink-10.jpg",
    title: "모래사장 거대 스케치",
    desc: "드론으로 내려다본 해변에 그려진 거대한 내 얼굴 + 옆에 선 작은 나",
    tags: ["모래", "스케치", "해변", "드론", "거대화", "여행"],
    fields: [
      { key: "caption", label: "해변 문구", def: "민수, 바다에 그리다" },
      { key: "wear", label: "옆에 선 나 옷차림", def: "a hoodie and shorts", options: window.PROMPT_OPTIONS.WEAR },
      { key: "time", label: "시간대", def: "golden sunset", options: [
        { l: "노을", v: "golden sunset" },
        { l: "한낮", v: "bright midday sun" },
        { l: "달빛", v: "moonlit night" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"aerial drone photograph of a wide sandy beach, giant sand carving","scene":"a huge detailed sand sketch of the uploaded person's face drawn across the beach, raked lines and shadows making it look 3D; beside it the tiny real same person in {wear} stands for scale waving at the drone, gentle waves at the edge, {time}","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the giant sand portrait and the real person standing beside it MUST be the exact same uploaded person","text_in_image":["{caption}"],"lighting":"low warm side light, long shadows","camera":"drone top-down view","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 4. 신문·잡지·포스터 ═══════ */
  {
    id: "press-01", theme: "press", dual: true, preview: "previews/press-01.jpg",
    title: "레트로 흑백 특집 신문",
    desc: "노란 종이 신문 1면 톱기사 주인공이 된 나, 2면 사진도 나",
    tags: ["신문", "1면", "흑백", "레트로", "특집", "우정"],
    fields: [
      { key: "masthead", label: "신문 제호", def: "우정 타임즈" },
      { key: "headline", label: "톱기사 제목", def: "민수, 30년 우정 대기록 달성" },
      { key: "subhead", label: "부제", def: "인생은 한 방, 오늘도 건배" },
      { key: "date", label: "발행일", def: "2026. 12. 25" }
    ],
    tpl: `{"task":"photo_transform","style":"retro black-and-white Korean newspaper front page on yellowed paper, ink grain, halftone photos","scene":"classic front page layout: main portrait of the uploaded person in a neat suit smiling confidently, a smaller second photo of the same person laughing with friends, columns of tiny unreadable body text, bold headlines","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the main photo and the secondary photo MUST show the exact same uploaded person","text_in_image":["{masthead}","{headline}","{subhead}","{date}"],"lighting":"flat scanned newsprint","camera":"straight-on flat lay","negative":"no different person, no celebrity, no generic face, no readable gibberish body text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-02", theme: "press", dual: false, preview: "previews/press-02.jpg",
    title: "현상금 수배지 포스터",
    desc: "크래프트 종이 세피아 펜화 수배지, 죄명만 바꿔 단톡방 저격",
    tags: ["수배지", "WANTED", "현상금", "죄명", "서부", "세피아"],
    fields: [
      { key: "name", label: "이름", def: "민수" },
      { key: "crime", label: "죄명", def: "고기 무한리필 먹튀" },
      { key: "reward", label: "현상금", def: "현상금 오백만 냥" }
    ],
    tpl: `{"task":"photo_transform","style":"aged kraft paper wild-west wanted poster, sepia pen sketch, torn edges, nail holes","scene":"a vintage wanted poster pinned to a wooden wall with a sepia ink portrait of the uploaded person as a gloomy outlaw, serious mugshot look, big bold serif WANTED heading, Korean name and crime below","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["WANTED","{name}","{crime}","{reward}"],"lighting":"faded warm saloon light","camera":"straight-on poster scan","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-03", theme: "press", dual: false, preview: "previews/press-03.jpg",
    title: "명품 매거진 표지 화보",
    desc: "MOMENT 표지 모델이 된 나, 트렌치코트 + 서울 거리 보케",
    tags: ["잡지", "표지", "화보", "패션", "매거진", "MOMENT"],
    fields: [
      { key: "masthead", label: "잡지 제호", def: "MOMENT" },
      { key: "coverline", label: "메인 카피", def: "새로운 재발견" },
      { key: "issue", label: "호수·날짜", def: "2026. 12 · SPECIAL" }
    ],
    tpl: `{"task":"photo_transform","style":"high-fashion luxury magazine cover photograph, editorial lighting, glossy print","scene":"confident portrait of the uploaded person in a chic cream trench coat on a sunlit Seoul street with soft bokeh, effortless pose, bold serif masthead at the top, clean cover lines on the side, small barcode at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{masthead}","{coverline}","{issue}"],"lighting":"soft golden editorial daylight","camera":"85mm portrait, shallow depth","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-04", theme: "press", dual: false, preview: "previews/press-04.jpg",
    title: "블록버스터 영화 포스터",
    desc: "평범한 장보기 사진을 느와르 액션 영화 포스터로 — 「장보기 전쟁」",
    tags: ["영화 포스터", "블록버스터", "패러디", "장보기", "액션", "대파"],
    fields: [
      { key: "title", label: "영화 제목", def: "장보기 전쟁" },
      { key: "tagline", label: "한 줄 카피", def: "오늘 저녁 반찬은 내가 지킨다" },
      { key: "prop", label: "손에 든 물건", def: "a giant reusable grocery bag overflowing with green onions and tofu", options: [
        { l: "대파·두부 가득 장바구니", v: "a giant reusable grocery bag overflowing with green onions and tofu" },
        { l: "치킨 박스", v: "a stack of crispy fried chicken boxes" },
        { l: "라면 한 상자", v: "a full box of instant ramen" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"cinematic blockbuster Korean thriller-comedy movie poster, teal-and-orange rim light, flying rain droplets","scene":"an ordinary middle-aged hero in a crumpled office suit stands intensely heroic in the center, clutching {prop}; dramatic smoke and debris behind; bold Korean title at the bottom, small tagline above, tiny billing block and release date","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}","{tagline}","2026 대개봉"],"lighting":"high-contrast cinematic backlight","camera":"low angle theatrical poster composition","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-05", theme: "press", dual: false, preview: "previews/press-05.jpg",
    title: "트로트 단독 콘서트 포스터",
    desc: "반짝이 의상 + 마이크, 전국 노래자랑 감성 단독 공연 포스터",
    tags: ["트로트", "콘서트", "포스터", "공연", "노래", "마이크"],
    fields: [
      { key: "title", label: "공연 제목", def: "민수 단독 콘서트" },
      { key: "date", label: "일시", def: "2026. 12. 31 밤 9시" },
      { key: "venue", label: "장소", def: "행복 노래방" }
    ],
    tpl: `{"task":"photo_transform","style":"glittering retro Korean trot concert poster, stage spotlights, gold sparkles, bold display type","scene":"the uploaded person in a flashy sequin suit holding a microphone, one hand raised, big warm stage smile, sparkling light rays and bokeh around, big Korean title, date and venue at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}","{date}","{venue}"],"lighting":"hot stage spotlights, glitter glow","camera":"poster composition, medium shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-06", theme: "press", dual: false, preview: "previews/press-06.jpg",
    title: "동네 맛집 사장님 전단지",
    desc: "앞치마 입고 국물 한 그릇 들고 활짝, 우리 동네 홍보 전단지",
    tags: ["전단지", "맛집", "사장님", "국밥", "홍보", "동네"],
    fields: [
      { key: "shop", label: "가게 이름", def: "민수네 국밥" },
      { key: "menu", label: "대표 메뉴", def: "얼큰 순대국 9,000원" },
      { key: "phone", label: "전화번호", def: "02-1234-5678" }
    ],
    tpl: `{"task":"photo_transform","style":"Korean neighborhood restaurant flyer, bold red and yellow print design, A5 flyer","scene":"the uploaded person as a cheerful shop owner in an apron holding a big steaming bowl of soup, warm smile, bold Korean shop name at the top, menu line and phone number below, small coupon stamps and food photos","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{shop}","{menu}","{phone}"],"lighting":"bright appetizing studio light","camera":"flat flyer layout","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-07", theme: "press", dual: false, preview: "previews/press-07.jpg",
    title: "월간 등산 매거진 표지",
    desc: "정상에서 해맞이, 배낭·스틱 들고 당당한 산악 잡지 표지",
    tags: ["잡지", "등산", "산", "매거진", "정상", "아웃도어"],
    fields: [
      { key: "masthead", label: "잡지 제호", def: "월간 등산" },
      { key: "headline", label: "표지 기사", def: "이번 달의 산신령" },
      { key: "issue", label: "호수", def: "2026 12월호" }
    ],
    tpl: `{"task":"photo_transform","style":"outdoor magazine cover photograph, crisp mountain sunrise, glossy print","scene":"the uploaded person in full hiking gear with backpack and trekking poles standing on a summit at sunrise, layered mountain ridges and sea of clouds behind, confident smile, big masthead at the top, cover lines, issue date","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{masthead}","{headline}","{issue}"],"lighting":"warm golden sunrise rim light","camera":"35mm eye level, wide landscape","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-08", theme: "press", dual: false, preview: "previews/press-08.jpg",
    title: "실종 수색 전단 (회식 도주)",
    desc: "전봇대에 붙은 다 낡은 실종 전단 — 마지막 목격은 2차 노래방",
    tags: ["실종", "수색", "전단", "회식", "패러디", "동네"],
    fields: [
      { key: "name", label: "실종자 이름", def: "홍길동 (33세·남)" },
      { key: "last", label: "마지막 목격", def: "마지막 목격: 2차 노래방 앞" },
      { key: "reward", label: "신고 보상", def: "신고 시 소주 한 박스" }
    ],
    tpl: `{"task":"photo_transform","style":"creased A4 missing person flyer taped to a utility pole, street reality, slightly faded print","scene":"a Korean missing person notice with a slightly blurry photo of the uploaded person looking confused, bold heading text, last seen location, reward line, tear-off phone number tabs at the bottom edge, tape strips and rain stains","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["실종","{name}","{last}","{reward}"],"lighting":"overcast street daylight","camera":"straight-on close-up","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-09", theme: "press", dual: false, preview: "previews/press-09.jpg",
    title: "90년대 비디오테이프 표지",
    desc: "비디오 대여점 VHS 케이스, 손그림 액션 히어로가 된 나",
    tags: ["비디오", "VHS", "90년대", "레트로", "액션", "표지"],
    fields: [
      { key: "title", label: "비디오 제목", def: "민수의 대모험 2" },
      { key: "tag", label: "시대 표기", def: "VHS 1990" },
      { key: "price", label: "대여료", def: "대여료 2,000원" }
    ],
    tpl: `{"task":"photo_transform","style":"1990s Korean video rental VHS cover, hand-painted action movie illustration, worn cardboard sleeve","scene":"a VHS tape case lying on a wooden rental shop counter; cover art shows the uploaded person as an 80s action hero firing a finger gun, explosions behind, bold retro Korean title, era tag and rental price sticker","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}","{tag}","{price}"],"lighting":"warm nostalgic shop light","camera":"slightly angled tabletop shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "press-10", theme: "press", dual: false, preview: "previews/press-10.jpg",
    title: "스포츠 영웅 매거진 표지",
    desc: "금메달 깨물고 활짝, 경기장 컨페티 속 스포츠지 표지 모델",
    tags: ["스포츠", "매거진", "금메달", "표지", "올림픽", "영웅"],
    fields: [
      { key: "masthead", label: "잡지 제호", def: "SPORTS HERO" },
      { key: "headline", label: "표지 기사", def: "금빛 민수, 세계를 들다" },
      { key: "event", label: "대회명", def: "2026 세계선수권 금메달" }
    ],
    tpl: `{"task":"photo_transform","style":"glossy sports magazine cover photograph, stadium confetti, high-energy finish","scene":"the uploaded person in a national team jersey biting a gold medal, joyful champion pose, bright stadium lights and red-and-blue confetti in the background, bold masthead, cover headline and event line","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{masthead}","{headline}","{event}"],"lighting":"bright flash and stadium spotlights","camera":"70mm medium shot, low angle","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 5. 예능·뉴스·병맛 ═══════ */
  {
    id: "tv-01", theme: "tv", dual: true, preview: "previews/tv-01.jpg",
    title: "TV 뉴스 속보 캡처 짤",
    desc: "진지한 앵커 + 인셋 사진 모두 나, 하단 자막만 바꿔 단톡방 올리기",
    tags: ["뉴스", "속보", "자막", "앵커", "짤", "단톡방"],
    fields: [
      { key: "station", label: "방송사 이름", def: "민수 뉴스" },
      { key: "headline", label: "속보 제목", def: "민수 씨, 회식 2차서 행방불명… 본인은 기억 없어" },
      { key: "clock", label: "방송 시각", def: "23:47" }
    ],
    tpl: `{"task":"photo_transform","style":"realistic Korean TV evening news broadcast screenshot, clean broadcast graphics","scene":"a deadpan news anchor in a sharp suit sits at a sleek blue news desk, pointing seriously at an inset photo of the uploaded person asleep on a karaoke sofa hugging a giant pillow; red breaking-news banner top-left, bold lower-third ticker, station logo and clock","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the anchor and the inset photo figure MUST be the exact same uploaded person","text_in_image":["속보","{headline}","{station}","{clock}"],"lighting":"crisp studio lighting, TV broadcast color","camera":"fixed studio wide shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"16:9"}`
  },
  {
    id: "tv-02", theme: "tv", dual: false, preview: "previews/tv-02.jpg",
    title: "병맛 예능 풀자막 짤",
    desc: "말풍선 + 화살표 + 풀자막 3종 세트, 예능 캡처 감성",
    tags: ["예능", "병맛", "자막", "말풍선", "화살표", "짤"],
    fields: [
      { key: "caption", label: "하단 자막", def: "이게 말이 돼?" },
      { key: "bubble", label: "말풍선 대사", def: "내가 왜 여기 있지?" },
      { key: "arrow", label: "화살표 문구", def: "이 사람 · 33세" }
    ],
    tpl: `{"task":"photo_transform","style":"Korean variety show broadcast screenshot, cheap and funny caption memes, studio set","scene":"the uploaded person sitting in a ridiculous awkward pose on a variety show set with a blank deadpan face, full-screen bold Korean subtitles at the top and bottom, a white speech bubble, a thick red arrow pointing at the person, zoom lines","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}","{bubble}","{arrow}"],"lighting":"bright flat studio lighting","camera":"TV broadcast medium shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "tv-03", theme: "tv", dual: false, preview: "previews/tv-03.jpg",
    title: "고기집 웹툰 말풍선 짤",
    desc: "삼겹살 굽는 손 + 웹툰 말풍선 + 노란 형광펜 자막",
    tags: ["고기집", "삼겹살", "웹툰", "말풍선", "형광펜", "회식"],
    fields: [
      { key: "bubble", label: "말풍선 대사", def: "삼겹살 한 점 더!" },
      { key: "caption", label: "형광펜 자막", def: "오늘은 내가 쏜다" }
    ],
    tpl: `{"task":"photo_transform","style":"photo-comic hybrid Korean webtoon panel, bold speech bubble, yellow highlighter caption, sizzling grill restaurant","scene":"the uploaded person sitting at a Korean BBQ table holding tongs over sizzling pork belly, cheeky grin, steam rising, a thick comic speech bubble above, a rough yellow marker caption strip at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{bubble}","{caption}"],"lighting":"warm yellow restaurant light, grill glow","camera":"35mm close medium shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "tv-04", theme: "tv", dual: false, preview: "previews/tv-04.jpg",
    title: "다큐 인간극장 자막 패러디",
    desc: "새벽 라면 끓이는 내 모습, 묵직한 다큐 내레이션 자막",
    tags: ["다큐", "인간극장", "자막", "내레이션", "라면", "감성"],
    fields: [
      { key: "title", label: "프로그램 제목", def: "인간극장" },
      { key: "episode", label: "회차", def: "제 1,482화 · 민수의 하루" },
      { key: "narration", label: "내레이션 자막", def: "그날, 그는 또 라면을 끓였다" }
    ],
    tpl: `{"task":"photo_transform","style":"documentary TV still, warm grainy film look, emotional Korean narration subtitle","scene":"the uploaded person standing at a dim kitchen counter at night stirring a pot of instant ramen, tired but peaceful expression, soft single light, program title top-left, episode line under it, narration subtitle at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}","{episode}","{narration}"],"lighting":"warm tungsten kitchen lamp, deep shadows","camera":"cinema medium shot, slow film grain","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"16:9"}`
  },
  {
    id: "tv-05", theme: "tv", dual: false, preview: "previews/tv-05.jpg",
    title: "기상캐스터 특보 패러디",
    desc: "초록 지도 앞에서 폭설 특보를 외치는 나, 기상 방송 화면",
    tags: ["기상캐스터", "날씨", "특보", "태풍", "폭설", "방송"],
    fields: [
      { key: "alert", label: "특보 이름", def: "폭설 특보" },
      { key: "region", label: "지역", def: "서울 일대" },
      { key: "line", label: "멘트 자막", def: "우산 챙기세요, 아니면 포기하세요" }
    ],
    tpl: `{"task":"photo_transform","style":"Korean weather broadcast studio screenshot, green-screen weather map, urgent graphics","scene":"the uploaded person as a weathercaster in a bright cardigan pointing dramatically at giant snow cloud graphics on a Korea map, red special-alert banner, region label, ticker line at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{alert}","{region}","{line}"],"lighting":"high-key studio lighting, blue map glow","camera":"fixed broadcast medium shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "tv-06", theme: "tv", dual: true, preview: "previews/tv-06.jpg",
    title: "예능 리액션 분할 화면",
    desc: "왼쪽은 망설이는 나, 오른쪽은 폭발 리액션 — PD 질문 자막까지",
    tags: ["예능", "분할 화면", "리액션", "자막", "PD", "짤"],
    fields: [
      { key: "question", label: "PD 질문 자막", def: "오늘 저녁 뭐 먹을래?" },
      { key: "reaction", label: "리액션 자막", def: "이면을 보여주는 남자" }
    ],
    tpl: `{"task":"photo_transform","style":"Korean variety show split-screen reaction cut, zoom lines, bright captions","scene":"a vertical split screen: left panel the uploaded person thinking hard with a confused frown, right panel the same person exploding into a dramatic shocked laugh; big yellow PD question subtitle at the top, reaction caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both split-screen panels MUST show the exact same uploaded person","text_in_image":["{question}","{reaction}"],"lighting":"bright studio lighting","camera":"close-up reaction shots, split composition","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "tv-07", theme: "tv", dual: false, preview: "previews/tv-07.jpg",
    title: "유튜브 썸네일 어그로 풀자막",
    desc: "눈 부릅뜬 클로즈업 + 빨간 화살표 + 조회수 1.2억, 어그로 끝판왕",
    tags: ["유튜브", "썸네일", "어그로", "조회수", "충격", "화살표"],
    fields: [
      { key: "title", label: "영상 제목", def: "충격! 민수이 사는 법" },
      { key: "sub", label: "서브 문구", def: "절대 따라 하지 마세요" },
      { key: "count", label: "조회수 표기", def: "조회수 1.2억" }
    ],
    tpl: `{"task":"photo_transform","style":"loud YouTube thumbnail, saturated colors, giant outlined Korean text, red arrow, shocked face","scene":"extreme close-up of the uploaded person with wide shocked eyes and open mouth, bright yellow background, thick red arrow pointing at the face, huge bold title, smaller warning subtitle, view count badge in the corner","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}","{sub}","{count}"],"lighting":"harsh flash, high saturation","camera":"extreme close-up, thumbnail composition","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "tv-08", theme: "tv", dual: false, preview: "previews/tv-08.jpg",
    title: "홈쇼핑 매진 임박 패러디",
    desc: "앞치마 입고 상품 들고 흥분, 잔여 3개 카운트다운 생방송",
    tags: ["홈쇼핑", "생방송", "매진", "할인", "판매", "패러디"],
    fields: [
      { key: "product", label: "상품 이름", def: "민수표 만능 주방세제" },
      { key: "price", label: "가격", def: "오늘만 9,900원!" },
      { key: "stock", label: "재고 문구", def: "잔여 3개!!" }
    ],
    tpl: `{"task":"photo_transform","style":"live home shopping TV broadcast screenshot, loud red and yellow sale graphics, studio set","scene":"the uploaded person in an apron holding the product up to the camera with an excited open-mouth expression, price banner, countdown timer graphic, flashing sold-out warning, host desk and phone lines","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{product}","{price}","{stock}"],"lighting":"bright studio lights, glossy product glow","camera":"broadcast medium shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "tv-09", theme: "tv", dual: false, preview: "previews/tv-09.jpg",
    title: "법정 재판 스케치 패러디",
    desc: "법정 연필 스케치 속 피고인 나, 죄명 자막은 센스있게",
    tags: ["법정", "재판", "스케치", "죄명", "피고인", "패러디"],
    fields: [
      { key: "court", label: "법원 이름", def: "민수 지방법원" },
      { key: "charge", label: "죄명", def: "죄명: 새벽 치킨 절도" },
      { key: "verdict", label: "선고", def: "징역 무한리필" }
    ],
    tpl: `{"task":"photo_transform","style":"courtroom pencil sketch illustration, cross-hatching, news broadcast sketch, dramatic lines","scene":"the uploaded person standing at the defendant stand in a suit looking sheepish, a stern judge lifting a gavel in the background, courtroom gallery benches, Korean caption strip at the bottom with charge and verdict","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{court}","{charge}","{verdict}"],"lighting":"dramatic courtroom light, pencil texture","camera":"wide courtroom sketch view","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "tv-10", theme: "tv", dual: false, preview: "previews/tv-10.jpg",
    title: "월드컵 중계 캡처 패러디",
    desc: "태극마크 유니폼 입고 환호, 스코어보드 + 해설 자막까지",
    tags: ["월드컵", "축구", "중계", "해설", "스코어", "응원"],
    fields: [
      { key: "commentary", label: "해설 자막", def: "민수, 또 한 번 해냅니다!" },
      { key: "score", label: "스코어보드", def: "대한민국 3 : 0" },
      { key: "minute", label: "경기 시간", def: "후반 44분" }
    ],
    tpl: `{"task":"photo_transform","style":"sports TV broadcast frame, night stadium, floodlights, broadcast scoreboard graphics","scene":"the uploaded person in a red national team jersey celebrating in front of a roaring stadium crowd, arms raised, scoreboard at the top-left, match minute at the bottom, excited Korean commentary subtitle","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{commentary}","{score}","{minute}"],"lighting":"stadium floodlights, vibrant green pitch","camera":"broadcast telephoto shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"16:9"}`
  },

  /* ═══════ 6. 피규어·굿즈·상패 ═══════ */
  {
    id: "goods-01", theme: "goods", dual: false, preview: "previews/goods-01.jpg",
    title: "한정판 피규어 블리스터 박스",
    desc: "보온병·김밥·등산 스틱까지 든 한정판 피규어, 동호회별 시리즈 가능",
    tags: ["피규어", "블리스터", "한정판", "박스", "굿즈", "등산"],
    fields: [
      { key: "box", label: "박스 제목", def: "등산 대장" },
      { key: "items", label: "미니 소품", def: "보온병 · 김밥 · 등산 스틱" },
      { key: "line", label: "하단 표기", def: "LIMITED EDITION 1/1" }
    ],
    tpl: `{"task":"photo_transform","style":"product photo of a collectible action figure in a clear plastic blister pack on printed cardboard, studio macro","scene":"a detailed miniature figurine of the uploaded person in hiking clothes holding miniature props, sealed in a blister pack; illustrated mountain packaging header with bold Korean box title, small edition text at the bottom, hanging tab","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{box}","{items}","{line}"],"lighting":"clean softbox product lighting, plastic reflections","camera":"straight-on macro product shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-02", theme: "goods", dual: false, preview: "previews/goods-02.jpg",
    title: "24K 황금 트로피 상패",
    desc: "대리석 받침 + 금속 명판에 상 이름 각인, 생일·송년회 선물 1티어",
    tags: ["트로피", "황금", "상패", "수상", "선물", "각인"],
    fields: [
      { key: "award", label: "상 이름 (명판 각인)", def: "올해의 최고상 · 우리집 가장" },
      { key: "prop", label: "손에 든 소품", def: "a golf club", options: [
        { l: "골프채", v: "a golf club" },
        { l: "주걱", v: "a rice paddle" },
        { l: "커피잔", v: "a coffee mug" },
        { l: "등산 스틱", v: "a trekking pole" },
        { l: "마이크", v: "a microphone" }
      ] },
      { key: "date", label: "날짜", def: "2026. 12. 25" }
    ],
    tpl: `{"task":"photo_transform","style":"macro product photograph, glossy 24K gold trophy statue on a black marble base, dramatic warm spotlight, dark walnut desk","scene":"a polished golden statue sculpted as the uploaded person proudly holding {prop}, standing on a marble base with a brass plaque engraved with Korean award text and date, museum-grade reflections, shallow depth of field","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{award}","{date}"],"lighting":"dramatic single spotlight, golden reflections","camera":"macro 50mm, low angle","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-03", theme: "goods", dual: false, preview: "previews/goods-03.jpg",
    title: "브릭 미니피규어 세트 박스",
    desc: "노란 장난감 블록 박스 디자인, 미니피규어 나 + 인생 소품들",
    tags: ["레고", "블록", "미니피규어", "세트", "장난감", "박스"],
    fields: [
      { key: "set", label: "세트 이름", def: "민수의 인생 세트" },
      { key: "age", label: "권장 연령", def: "12+" },
      { key: "pieces", label: "조각 수", def: "582피스" }
    ],
    tpl: `{"task":"photo_transform","style":"brick building toy set box product shot, bright classic yellow and red box design, glossy cardboard","scene":"a toy box showing a block minifigure of the uploaded person in casual clothes with tiny accessories like coffee, remote and sneakers, building bricks scattered in front, set name, age rating and piece count printed on the box","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{set}","{age}","{pieces}"],"lighting":"bright toy commercial lighting","camera":"three-quarter product shot","negative":"no different person, no celebrity, no generic face, no brand logo, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-04", theme: "goods", dual: false, preview: "previews/goods-04.jpg",
    title: "아크릴 키링 · 스탠드 굿즈",
    desc: "가방에 달린 투명 아크릴 키링, 반짝이는 한정판 굿즈 감성",
    tags: ["아크릴", "키링", "스탠드", "굿즈", "한정판", "가방고리"],
    fields: [
      { key: "name", label: "이름 표기", def: "민수" },
      { key: "line", label: "문구", def: "오늘도 화이팅!" },
      { key: "edition", label: "판본 표기", def: "한정판 아크릴" }
    ],
    tpl: `{"task":"photo_transform","style":"product photo of a glossy die-cut acrylic keychain charm hanging from a bag, pastel studio background, cute merchandise","scene":"a clear acrylic keychain printed with a chibi-style illustration of the uploaded person, gold metal ring and chain, sparkle highlights on the acrylic edge, small Korean name and phrase printed along the border","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{name}","{line}","{edition}"],"lighting":"soft pastel studio light, acrylic shine","camera":"macro product close-up","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-05", theme: "goods", dual: true, preview: "previews/goods-05.jpg",
    title: "뽑기 캡슐 토이 (가챠)",
    desc: "알록달록 캡슐 속에서 나오는 미니 나, 전 6종 숨은 희귀판",
    tags: ["가챠", "캡슐", "뽑기", "장난감", "피규어", "컬렉션"],
    fields: [
      { key: "series", label: "시리즈 이름", def: "민수 컬렉션" },
      { key: "rarity", label: "희귀판 표기", def: "숨은 희귀판" },
      { key: "line", label: "종류 표기", def: "전 6종" }
    ],
    tpl: `{"task":"photo_transform","style":"japanese capsule toy vending machine display, colorful plastic capsules, pastel product photography","scene":"a row of clear gacha capsules in a toy machine, inside every capsule a tiny mini figurine of the uploaded person in the same pose, pastel display card behind with bold Korean series name, rarity tag and lineup label","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"every capsule figure MUST be the exact same uploaded person","text_in_image":["{series}","{rarity}","{line}"],"lighting":"bright candy-colored shop lighting","camera":"straight-on display shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-06", theme: "goods", dual: false, preview: "previews/goods-06.jpg",
    title: "홀로그램 포토카드",
    desc: "손가락 사이로 반짝이는 홀로그램 카드, SR 등급 능력치까지",
    tags: ["포토카드", "홀로그램", "트레이딩", "SR", "게임", "컬렉션"],
    fields: [
      { key: "name", label: "카드 이름", def: "민수" },
      { key: "ranking", label: "등급", def: "SR 카드" },
      { key: "stat", label: "능력치", def: "매운맛 Lv.99" }
    ],
    tpl: `{"task":"photo_transform","style":"holographic trading photocard held between fingers, rainbow foil reflections, collectible card game frame","scene":"a glossy rainbow hologram photocard showing the uploaded person in a sporty outfit with confident pose, game card frame border, rarity badge, Korean name and stat line at the bottom, sparkle foil shine across the surface","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{name}","{ranking}","{stat}"],"lighting":"angled light to show holographic foil","camera":"macro close-up, slight tilt","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-07", theme: "goods", dual: true, preview: "previews/goods-07.jpg",
    title: "기념 우표 · 골드 코인",
    desc: "수집 앨범 위에 나란히 놓인 내 얼굴 우표와 금빛 기념주화",
    tags: ["우표", "기념주화", "골드", "수집", "컬렉션", "기념품"],
    fields: [
      { key: "country", label: "발행국 이름", def: "대한민수국" },
      { key: "value", label: "액면가", def: "500원" },
      { key: "year", label: "발행 연도", def: "2026" }
    ],
    tpl: `{"task":"photo_transform","style":"collector's stamp sheet and shiny gold commemorative coin display, macro product photography, white cotton gloves tweezers","scene":"a perforated postage stamp and a gold coin side by side, both engraved with the portrait of the uploaded person, fine security lines, edge lettering, country name, face value and year on the stamp","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"both the stamp portrait and the coin portrait MUST be the exact same uploaded person","text_in_image":["{country}","{value}","{year}"],"lighting":"collector display spotlight, gold and silver reflections","camera":"top-down macro flat lay","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-08", theme: "goods", dual: false, preview: "previews/goods-08.jpg",
    title: "텀블러 · 머그컵 인쇄 굿즈",
    desc: "선물용 텀블러와 머그컵에 내 얼굴과 문구를 콕, 따뜻한 소품샷",
    tags: ["텀블러", "머그컵", "굿즈", "인쇄", "선물", "소품샷"],
    fields: [
      { key: "slogan", label: "인쇄 문구", def: "세상에서 제일 멋진 아빠" },
      { key: "name", label: "이름", def: "민수" }
    ],
    tpl: `{"task":"photo_transform","style":"warm lifestyle product photograph, stainless tumbler and ceramic mug on a wooden table, gift box beside, natural window light","scene":"a brushed steel tumbler and a cream ceramic mug printed with a smiling portrait of the uploaded person, bold Korean slogan printed below the portrait, cozy home studio setting with a small plant","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{slogan}","{name}"],"lighting":"soft natural window light, gentle shadows","camera":"45-degree product shot, shallow depth","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-09", theme: "goods", dual: false, preview: "previews/goods-09.jpg",
    title: "다마고치 속 픽셀 캐릭터",
    desc: "손바닥만 한 게임기 LCD 속 픽셀 나, 90년대 추억 소환",
    tags: ["다마고치", "게임기", "픽셀", "LCD", "레트로", "장난감"],
    fields: [
      { key: "device", label: "기기 이름", def: "다마고치" },
      { key: "line", label: "화면 대사", def: "배고파" },
      { key: "name", label: "캐릭터 이름", def: "민수" }
    ],
    tpl: `{"task":"photo_transform","style":"close-up photo of a retro pocket digital pet toy held in hand, green LCD pixel screen, 90s toy nostalgia","scene":"a small egg-shaped keychain game device with a monochrome green LCD screen showing a cute pixel character with the uploaded person's features, tiny buttons below, Korean label text printed on the shell and a pixel text box","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{device}","{line}","{name}"],"lighting":"warm indoor light, LCD glow","camera":"macro handheld product shot","negative":"no different person, no celebrity, no generic face, no brand logo, no watermark","aspect":"4:5"}`
  },
  {
    id: "goods-10", theme: "goods", dual: false, preview: "previews/goods-10.jpg",
    title: "인형뽑기 기계 속 인형",
    desc: "집게 앞에 놓인 내 얼굴 인형, 잡힐 듯 말 듯 아슬아슬",
    tags: ["인형뽑기", "크레인", "인형", "오락실", "장난감", "뽑기"],
    fields: [
      { key: "label", label: "인형 이름", def: "민수 인형" },
      { key: "price", label: "이용 가격", def: "1회 1,000원" },
      { key: "mood", label: "인형 표정", def: "a proud happy smile", options: window.PROMPT_OPTIONS.MOOD }
    ],
    tpl: `{"task":"photo_transform","style":"bright arcade claw machine interior, glass reflection, plush toys piled up, colorful lights","scene":"a giant round plush doll of the uploaded person with {mood} sitting on top of a pile of plush toys, the metal claw hovering right above it, coin slot and Korean price sticker on the machine glass, neon arcade glow","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{label}","{price}"],"lighting":"colorful arcade neon, glass reflections","camera":"looking into the machine, medium close-up","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 7. 만화·애니·캐릭터 ═══════ */
  {
    id: "toon-01", theme: "toon", dual: true, preview: "previews/toon-01.jpg",
    title: "클레이 인생네컷",
    desc: "스톱모션 점토 인형이 4컷 포토부스에서 포즈 4종 — 요즘 최애 스타일",
    tags: ["클레이", "인생네컷", "포토부스", "점토", "4컷", "커플"],
    fields: [
      { key: "bottom", label: "하단 문구", def: "우리의 네컷 2026" },
      { key: "bg", label: "배경 색", def: "a soft cream backdrop", options: [
        { l: "크림", v: "a soft cream backdrop" },
        { l: "핑크", v: "a pastel pink backdrop" },
        { l: "하늘", v: "a baby blue backdrop" }
      ] },
      { key: "poses", label: "4컷 포즈", def: "peace sign, cheek heart, funny sunglasses, big laugh", options: [
        { l: "브이·볼하트·선글라스·폭소", v: "peace sign, cheek heart, funny sunglasses, big laugh" },
        { l: "윙크·하트·엄지척·놀람", v: "wink, finger heart, thumbs up, surprised face" },
        { l: "수줍음·웃음·하품·하트", v: "shy smile, giggle, yawn, heart pose" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"4-cut photo booth strip, adorable soft matte stop-motion clay figurine, handmade fingerprints texture","scene":"a vertical 4-frame photo strip on a wooden cafe table; in all four frames the same clay figurine of the uploaded person poses against {bg} with: {poses}; clean pastel border, tiny Korean text at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"all four frames MUST show the exact same uploaded person","text_in_image":["{bottom}"],"lighting":"soft studio photography of the physical print","camera":"top-down flat lay of the photo strip","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-02", theme: "toon", dual: false, preview: "previews/toon-02.jpg",
    title: "지브리풍 노을 골목 포스터",
    desc: "손그림 애니 한 장면, 노을 골목에 선 나와 강아지 — 감성 프사용",
    tags: ["지브리", "애니", "노을", "골목", "수채화", "감성"],
    fields: [
      { key: "place", label: "배경 장소", def: "a narrow old alley with power lines and potted plants", options: [
        { l: "노을 골목", v: "a narrow old alley with power lines and potted plants" },
        { l: "바닷가 마을", v: "a seaside village with a small harbor" },
        { l: "작은 기차역", v: "a tiny countryside train station" }
      ] },
      { key: "time", label: "시간대", def: "glowing golden sunset", options: [
        { l: "노을", v: "glowing golden sunset" },
        { l: "밤", v: "quiet starry night with warm lamps" },
        { l: "아침", v: "fresh misty morning" }
      ] },
      { key: "companion", label: "함께 있는 동물", def: "a small scruffy dog", options: [
        { l: "강아지", v: "a small scruffy dog" },
        { l: "고양이", v: "a chubby cat" },
        { l: "없음", v: "no companion" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"hand-painted anime film still, lush watercolor backgrounds, Studio-Ghibli-inspired nostalgic mood, poster","scene":"the uploaded person standing in {place} during {time}, gentle breeze in their hair, with {companion}, warm window lights and lush greenery, painted clouds, tiny details, cinematic anime composition","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","lighting":"warm painted sunlight, soft bloom","camera":"anime poster composition, medium wide","negative":"no different person, no celebrity, no generic face, no text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-03", theme: "toon", dual: false, preview: "previews/toon-03.jpg",
    title: "3D 애니메이션 스틸컷",
    desc: "픽사풍 3D 캐릭터가 된 나, 반짝이는 큰 눈과 부드러운 전역 조명",
    tags: ["픽사", "3D", "애니메이션", "스틸컷", "캐릭터", "가족"],
    fields: [
      { key: "scene", label: "장면", def: "cooking ramen in a cozy kitchen", options: [
        { l: "부엌에서 라면", v: "cooking ramen in a cozy kitchen" },
        { l: "사무실 책상", v: "sitting at a cluttered office desk" },
        { l: "등산 정상", v: "standing proudly on a mountain summit" }
      ] },
      { key: "caption", label: "하단 문구", def: "인생은 한 컷" }
    ],
    tpl: `{"task":"photo_transform","style":"3D animated movie still, Pixar-style character design, expressive big eyes, soft global illumination, detailed textures","scene":"a cheerful 3D animated version of the uploaded person {scene}, exaggerated cute proportions, knitted sweater texture, cinematic depth of field, warm family-film color grade, small caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}"],"lighting":"golden hour volumetric light, soft shadows","camera":"cinematic 3D still, medium shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-04", theme: "toon", dual: false, preview: "previews/toon-04.jpg",
    title: "일본 소년만화 표지",
    desc: "속도선 + 스크린톤 + 세로 제호, 주간지 표지를 장식한 나",
    tags: ["소년만화", "일본만화", "표지", "주간지", "스크린톤", "소환"],
    fields: [
      { key: "magazine", label: "잡지 제호", def: "주간 민수" },
      { key: "chapter", label: "챕터 문구", def: "제 1화 · 전설의 시작" },
      { key: "sfx", label: "효과음", def: "두근" }
    ],
    tpl: `{"task":"photo_transform","style":"Japanese shonen manga magazine cover, dynamic black ink lines, screentone shading, speed lines","scene":"the uploaded person as a shonen manga hero on the cover, determined eyes, spiky energy aura, dramatic action pose, bold vertical Korean magazine logo at the top, chapter banner and a sound effect in a burst, colorful cover accents","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{magazine}","{chapter}","{sfx}"],"lighting":"high-contrast manga ink and color cover","camera":"manga cover composition","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-05", theme: "toon", dual: false, preview: "previews/toon-05.jpg",
    title: "90년대 순정만화 눈망울",
    desc: "반짝이는 물방울 눈망울 + 벚꽃 스크린톤, 그 시절 감성 순정만화",
    tags: ["순정만화", "90년대", "눈망울", "벚꽃", "레트로", "만화"],
    fields: [
      { key: "line", label: "대사", def: "너는 내 운명이야" },
      { key: "name", label: "이름 표기", def: "민수" }
    ],
    tpl: `{"task":"photo_transform","style":"1990s Korean shojo manga art, huge sparkling watery eyes, pastel screentone, cherry blossom petals, delicate ribbon frame","scene":"a dreamy close-up of the uploaded person as a shojo manga character, soft wavy hair, blushing cheeks, gazing at the viewer, floating cherry petals and sparkles, name caption and a romantic Korean speech line","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{line}","{name}"],"lighting":"soft pastel glow, sparkle highlights","camera":"close-up manga panel","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-06", theme: "toon", dual: false, preview: "previews/toon-06.jpg",
    title: "흑백 웹툰 명장면",
    desc: "집중선 + 하프톤, 각성하는 순간을 담은 세로 컷 한 장면",
    tags: ["웹툰", "흑백", "명장면", "각성", "스피드라인", "만화"],
    fields: [
      { key: "bubble", label: "말풍선 대사", def: "…진짜야?" },
      { key: "caption", label: "회차 자막", def: "제 47화 · 각성" }
    ],
    tpl: `{"task":"photo_transform","style":"black-and-white vertical webtoon panel, dramatic speed lines, halftone shading, sharp ink","scene":"a tense close-up of the uploaded person with wide eyes and a shadow across the face, hair blowing, heavy focus lines radiating outward, a white speech bubble and a chapter caption strip at the corner","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{bubble}","{caption}"],"lighting":"high-contrast monochrome, dramatic shadows","camera":"close-up webtoon panel","negative":"no different person, no celebrity, no generic face, no extra text, no color, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-07", theme: "toon", dual: false, preview: "previews/toon-07.jpg",
    title: "레트로 8비트 픽셀 아트",
    desc: "뭉툭한 픽셀 + 제한된 팔레트, 내가 주인공인 옛날 게임 화면",
    tags: ["픽셀", "8비트", "레트로", "게임", "오락실", "픽셀아트"],
    fields: [
      { key: "title", label: "게임 제목", def: "민수의 모험" },
      { key: "score", label: "점수 표기", def: "SCORE 999900" },
      { key: "stage", label: "스테이지 문구", def: "STAGE 1" }
    ],
    tpl: `{"task":"photo_transform","style":"retro 8-bit pixel art game screenshot, chunky pixels, limited color palette, CRT scanlines","scene":"a side-scrolling platformer screen with a pixel hero sprite of the uploaded person, brick blocks, clouds and coins, HUD text at the top with game title and score, stage label at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}","{score}","{stage}"],"lighting":"bright flat arcade pixels","camera":"2D game screen layout","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-08", theme: "toon", dual: false, preview: "previews/toon-08.jpg",
    title: "미국식 카툰 스타일",
    desc: "노란 피부 · 동그란 눈 · 굵은 외곽선, 소파에 누운 나를 카툰으로",
    tags: ["심슨", "카툰", "미국애니", "노란피부", "가족", "패러디"],
    fields: [
      { key: "caption", label: "한 줄 대사", def: "D'oh!" },
      { key: "sign", label: "액자 문구", def: "민수 패밀리" }
    ],
    tpl: `{"task":"photo_transform","style":"American TV cartoon style, yellow skin, big round eyes, flat colors, thick black outlines, living room set","scene":"the uploaded person drawn as a yellow-skinned cartoon character slouching on the family sofa with a snack bowl, goofy expression, framed family picture on the wall with Korean text, gag caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}","{sign}"],"lighting":"flat bright cartoon colors","camera":"wide cartoon TV frame","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-09", theme: "toon", dual: false, preview: "previews/toon-09.jpg",
    title: "수작업 양모 펠트 인형",
    desc: "보송보송한 니들펠트 인형이 된 나, 손바느질 자국까지",
    tags: ["펠트", "양모", "인형", "니들펠트", "수공예", "소품"],
    fields: [
      { key: "tag", label: "종이 태그 문구", def: "손바느질 민수" },
      { key: "prop", label: "들고 있는 소품", def: "a warm cup of coffee", options: [
        { l: "커피 한 잔", v: "a warm cup of coffee" },
        { l: "등산 스틱", v: "a trekking pole" },
        { l: "주걱", v: "a rice paddle" },
        { l: "낚싯대", v: "a fishing rod" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"handmade wool needle-felt doll product photograph, fuzzy fibers, visible stitches, soft studio light","scene":"a cute needle-felted wool doll of the uploaded person holding {prop}, stitched eyes, blush cheeks, sitting on a wooden shelf, a kraft paper tag tied with twine bearing Korean text","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{tag}"],"lighting":"soft warm studio light, gentle shadows","camera":"macro 3/4 product view","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "toon-10", theme: "toon", dual: true, preview: "previews/toon-10.jpg",
    title: "캐리커처 스티커 시트 6종",
    desc: "웃음·울음·화남·놀람·졸음·윙크 6가지 표정 스티커 한 장",
    tags: ["캐리커처", "스티커", "6종", "표정", "이모티콘", "굿즈"],
    fields: [
      { key: "caption", label: "시트 문구", def: "민수 스티커" },
      { key: "pack", label: "세트 이름", def: "인생 표정 6종" }
    ],
    tpl: `{"task":"photo_transform","style":"die-cut caricature sticker sheet on cream paper, bold outlines, flat colors, playful","scene":"a sticker sheet with 6 caricatures of the uploaded person showing exaggerated expressions: big laugh, crying, angry, shocked, sleepy and winking, each with a white sticker border, Korean sheet title and pack name at the top","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"all six caricatures MUST show the exact same uploaded person","text_in_image":["{caption}","{pack}"],"lighting":"flat catalog product shot","camera":"top-down flat lay","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 8. 미니어처·환상·여행 ═══════ */
  {
    id: "mini-01", theme: "mini", dual: false, preview: "previews/mini-01.jpg",
    title: "유리 스노우볼 미니어처",
    desc: "책상 위 유리 구슬 안에 담긴 나의 겨울 캠핑, 반짝이는 눈",
    tags: ["스노우볼", "미니어처", "유리", "캠핑", "겨울", "디오라마"],
    fields: [
      { key: "season", label: "구슬 속 계절", def: "a snowy winter scene", options: [
        { l: "눈 내리는 겨울", v: "a snowy winter scene" },
        { l: "벚꽃 흩날리는 봄", v: "a spring scene with cherry blossom petals" },
        { l: "단풍 물든 가을", v: "a crimson autumn scene" }
      ] },
      { key: "activity", label: "구슬 속 활동", def: "roasting marshmallows by a glowing campfire", options: [
        { l: "캠핑 불멍", v: "roasting marshmallows by a glowing campfire" },
        { l: "눈사람 만들기", v: "building a tiny snowman" },
        { l: "산책", v: "strolling under tiny pine trees" }
      ] },
      { key: "text", label: "받침 명판 문구", def: "민수의 겨울" }
    ],
    tpl: `{"task":"photo_transform","style":"macro product photograph of a crystal-clear glass snow globe on a cozy wooden desk, sunlit, glass refraction","scene":"inside the snow globe a hyper-detailed miniature diorama of the uploaded person {activity}, in {season}, tiny snow-dusted pine trees, glowing micro details, glitter snow drifting in the glass; small wooden base plaque with Korean text","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{text}"],"lighting":"warm window light through glass, caustic sparkles","camera":"macro close-up, shallow depth of field","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-02", theme: "mini", dual: false, preview: "previews/mini-02.jpg",
    title: "커피잔 위 미니어처 캠핑",
    desc: "라떼 거품 위에 펼쳐진 초미니 캠핑장, 김이 구름처럼 피어오름",
    tags: ["커피", "미니어처", "캠핑", "라떼", "디오라마", "감성"],
    fields: [
      { key: "activity", label: "미니 속 활동", def: "camping beside a tiny campfire", options: [
        { l: "캠핑 불멍", v: "camping beside a tiny campfire" },
        { l: "낚시", v: "fishing by a miniature pond" },
        { l: "독서", v: "reading a tiny book" }
      ] },
      { key: "cup", label: "커피 종류", def: "a creamy latte", options: [
        { l: "라떼", v: "a creamy latte" },
        { l: "아메리카노", v: "a black americano" },
        { l: "핫초코", v: "a hot chocolate with whipped cream" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"creative macro food photography, miniature world on a coffee cup, shallow depth of field","scene":"a white ceramic cup of {cup} on a wooden table; on the rim and saucer a tiny miniature diorama of the uploaded person {activity} with a micro tent, tepee of twigs and a glowing tiny campfire, steam rising like clouds","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","lighting":"warm morning light, steam backlight","camera":"macro side view, 100mm, shallow focus","negative":"no different person, no celebrity, no generic face, no text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-03", theme: "mini", dual: false, preview: "previews/mini-03.jpg",
    title: "유리병 속 바다 휴양지",
    desc: "코르크 유리병 안에 통째로 담긴 에메랄드빛 바다와 나",
    tags: ["유리병", "바다", "휴양지", "미니어처", "여행", "코르크"],
    fields: [
      { key: "place", label: "바다 배경", def: "a turquoise Maldives beach with a wooden pier", options: [
        { l: "몰디브 바다", v: "a turquoise Maldives beach with a wooden pier" },
        { l: "제주 바다", v: "a Jeju black-sand beach with a lighthouse" },
        { l: "오키나와", v: "an Okinawa coral beach with clear shallow water" }
      ] },
      { key: "item", label: "미니 소품", def: "a tiny striped parasol", options: [
        { l: "파라솔", v: "a tiny striped parasol" },
        { l: "튜브", v: "a tiny inflatable tube" },
        { l: "서핑보드", v: "a tiny surfboard" }
      ] },
      { key: "text", label: "병 라벨 문구", def: "행복 한 병" }
    ],
    tpl: `{"task":"photo_transform","style":"macro photo of a clear glass bottle with a cork on a sunny windowsill, miniature beach diorama inside","scene":"inside the bottle a tiny seaside scene of {place}, the uploaded person relaxing under {item}, crystal-clear miniature waves, grains of sand, tiny shells; a kraft paper label tied to the bottle neck with Korean text","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{text}"],"lighting":"bright sunny window light, glass reflections","camera":"macro side close-up","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-04", theme: "mini", dual: false, preview: "previews/mini-04.jpg",
    title: "걸리버 여행기 거인",
    desc: "난쟁이 마을에 묶인 거인 나 — 밧줄에 감긴 손가락이 압권",
    tags: ["걸리버", "거인", "소인국", "동화", "미니어처", "판타지"],
    fields: [
      { key: "place", label: "소인국 배경", def: "a tiny storybook village square", options: [
        { l: "마을 광장", v: "a tiny storybook village square" },
        { l: "해변", v: "a tiny moonlit beach" },
        { l: "궁전 앞", v: "the courtyard of a tiny royal palace" }
      ] },
      { key: "caption", label: "동화책 문구", def: "걸리버 민수" }
    ],
    tpl: `{"task":"photo_transform","style":"cinematic storybook fantasy still, Gulliver's Travels reimagined, tilt-shift miniature village, warm lantern light","scene":"a giant uploaded person lying on the ground tied with hundreds of tiny ropes held by dozens of tiny people in {place}, tiny wooden houses and a tiny carriage on their chest, storybook title caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}"],"lighting":"warm storybook dusk light","camera":"low angle, tilt-shift miniature effect","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-05", theme: "mini", dual: false, preview: "previews/mini-05.jpg",
    title: "구름 위 천국 계단",
    desc: "황금 계단을 천천히 오르는 나, 발밑엔 구름 바다와 신의 빛",
    tags: ["천국", "계단", "구름", "판타지", "빛줄기", "환상"],
    fields: [
      { key: "caption", label: "하단 문구", def: "천국까지 9할" },
      { key: "companion", label: "함께 있는 것", def: "a small dog", options: [
        { l: "강아지", v: "a small dog" },
        { l: "구름 고래", v: "a tiny cloud whale" },
        { l: "없음", v: "no companion" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"ethereal fantasy cinema still, endless golden staircase above a sea of clouds, god rays breaking through","scene":"the uploaded person seen from behind climbing a majestic spiral staircase made of glowing gold and white marble, with {companion}, fluffy clouds below, floating feathers and tiny birds, soft heavenly light, caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}"],"lighting":"radiant god rays, soft warm glow","camera":"wide epic composition, low angle","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-06", theme: "mini", dual: false, preview: "previews/mini-06.jpg",
    title: "달나라 우주비행사 깃발 인증",
    desc: "헬멧 바이저에 비친 내 얼굴, 달에 꽂은 깃발과 첫 발자국",
    tags: ["달", "우주비행사", "깃발", "우주", "아폴로", "인증샷"],
    fields: [
      { key: "flag", label: "깃발 문구", def: "민수의 달" },
      { key: "year", label: "연도", def: "2026" },
      { key: "quote", label: "명대사 자막", def: "내 발자국이 인류 최초" }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic lunar surface, Apollo-style space mission photo, black starry sky, Earth rising","scene":"the uploaded person in a white astronaut suit with the face visible through the gold visor, planting a flag on the gray Moon with Korean text and year, footprints in lunar dust, Earth in the background, cinematic subtitle at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{flag}","{year}","{quote}"],"lighting":"harsh sunlight, deep black shadows","camera":"wide low angle, medium shot","negative":"no different person, no celebrity, no generic face, no brand logo, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-07", theme: "mini", dual: false, preview: "previews/mini-07.jpg",
    title: "테라리움 이끼 숲",
    desc: "책상 위 유리 테라리움 속, 이끼 숲을 산책하는 미니 나",
    tags: ["테라리움", "이끼", "유리", "숲", "미니어처", "인테리어"],
    fields: [
      { key: "name", label: "나무 명패 문구", def: "민수의 작은 숲" },
      { key: "activity", label: "미니 속 활동", def: "strolling along a tiny moss path", options: [
        { l: "산책", v: "strolling along a tiny moss path" },
        { l: "낚시", v: "fishing at a tiny moss pond" },
        { l: "독서", v: "reading under a tiny fern" },
        { l: "요가", v: "doing yoga on a moss patch" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"macro terrarium product photograph, lush green moss forest inside a glass jar, desk setting, mist droplets","scene":"a round glass terrarium on a wooden desk filled with layered moss, ferns, tiny mushrooms and pebbles; a miniature figure of the uploaded person {activity}, warm lamp glow, small wooden name tag with Korean text","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{name}"],"lighting":"soft warm lamp light, dewy highlights","camera":"macro close-up through glass","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-08", theme: "mini", dual: false, preview: "previews/mini-08.jpg",
    title: "은하수 등불 여행",
    desc: "별 쏟아지는 밤하늘 아래, 등불 하나 들고 언덕에 선 나",
    tags: ["은하수", "별", "등불", "밤하늘", "여행", "감성"],
    fields: [
      { key: "caption", label: "하단 문구", def: "밤하늘 아래 민수" },
      { key: "lantern", label: "등불 종류", def: "a glowing star-shaped lantern", options: [
        { l: "별 모양 등불", v: "a glowing star-shaped lantern" },
        { l: "종이 등불", v: "a warm paper lantern" },
        { l: "랜턴", v: "a classic camping lantern" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"dreamy night landscape photograph, Milky Way galaxy overhead, fireflies, cinematic bokeh","scene":"the uploaded person seen from behind standing on a grassy hill holding {lantern}, looking up at a vast starry Milky Way, distant mountains and a calm lake reflecting the stars, tiny fireflies, caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}"],"lighting":"cool starlight, warm lantern glow","camera":"wide angle, 14mm night shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-09", theme: "mini", dual: false, preview: "previews/mini-09.jpg",
    title: "작은 상자 속 내 방 디오라마",
    desc: "오픈한 택배 상자 안에 통째로 들어간 내 방, 소파에 누운 미니 나",
    tags: ["상자", "디오라마", "방", "미니어처", "틸트시프트", "소품"],
    fields: [
      { key: "room", label: "방 이름", def: "민수의 방" },
      { key: "thing", label: "손에 든 것", def: "a TV remote", options: [
        { l: "TV 리모컨", v: "a TV remote" },
        { l: "라면", v: "a steaming cup of ramen" },
        { l: "운동화", v: "a pair of sneakers" },
        { l: "게임기", v: "a tiny game controller" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"macro tilt-shift photograph, miniature diorama inside an open cardboard box, cutaway walls, warm room lamp","scene":"an open box on a desk containing a tiny cozy bedroom diorama: sofa, small TV, blankets, plants; the miniature uploaded person lounging on the sofa holding {thing}, miniature Korean name sign on the wall, box flaps folded open","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{room}"],"lighting":"warm lamp glow, soft shadows","camera":"macro 3/4 view, tilt-shift blur","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "mini-10", theme: "mini", dual: false, preview: "previews/mini-10.jpg",
    title: "열기구 타고 동화 마을",
    desc: "알록달록 열기구 바구니에 탄 나, 굽은 지붕 동화 마을 위를 둥실",
    tags: ["열기구", "동화", "마을", "여행", "환상", "하늘"],
    fields: [
      { key: "village", label: "마을 이름", def: "민수 마을" },
      { key: "hour", label: "시간대", def: "warm sunset light", options: [
        { l: "노을", v: "warm sunset light" },
        { l: "아침", v: "fresh golden morning light" },
        { l: "밤", v: "starry night with glowing windows" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"whimsical storybook 3D illustration, colorful hot-air balloon over a tiny fantasy village, soft clouds","scene":"the uploaded person leaning over the basket of a colorful patchwork hot-air balloon waving happily, floating over a storybook village of crooked roofs, winding cobblestone streets and tiny church towers, {hour}, village name on a wooden welcome sign","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{village}"],"lighting":"soft whimsical atmospheric light","camera":"wide aerial 3/4 view","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 9. 우정·가족·모임 ═══════ */
  {
    id: "crew-01", theme: "crew", dual: false, group: true, preview: "previews/crew-01.jpg",
    title: "4인 친구 글램핑 흑백 신문",
    desc: "캠핑의 밤, 네 친구가 신문 1면 톱기사 주인공으로",
    tags: ["친구", "글램핑", "신문", "흑백", "우정", "단체"],
    fields: [
      { key: "name", label: "신문 제호", def: "우정 타임즈" },
      { key: "headline", label: "톱기사 제목", def: "우정 30년, 캠핑 하나로 버틴 사나이들" },
      { key: "date", label: "발행일", def: "2026. 12. 25" }
    ],
    tpl: `{"task":"photo_transform","style":"retro black-and-white newspaper front page on aged paper, halftone photo, ink grain","scene":"a big front-page photo of four friends from the uploaded group photo at a glamping tent site, holding beer cans around a BBQ grill, laughing at the camera; masthead, bold Korean headline, columns of tiny unreadable text and date line","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","text_in_image":["{name}","{headline}","{date}"],"lighting":"scanned newsprint, high-contrast flash photo","camera":"flat newspaper scan","negative":"no different person, no celebrity, no generic face, no readable gibberish body text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-02", theme: "crew", dual: false, group: true, preview: "previews/crew-02.jpg",
    title: "회식 삼겹살 단체 웹툰 컷",
    desc: "삼겹살 굽는 회식 자리, 우리 팀 전원이 웹툰 한 컷에",
    tags: ["회식", "삼겹살", "웹툰", "단체", "말풍선", "직장"],
    fields: [
      { key: "bubble", label: "말풍선 대사", def: "사장님 삼겹살 하나 더요!" },
      { key: "caption", label: "하단 자막", def: "제 3차 · 거침없는 질주" }
    ],
    tpl: `{"task":"photo_transform","style":"photo-comic hybrid Korean webtoon panel, bold speech bubble, exaggerated caption, warm BBQ restaurant","scene":"the group from the uploaded photo seated around a sizzling pork belly grill, soju bottles and side dishes everywhere, everyone making funny exaggerated expressions, steam and comic effects, big speech bubble and caption strip","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","text_in_image":["{bubble}","{caption}"],"lighting":"warm yellow restaurant light, grill glow","camera":"wide table-level shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-03", theme: "crew", dual: false, group: true, preview: "previews/crew-03.jpg",
    title: "부모님 리마인드 웨딩 수채화",
    desc: "결혼 40주년, 다시 입은 웨딩드레스와 턱시도 — 감동 수채화",
    tags: ["부모님", "리마인드웨딩", "수채화", "결혼기념일", "가족", "선물"],
    fields: [
      { key: "title", label: "제목", def: "결혼 40주년" },
      { key: "date", label: "연도", def: "1986 · 2026" },
      { key: "place", label: "배경", def: "a garden arch with white flowers" }
    ],
    tpl: `{"task":"photo_transform","style":"soft watercolor wedding portrait on textured paper, gentle washes, fine ink details, elegant calligraphy","scene":"an elderly couple from the uploaded photo dressed as a bride and groom, the woman in a white wedding dress holding a bouquet, the man in a tuxedo, standing under {place}, floating petals and warm light, Korean title and year written in elegant calligraphy","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","text_in_image":["{title}","{date}"],"lighting":"soft sunlit watercolor glow","camera":"painted portrait, full couple","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-04", theme: "crew", dual: false, group: true, preview: "previews/crew-04.jpg",
    title: "동창회 흑백 졸업앨범 패러디",
    desc: "교복 입은 그 시절로 돌아간 동창들, 빛바랜 졸업앨범 한 장",
    tags: ["동창회", "졸업앨범", "흑백", "교복", "추억", "단체"],
    fields: [
      { key: "school", label: "학교 이름", def: "행복고등학교" },
      { key: "year", label: "졸업 연도", def: "2001년 졸업" },
      { key: "note", label: "앨범 문구", def: "그 시절 우리는 멋졌다" }
    ],
    tpl: `{"task":"photo_transform","style":"vintage black-and-white yearbook class photo, grainy film, faded paper border, retro school backdrop","scene":"a group of friends from the uploaded photo wearing old-school Korean uniforms, standing in rows for a yearbook class photo, nostalgic expressions, school name plaque in front, graduation year and Korean note at the bottom","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","text_in_image":["{school}","{year}","{note}"],"lighting":"soft studio flash, old film grain","camera":"front-facing group portrait","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-05", theme: "crew", dual: false, group: true, preview: "previews/crew-05.jpg",
    title: "골프 모임 영화 포스터",
    desc: "골프웨어 입은 네 남자의 우정 버디무비, 제목만 바꾸면 끝",
    tags: ["골프", "모임", "영화포스터", "버디무비", "우정", "단체"],
    fields: [
      { key: "title", label: "영화 제목", def: "오늘도 OB" },
      { key: "tagline", label: "한 줄 카피", def: "스코어는 잊어라, 우정만 남는다" },
      { key: "date", label: "개봉 표기", def: "2026 대개봉" }
    ],
    tpl: `{"task":"photo_transform","style":"buddy comedy movie poster, warm sunset backlight, golf course fairway, cinematic lens flare","scene":"the group from the uploaded photo in matching polo shirts and caps, holding golf bags and clubs, standing shoulder to shoulder on a golf course at sunset, confident funny poses, big Korean title at the bottom, tagline above, release date line","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","text_in_image":["{title}","{tagline}","{date}"],"lighting":"golden hour rim light, warm glow","camera":"low angle group poster shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-06", theme: "crew", dual: true, group: true, preview: "previews/crew-06.jpg",
    title: "등산 동호회 피규어 4종 세트",
    desc: "회원 네 명이 각자 다른 장비를 든 피규어로, 창문 박스 한정판",
    tags: ["등산", "동호회", "피규어", "4종", "세트", "단체"],
    fields: [
      { key: "set", label: "세트 이름", def: "우리 산악회" },
      { key: "items", label: "미니 소품", def: "보온병 · 김밥 · 등산 스틱 · 응원 깃발" },
      { key: "line", label: "하단 표기", def: "전 4종 · 한정판" }
    ],
    tpl: `{"task":"photo_transform","style":"product photo of a collectible 4-figure window box set, hiking theme packaging, studio macro","scene":"a display box with a clear window showing four miniature figurines, each a member of the hiking club from the uploaded group photo in different hiking outfits, holding miniature props, mountain panorama box art, Korean set name and edition line","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","both_figures_same_person":"every figurine MUST match the exact corresponding uploaded person","text_in_image":["{set}","{items}","{line}"],"lighting":"clean studio product lighting","camera":"straight-on product shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-07", theme: "crew", dual: true, group: true, preview: "previews/crew-07.jpg",
    title: "부부·커플 클레이 인생네컷",
    desc: "점토 인형이 된 둘이 네 컷에서 알콩달콩, 커플 선물용",
    tags: ["커플", "부부", "클레이", "인생네컷", "포토부스", "4컷"],
    fields: [
      { key: "bottom", label: "하단 문구", def: "우리의 네컷 2026" },
      { key: "bg", label: "배경 색", def: "a soft pink backdrop", options: [
        { l: "크림", v: "a soft cream backdrop" },
        { l: "핑크", v: "a soft pink backdrop" },
        { l: "하늘", v: "a baby blue backdrop" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"4-cut photo booth strip, adorable soft matte stop-motion clay figurines of a couple, handmade texture","scene":"a vertical 4-frame photo strip of two clay figurines based on the uploaded couple against {bg}: frame 1 cheek to cheek, frame 2 making a big heart together, frame 3 piggyback laugh, frame 4 forehead touch with hearts; Korean caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","both_figures_same_person":"all four frames MUST show the exact same two uploaded people","text_in_image":["{bottom}"],"lighting":"soft studio light","camera":"top-down flat lay of the print","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-08", theme: "crew", dual: false, group: true, preview: "previews/crew-08.jpg",
    title: "가족 설날 한복 명화 초상",
    desc: "온 가족 한복 입고 거실에 모여, 클래식 유화 가족 초상화",
    tags: ["가족", "설날", "한복", "명화", "초상화", "단체"],
    fields: [
      { key: "title", label: "가문 문구", def: "행복 가문도" },
      { key: "year", label: "연도", def: "2026 설날" },
      { key: "place", label: "배경", def: "a warm living room with New Year rice cake soup on the table" }
    ],
    tpl: `{"task":"photo_transform","style":"classic oil painting family portrait in ornate gold frame, warm interior, museum quality","scene":"the family from the uploaded photo gathered in hanbok in {place}, three generations posing formally yet warmly, soft chandelier light, traditional screen and gifts, Korean calligraphy title and year on a small plaque","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","text_in_image":["{title}","{year}"],"lighting":"warm chandelier glow, painterly shadows","camera":"painted formal family group portrait","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-09", theme: "crew", dual: true, group: true, preview: "previews/crew-09.jpg",
    title: "낚시 모임 대어 뉴스 속보",
    desc: "월척 낚은 형님 + 인셋엔 단체 응원샷, 낚시회 뉴스 1면",
    tags: ["낚시", "대어", "뉴스", "속보", "모임", "월척"],
    fields: [
      { key: "headline", label: "속보 제목", def: "주말 낚시회, 월척 대어 낚아!" },
      { key: "size", label: "물고기 크기", def: "길이 1m 20cm" },
      { key: "time", label: "방송 시각", def: "오전 6시 05분" }
    ],
    tpl: `{"task":"photo_transform","style":"Korean TV breaking news screenshot, outdoor harbor backdrop, broadcast graphics","scene":"main frame: a proud angler from the uploaded photo holding an enormous fish with both arms at a sunrise harbor; inset photo in the corner: the same fishing group cheering from the uploaded group photo; red breaking banner, headline ticker, size label and clock","subject_identity":"EXACT same person from uploaded reference photo for every figure, preserve each person's face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","group_identity":"keep EVERY person's face exactly as in the uploaded photo, no invented or substituted faces","both_figures_same_person":"both the main angler and the inset group MUST show the exact same uploaded people","text_in_image":["속보","{headline}","{size}","{time}"],"lighting":"crisp morning sunlight, TV broadcast color","camera":"main medium shot + inset inset photo","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "crew-10", theme: "crew", dual: false, preview: "previews/crew-10.jpg",
    title: "생일 주인공 왕관 트로피",
    desc: "황금 왕관 + 트로피 든 생일 주인공, 컨페티 폭발 축하 짤",
    tags: ["생일", "왕관", "트로피", "축하", "컨페티", "선물"],
    fields: [
      { key: "name", label: "주인공 이름", def: "민수" },
      { key: "age", label: "나이 표기", def: "33번째 생일" },
      { key: "wish", label: "소원 문구", def: "올해는 다 이룬다" }
    ],
    tpl: `{"task":"photo_transform","style":"playful birthday celebration studio photo, giant gold crown, confetti, balloons, bright flash","scene":"the uploaded person wearing a huge golden birthday crown and holding up a shiny trophy, mouth open in joy, colorful confetti falling, pastel balloon wall behind, bold Korean birthday caption and wish line at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{name}","{age}","{wish}"],"lighting":"bright party flash, shiny confetti","camera":"medium shot, slightly low angle","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 10. 프로필·감성·카드 ═══════ */
  {
    id: "card-01", theme: "card", dual: false, preview: "previews/card-01.jpg",
    title: "흑백 라이카 필름 스냅",
    desc: "필름 그레인 살아 있는 흑백 거리 스냅, 프사로 쓰기 딱 좋은 톤",
    tags: ["흑백", "라이카", "필름", "스냅", "프로필", "거리"],
    fields: [
      { key: "caption", label: "필름 표기", def: "Leica M6 · 2026" },
      { key: "place", label: "배경 장소", def: "a quiet Seoul back alley", options: [
        { l: "골목", v: "a quiet Seoul back alley" },
        { l: "카페 창가", v: "a sunlit cafe window seat" },
        { l: "지하철", v: "an old subway platform" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"black-and-white 35mm film street snap, Kodak Tri-X grain, high contrast, candid Leica look","scene":"the uploaded person in a natural candid moment at {place}, soft window light on the face, slightly out-of-focus background, authentic film dust and grain, small film caption at the bottom corner","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}"],"lighting":"natural side light, deep blacks","camera":"35mm f/2, candid eye level","negative":"no different person, no celebrity, no generic face, no color, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-02", theme: "card", dual: true, preview: "previews/card-02.jpg",
    title: "폴라로이드 사진 벽 콜라주",
    desc: "벽 가득 붙은 폴라로이드 전부가 나 — 추억 조각 콜라주",
    tags: ["폴라로이드", "콜라주", "사진벽", "추억", "감성", "인테리어"],
    fields: [
      { key: "caption", label: "가운데 문구", def: "기억 조각들" },
      { key: "theme", label: "사진 주제", def: "travel memories", options: [
        { l: "여행", v: "travel memories" },
        { l: "일상", v: "everyday moments" },
        { l: "겨울", v: "winter days" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"cozy wall covered with overlapping instant polaroid photos, fairy lights, masking tape, warm lamp light","scene":"many polaroid photos pinned on the wall, every single photo shows the same uploaded person in different {theme} poses and places; one large polaroid held in the foreground with Korean caption written on the white border","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","both_figures_same_person":"every polaroid photo MUST show the exact same uploaded person","text_in_image":["{caption}"],"lighting":"warm fairy lights, soft shadows","camera":"35mm eye level wall shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-03", theme: "card", dual: false, preview: "previews/card-03.jpg",
    title: "사극풍 한복 인생 화보",
    desc: "한옥 마당에 선 한복 화보 — 안개 낀 아침, 잡지 화보 퀄리티",
    tags: ["한복", "사극", "화보", "한옥", "인생샷", "전통"],
    fields: [
      { key: "title", label: "화보 문구", def: "민수, 한 장의 화보" },
      { key: "place", label: "배경", def: "a quiet hanok courtyard at dawn", options: [
        { l: "한옥 마당", v: "a quiet hanok courtyard at dawn" },
        { l: "궁궐", v: "a grand palace corridor" },
        { l: "소나무 숲", v: "a misty pine forest" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"editorial sageuk magazine photoshoot, cinematic soft mist, elegant hanbok, film still quality","scene":"the uploaded person in a flowing hanbok standing in {place}, calm dignified pose, wind lifting the sleeves, traditional architecture and soft mist behind, graceful composition, elegant Korean title at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}"],"lighting":"soft dawn light, gentle fog glow","camera":"85mm portrait, shallow depth","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-04", theme: "card", dual: false, preview: "previews/card-04.jpg",
    title: "유럽 카페 에디토리얼",
    desc: "파리 테라스에서 커피 한 잔, 오후 세 시 햇살 에디토리얼",
    tags: ["유럽", "카페", "에디토리얼", "파리", "커피", "여행"],
    fields: [
      { key: "caption", label: "문구", def: "오후 세 시, 파리에서" },
      { key: "city", label: "도시", def: "a Parisian cafe terrace", options: [
        { l: "파리", v: "a Parisian cafe terrace" },
        { l: "로마", v: "a Roman piazza cafe" },
        { l: "프라하", v: "a Prague old-town cobblestone cafe" }
      ] },
      { key: "drink", label: "음료·소품", def: "an espresso cup", options: [
        { l: "에스프레소", v: "an espresso cup" },
        { l: "라떼", v: "a latte with foam art" },
        { l: "크루아상", v: "a golden croissant" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"European cafe editorial photograph, warm afternoon film look, shallow depth of field, magazine spread","scene":"the uploaded person sitting relaxed at {city}, holding {drink}, soft sunlight across the face, wicker chair, cobblestones and old buildings softly blurred behind, film grain, small caption text","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}"],"lighting":"warm golden afternoon sun, gentle lens flare","camera":"50mm, candid editorial portrait","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-05", theme: "card", dual: false, preview: "previews/card-05.jpg",
    title: "비 오는 밤 네온 홍콩 영화 컷",
    desc: "젖은 골목 네온사인, 우산 쓴 나 — 90년대 홍콩 누아르 한 장면",
    tags: ["홍콩", "네온", "비", "밤", "영화", "누아르"],
    fields: [
      { key: "caption", label: "자막 문구", def: "빗속의 민수" },
      { key: "sign", label: "네온사인 문구", def: "홍콩 1997" }
    ],
    tpl: `{"task":"photo_transform","style":"1990s Hong Kong neon noir film still, rain-soaked alley, wet reflections, cinematic teal and red","scene":"the uploaded person in a long coat standing under a clear umbrella in a narrow neon-lit alley at night, rain streaks, glowing vertical neon signs with Korean text, puddle reflections, moody film grain, subtitle at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}","{sign}"],"lighting":"neon pink, cyan and red glow, wet reflections","camera":"anamorphic 35mm, medium wide","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-06", theme: "card", dual: false, preview: "previews/card-06.jpg",
    title: "행운의 타로 카드",
    desc: "금박 테두리 타로 카드 속 전설이 된 나 — THE LEGEND",
    tags: ["타로", "카드", "운세", "금박", "신비", "행운"],
    fields: [
      { key: "title", label: "카드 제목", def: "THE LEGEND" },
      { key: "number", label: "카드 번호", def: "XII" },
      { key: "sub", label: "하단 문구", def: "운명의 주인" }
    ],
    tpl: `{"task":"photo_transform","style":"mystical tarot card illustration, gold foil border, ornate arcane frame, dark velvet background, celestial motifs","scene":"a tarot card featuring the uploaded person as a robed figure surrounded by stars, a crescent moon, sun rays and a glowing halo, rich navy and gold tones, Roman numeral at the top, card title and Korean subtitle at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{title}","{number}","{sub}"],"lighting":"mystical golden glow, candlelight","camera":"straight-on card layout","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-07", theme: "card", dual: false, preview: "previews/card-07.jpg",
    title: "대박 기원 금박 부적",
    desc: "부적처럼 금박 박힌 내 얼굴 + 붉은 도장, 올해 소원 적어 쓰기",
    tags: ["부적", "금박", "대박", "소원", "행운", "로또"],
    fields: [
      { key: "spell", label: "주문 문구", def: "대박" },
      { key: "wish", label: "소원", def: "올해 무조건 로또" },
      { key: "date", label: "연도", def: "2026" }
    ],
    tpl: `{"task":"photo_transform","style":"golden Korean talisman card, shiny gold foil stamping, red seal stamp, aged paper with torn edges","scene":"a mystical Korean lucky charm: the uploaded person's face inside a circular gold medallion, decorative talisman strokes and swirls around it, red square seal stamp, bold catchword and wish line, year at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{spell}","{wish}","{date}"],"lighting":"gold foil reflections, warm amber light","camera":"top-down flat lay","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-08", theme: "card", dual: false, preview: "previews/card-08.jpg",
    title: "90년대 Y2K 캠코더 캡처",
    desc: "주황빛 타임스탬프 + 스캔라인, 1999년 캠코더 화면 속 나",
    tags: ["Y2K", "캠코더", "90년대", "VHS", "레트로", "타임스탬프"],
    fields: [
      { key: "stamp", label: "타임스탬프", def: "1999. 12. 31" },
      { key: "caption", label: "화면 문구", def: "민수의 Y2K" }
    ],
    tpl: `{"task":"photo_transform","style":"90s camcorder viewfinder frame, VHS low-fi color, chromatic aberration, scanlines, orange timestamp","scene":"the uploaded person in a flashy 90s outfit leaning toward the camera in a neon-lit room, REC indicator at the top-left, orange timestamp at the bottom-right, slight tape distortion and tracking lines, Korean caption at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{stamp}","{caption}","REC"],"lighting":"harsh camcorder flash, low-fi color","camera":"handheld camcorder close-up","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-09", theme: "card", dual: false, preview: "previews/card-09.jpg",
    title: "빈티지 사원증 · 명예 회원증",
    desc: "필름이 낀 라미네이트 사원증, 반짝이 홀로그램 스티커까지",
    tags: ["사원증", "멤버십", "빈티지", "명함", "신분증", "레트로"],
    fields: [
      { key: "company", label: "소속 이름", def: "행복 명예 회원" },
      { key: "name", label: "이름", def: "민수" },
      { key: "id", label: "번호", def: "NO. 0001" }
    ],
    tpl: `{"task":"photo_transform","style":"vintage laminated employee ID card on a lanyard, scuffed edges, retro 80s design, hologram sticker, studio macro","scene":"a faded glossy ID badge showing a portrait of the uploaded person, company name at the top, name and number printed below, small hologram sticker, barcode strip, lying on a wooden desk with a lanyard","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{company}","{name}","{id}"],"lighting":"soft desk lamp light, laminate glare","camera":"top-down macro product shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "card-10", theme: "card", dual: false, preview: "previews/card-10.jpg",
    title: "겨울 눈 내리는 영화 한 장면",
    desc: "첫눈 내리는 밤, 코트 입고 스크린을 바라보는 나 — 영화 같은 한 컷",
    tags: ["겨울", "눈", "영화", "첫눈", "감성", "자막"],
    fields: [
      { key: "caption", label: "영화 제목", def: "첫눈이 오면" },
      { key: "line", label: "자막 대사", def: "그날 우리는 만났다" }
    ],
    tpl: `{"task":"photo_transform","style":"cinematic winter film still, heavy falling snow, warm streetlight bokeh, film grain, letterbox subtitle","scene":"the uploaded person in a long coat and scarf standing under a glowing streetlamp on a snowy night street, breath visible in the cold, gentle smile toward the camera, bokeh city lights, title and a Korean subtitle line at the bottom","subject_identity":"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face","text_in_image":["{caption}","{line}"],"lighting":"warm streetlamp glow, cold blue night","camera":"anamorphic 50mm, medium shot","negative":"no different person, no celebrity, no generic face, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 11. 일본·레트로 ═══════ */
  {
    id: "jp-01", theme: "japan", dual: false, preview: "previews/jp-01.jpg",
    title: "도톤보리 글리코상 점프 패러디",
    desc: "팔 벌리고 한쪽 다리 든 채 달리는 네온 간판 속 주인공 — 오사카 밤거리",
    tags: ["도톤보리", "오사카", "네온사인", "점프", "야경", "패러디"],
    fields: [
      { key: "caption", label: "간판 문구", def: "도톤보리 밤거리" },
      { key: "pose", label: "달리는 표정", def: "a big confident grin", options: [{ l: "자신만만한 미소", v: "a big confident grin" }, { l: "활짝 웃음", v: "a big bright laugh" }, { l: "진지한 무표정", v: "a deadpan serious face" }] },
      { key: "wear", label: "달리는 옷차림", def: "a retro white running shirt and blue shorts", options: [{ l: "레트로 운동복", v: "a retro white running shirt and blue shorts" }, { l: "유카타", v: "a traditional yukata" }, { l: "정장", v: "a neat business suit" }, { l: "후드티 + 반바지", v: "a hoodie and shorts" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"night photograph of Dotonbori in Osaka, towering glowing neon signboards, canal reflections, 35mm film look\",\"scene\":\"a giant bright neon signboard above the canal showing the uploaded person running in the iconic arms-spread one-leg-raised pose, {pose}, wearing {wear}, surrounded by colorful neon signs and shop fronts, crowds blurred below, a glowing Korean caption on the sign\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{caption}\"],\"lighting\":\"vibrant neon glow at night, wet street reflections\",\"camera\":\"low-angle wide shot, 24mm\",\"negative\":\"no different person, no celebrity, no generic face, no brand logo, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-02", theme: "japan", dual: false, preview: "previews/jp-02.jpg",
    title: "설경 노천 온천 료칸",
    desc: "눈 내리는 대나무 울타리 노천탕에 몸 담그고, 머리 위엔 수건 한 장",
    tags: ["온천", "료칸", "설경", "노천탕", "힐링", "유카타"],
    fields: [
      { key: "place", label: "료칸 이름", def: "유키노유 료칸" },
      { key: "wear", label: "목욕 차림", def: "a white towel folded on top of the head and a light yukata", options: [{ l: "머리 위 수건 + 유카타", v: "a white towel folded on top of the head and a light yukata" }, { l: "유카타", v: "a light cotton yukata" }, { l: "목욕가운", v: "a soft bathrobe" }] },
      { key: "mood", label: "표정", def: "a relaxed blissful smile", options: [{ l: "황홀한 미소", v: "a relaxed blissful smile" }, { l: "눈 감고 휴식", v: "eyes closed in peaceful rest" }, { l: "활짝 웃음", v: "a big bright laugh" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"photorealistic Japanese open-air hot spring at a snowy ryokan, steam rising, winter dusk\",\"scene\":\"the uploaded person soaking shoulder-deep in the milky rotenburo hot spring water, {wear}, {mood}, snow falling softly on rocks and pine branches, wooden bath house and paper lanterns behind, warm steam swirling\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{place}\"],\"lighting\":\"warm lantern glow against cold blue snow light\",\"camera\":\"50mm medium shot, soft focus\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-03", theme: "japan", dual: false, preview: "previews/jp-03.jpg",
    title: "교토 붉은 도리이 사찰 산책",
    desc: "주홍빛 도리이 터널 아래 단풍 든 사찰 길을 걷는 나 — 교토 감성",
    tags: ["교토", "도리이", "사찰", "단풍", "벚꽃", "여행"],
    fields: [
      { key: "place", label: "사찰 이름", def: "교토 모미지 절" },
      { key: "season", label: "계절", def: "vivid red autumn maple leaves", options: [{ l: "가을 단풍", v: "vivid red autumn maple leaves" }, { l: "봄 벚꽃", v: "soft pink cherry blossoms in full bloom" }, { l: "눈 덮인 겨울", v: "quiet snow-covered winter branches" }] },
      { key: "wear", label: "옷차림", def: "a casual jacket and jeans", options: [{ l: "캐주얼 재킷 + 청바지", v: "a casual jacket and jeans" }, { l: "유카타", v: "a traditional yukata" }, { l: "정장", v: "a neat business suit" }, { l: "등산복 + 배낭", v: "hiking clothes and a small backpack" }] },
      { key: "mood", label: "표정", def: "a gentle serene smile", options: [{ l: "잔잔한 미소", v: "a gentle serene smile" }, { l: "활짝 웃음", v: "a big bright laugh" }, { l: "무표정", v: "a deadpan serious face" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"photorealistic travel photo at a historic Kyoto shrine, a tunnel of vermilion torii gates, soft morning light\",\"scene\":\"the uploaded person walking down a stone path under hundreds of bright vermilion torii gates, {wear}, {mood}, {season} framing the path, dappled light, a wooden sign with Korean lettering at the entrance\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{place}\"],\"lighting\":\"soft golden morning sun through leaves\",\"camera\":\"35mm eye-level, shallow depth\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-04", theme: "japan", dual: false, preview: "previews/jp-04.jpg",
    title: "바다 보이는 시골길 철도 건널목",
    desc: "파란 하늘과 바다, 한적한 동네 철길 건널목 앞에 선 나 — 에노덴 감성",
    tags: ["시골길", "철길", "건널목", "바다", "전철", "에노덴"],
    fields: [
      { key: "place", label: "역 표지판 문구", def: "하마노 역" },
      { key: "time", label: "시간대", def: "bright clear blue sky and sparkling sea", options: [{ l: "맑은 낮 바다", v: "bright clear blue sky and sparkling sea" }, { l: "석양 노을", v: "a glowing orange sunset over the sea" }, { l: "흐린 날", v: "soft overcast light with grey clouds" }] },
      { key: "pose", label: "포즈", def: "standing by the railway crossing waiting for the train", options: [{ l: "건널목 앞에 서기", v: "standing by the railway crossing waiting for the train" }, { l: "손 흔들기", v: "waving at the passing train" }, { l: "자전거 타기", v: "sitting on a bicycle at the crossing" }] },
      { key: "wear", label: "옷차림", def: "a casual jacket and jeans", options: [{ l: "캐주얼 재킷 + 청바지", v: "a casual jacket and jeans" }, { l: "유카타", v: "a traditional yukata" }, { l: "후드티 + 반바지", v: "a hoodie and shorts" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"photorealistic nostalgic Japanese seaside countryside photo, soft film colors, 35mm\",\"scene\":\"the uploaded person at a small railway level crossing on a quiet seaside village road, {pose}, {wear}, {time}, an old green-and-cream local train approaching, utility poles and low houses along the road, a station sign with Korean lettering\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{place}\"],\"lighting\":\"bright natural daylight, soft sea breeze haze\",\"camera\":\"35mm eye-level, wide shot\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-05", theme: "japan", dual: false, preview: "previews/jp-05.jpg",
    title: "쇼와 레트로 도쿄 밤 골목",
    desc: "빨간 등롱 이자카야가 늘어선 젖은 골목, 90년대 필름 감성 한 컷",
    tags: ["쇼와", "도쿄", "이자카야", "등롱", "필름", "밤골목"],
    fields: [
      { key: "shop", label: "가게 간판", def: "민수 이자카야" },
      { key: "wear", label: "옷차림", def: "a retro jacket and jeans", options: [{ l: "레트로 재킷", v: "a retro jacket and jeans" }, { l: "정장", v: "a neat business suit" }, { l: "유카타", v: "a traditional yukata" }, { l: "후드티 + 반바지", v: "a hoodie and shorts" }] },
      { key: "mood", label: "표정", def: "a relaxed grin", options: [{ l: "여유로운 미소", v: "a relaxed grin" }, { l: "활짝 웃음", v: "a big bright laugh" }, { l: "무표정", v: "a deadpan serious face" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"Showa-era retro Tokyo back alley at night, 35mm film photograph, grain, warm red lanterns, wet asphalt\",\"scene\":\"the uploaded person standing in a narrow alley lined with tiny izakaya and glowing red paper lanterns, {wear}, {mood}, hand-painted shop signs, steam from a food stall, reflections on wet pavement\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{shop}\"],\"lighting\":\"warm red lantern glow, moody night shadows\",\"camera\":\"35mm candid, eye-level medium shot\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-06", theme: "japan", dual: false, preview: "previews/jp-06.jpg",
    title: "새벽 편의점 앞 감성 컷",
    desc: "따뜻한 불빛 아래 편의점과 자판기 앞, 새벽 공기 속 나",
    tags: ["편의점", "자판기", "새벽", "야간", "감성", "일본"],
    fields: [
      { key: "store", label: "편의점 간판", def: "별빛 마트" },
      { key: "item", label: "손에 든 것", def: "a warm canned coffee", options: [{ l: "따뜻한 캔커피", v: "a warm canned coffee" }, { l: "삼각김밥", v: "a triangle rice ball snack" }, { l: "우유 한 병", v: "a bottle of milk" }, { l: "빈손", v: "empty hands" }] },
      { key: "mood", label: "표정", def: "a sleepy soft smile", options: [{ l: "나른한 미소", v: "a sleepy soft smile" }, { l: "활짝 웃음", v: "a big bright laugh" }, { l: "무표정", v: "a deadpan serious face" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"photorealistic late-night Japanese street photo in front of a brightly lit convenience store, vending machines glowing, quiet empty street, cinestill film grain\",\"scene\":\"the uploaded person standing outside a small convenience store at two in the morning, holding {item}, {mood}, rows of vending machines and bright window light behind, a bicycle parked nearby, soft mist in the air\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{store}\"],\"lighting\":\"cool fluorescent store light mixed with warm vending machine glow\",\"camera\":\"35mm eye-level, medium shot\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-07", theme: "japan", dual: false, preview: "previews/jp-07.jpg",
    title: "후지산 뷰 호수 유카타 엽서",
    desc: "아침 안개 낀 호수에 비친 후지산, 유카타 입은 나의 여행 엽서",
    tags: ["후지산", "호수", "유카타", "엽서", "안개", "일출"],
    fields: [
      { key: "caption", label: "엽서 문구", def: "후지산의 아침" },
      { key: "wear", label: "옷차림", def: "a navy yukata with a white sash", options: [{ l: "남색 유카타", v: "a navy yukata with a white sash" }, { l: "흰색 유카타", v: "a white yukata with a dark sash" }, { l: "캐주얼 재킷", v: "a casual jacket and jeans" }] },
      { key: "time", label: "시간대", def: "soft pink sunrise mist", options: [{ l: "새벽 안개 일출", v: "soft pink sunrise mist" }, { l: "맑은 오후", v: "clear sunny afternoon light" }, { l: "노을", v: "a warm orange sunset glow" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"photorealistic Japanese travel postcard photograph, Mount Fuji across a calm lake, morning mist, soft pastel tones\",\"scene\":\"the uploaded person standing on a wooden lakeside pier in {wear}, calm lake reflecting the snow-capped cone of Mount Fuji, {time}, a small red torii at the water's edge in the distance, a postcard caption at the bottom\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{caption}\"],\"lighting\":\"soft diffused sunrise light, gentle haze\",\"camera\":\"35mm wide shot, serene composition\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-08", theme: "japan", dual: false, preview: "previews/jp-08.jpg",
    title: "쇼와 레트로 찻집 멜론소다",
    desc: "빈티지 찻집 창가, 초록빛 멜론소다 한 잔과 레트로 인테리어",
    tags: ["킷사텐", "멜론소다", "쇼와", "찻집", "레트로", "크림소다"],
    fields: [
      { key: "cafe", label: "찻집 이름", def: "쇼와 찻집" },
      { key: "drink", label: "주문 음료", def: "a bright green melon soda float", options: [{ l: "멜론소다 플로트", v: "a bright green melon soda float" }, { l: "크림소다", v: "a blue cream soda float" }, { l: "푸딩 세트", v: "a custard pudding set" }] },
      { key: "mood", label: "표정", def: "a satisfied smile", options: [{ l: "만족스러운 미소", v: "a satisfied smile" }, { l: "활짝 웃음", v: "a big bright laugh" }, { l: "무표정", v: "a deadpan serious face" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"retro Showa-era Japanese kissaten cafe interior, warm wood, vintage lamps, film photo, soft window light\",\"scene\":\"the uploaded person sitting at a window table in a cozy old kissaten, holding a tall glass of {drink}, {mood}, leather booth seats, a retro wall clock and framed menu on the wall, a wooden cafe sign\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{cafe}\"],\"lighting\":\"warm afternoon window light, soft shadows\",\"camera\":\"50mm medium shot, shallow depth\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-09", theme: "japan", dual: false, preview: "previews/jp-09.jpg",
    title: "시부야 스크램블 교차로 시네마틱 컷",
    desc: "비 오는 밤 네온 군중 한가운데, 슬로우 셔터로 번진 빛 속 주인공",
    tags: ["시부야", "교차로", "네온", "비", "슬로우셔터", "도쿄"],
    fields: [
      { key: "sign", label: "전광판 문구", def: "도쿄의 밤" },
      { key: "wear", label: "옷차림", def: "a dark coat", options: [{ l: "검은 코트", v: "a dark coat" }, { l: "정장", v: "a neat business suit" }, { l: "후드티", v: "a hoodie" }] },
      { key: "mood", label: "표정", def: "a calm confident look", options: [{ l: "차분한 자신감", v: "a calm confident look" }, { l: "활짝 웃음", v: "a big bright laugh" }, { l: "무표정", v: "a deadpan serious face" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"cinematic night photograph of the Shibuya scramble crossing in Tokyo, slow shutter light trails, rain, neon billboards, teal and magenta grade\",\"scene\":\"the uploaded person standing still in the middle of the crowded scramble crossing at night, {wear}, {mood}, umbrellas and blurred crowds streaming around, glowing billboard screens and light trails, wet pavement reflections\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{sign}\"],\"lighting\":\"neon billboard glow, rain reflections, teal and magenta\",\"camera\":\"35mm cinematic still, slow shutter\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },
  {
    id: "jp-10", theme: "japan", dual: false, preview: "previews/jp-10.jpg",
    title: "여름밤 마츠리 불꽃놀이",
    desc: "유카타 차림으로 축제 노점 사이, 머리 위로 불꽃이 터지는 여름밤",
    tags: ["마츠리", "불꽃놀이", "유카타", "축제", "여름밤", "포스터"],
    fields: [
      { key: "festival", label: "축제 이름", def: "여름 불꽃 축제" },
      { key: "wear", label: "유카타", def: "a light blue yukata with a red sash", options: [{ l: "하늘색 유카타", v: "a light blue yukata with a red sash" }, { l: "남색 유카타", v: "a navy yukata with a white sash" }, { l: "흰색 유카타", v: "a white yukata with a navy sash" }] },
      { key: "mood", label: "표정", def: "a bright happy smile", options: [{ l: "환한 미소", v: "a bright happy smile" }, { l: "활짝 웃음", v: "a big bright laugh" }, { l: "잔잔한 미소", v: "a gentle serene smile" }] }
    ],
    tpl: `{\"task\":\"photo_transform\",\"style\":\"photorealistic Japanese summer festival night photograph, fireworks over a river, paper lanterns, vibrant poster look\",\"scene\":\"the uploaded person in {wear} standing among festival food stalls and paper lanterns, {mood}, looking back over the shoulder, huge colorful fireworks blooming in the night sky above the river, a crowd in yukata blurred behind\",\"subject_identity\":\"EXACT same person from uploaded reference photo, preserve face/eyes/hair/expression, NO different person, NO celebrity, NO generic face\",\"text_in_image\":[\"{festival}\"],\"lighting\":\"colorful fireworks glow, warm lantern light\",\"camera\":\"35mm eye-level, medium shot\",\"negative\":\"no different person, no celebrity, no generic face, no extra text, no watermark\",\"aspect\":\"4:5\"}`
  },

  /* ═══════ 12. 반려동물·음식·맛집 (비인물) ═══════ */
  {
    id: "pet-01", theme: "petfood", dual: false, preview: "previews/pet-01.jpg",
    title: "반려동물 조선시대 어진",
    desc: "우리 댕댕이·냥주인이 곤룡포 입고 어진 주인공, 비단 족자 위엄",
    tags: ["반려동물", "어진", "조선", "곤룡포", "강아지", "고양이"],
    fields: [
      { key: "plaque", label: "작품 명패", def: "충견 대왕 어진" },
      { key: "verse", label: "그림 속 글귀", def: "간식 앞에서는 현명하시니라" }
    ],
    tpl: `{"task":"photo_transform","style":"Joseon dynasty royal portrait (Eojin) on aged silk scroll, museum display, delicate ink and mineral pigments","scene":"the uploaded pet painted as a Joseon king: seated regally on a red royal cushion, wearing a crimson gonryongpo dragon robe and an ikseongwan-style royal cap, dignified stare, brush-written Korean calligraphy beside it, wooden plaque at the bottom","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{plaque}","{verse}"],"lighting":"warm museum spotlight on silk","camera":"front-facing hanging scroll view","negative":"no different subject, no other pet, no celebrity, no generic animal, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-02", theme: "petfood", dual: false, preview: "previews/pet-02.jpg",
    title: "반려동물 현상금 수배지",
    desc: "간식 창고 털어 먹은 우리 아이, 세피아 펜화 수배지로 공개 수배",
    tags: ["반려동물", "수배지", "현상금", "WANTED", "죄명", "간식"],
    fields: [
      { key: "name", label: "이름", def: "초코 (3세·견종 미상)" },
      { key: "crime", label: "죄명", def: "간식 창고 무단 침입" },
      { key: "reward", label: "현상금", def: "현상금 소세지 100개" }
    ],
    tpl: `{"task":"photo_transform","style":"aged kraft paper wild-west wanted poster, sepia pen sketch of a pet, torn edges, nail holes","scene":"a vintage wanted poster pinned to a wooden wall, sepia ink portrait of the uploaded pet as a cute but unrepentant outlaw, big bold serif WANTED heading, Korean name, crime and reward lines below","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["WANTED","{name}","{crime}","{reward}"],"lighting":"faded warm saloon light","camera":"straight-on poster scan","negative":"no different subject, no other pet, no generic animal, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-03", theme: "petfood", dual: false, preview: "previews/pet-03.jpg",
    title: "반려동물 한정판 피규어 박스",
    desc: "간식 봉지·공·목줄까지 든 우리 아이 피규어, 블리스터 박스 채로",
    tags: ["반려동물", "피규어", "블리스터", "한정판", "박스", "굿즈"],
    fields: [
      { key: "box", label: "박스 제목", def: "우리집 주인님" },
      { key: "items", label: "미니 소품", def: "간식 봉지 · 공 · 목줄" },
      { key: "line", label: "하단 표기", def: "LIMITED EDITION 1/1" }
    ],
    tpl: `{"task":"photo_transform","style":"product photo of a collectible pet figurine in a clear plastic blister pack on printed cardboard, studio macro","scene":"a detailed miniature figurine of the uploaded pet in a sitting pose, with tiny accessories laid out beside it, sealed in a blister pack; cute illustrated packaging header with bold Korean box title and edition line","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{box}","{items}","{line}"],"lighting":"clean softbox product lighting, plastic reflections","camera":"straight-on macro product shot","negative":"no different subject, no other pet, no generic animal, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-04", theme: "petfood", dual: true, preview: "previews/pet-04.jpg",
    title: "반려동물 TV 뉴스 속보",
    desc: "앵커 데스크 + 인셋 두 장 모두 우리 아이, 간식 절도 공개 수배",
    tags: ["반려동물", "뉴스", "속보", "간식", "절도", "짤"],
    fields: [
      { key: "station", label: "방송사 이름", def: "멍멍 뉴스" },
      { key: "headline", label: "속보 제목", def: "댕댕이, 간식 절도 혐의로 공개 수배" },
      { key: "clock", label: "방송 시각", def: "20:05" }
    ],
    tpl: `{"task":"photo_transform","style":"realistic Korean TV evening news broadcast screenshot, clean broadcast graphics, studio desk","scene":"a serious news broadcast: big inset mugshot of the uploaded pet looking guilty at the camera, a second small inset CCTV still of the same pet stealing a snack bag; red breaking banner top-left, bold ticker headline, station logo and clock","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","both_figures_same_person":"both the mugshot inset and the CCTV inset MUST show the exact same uploaded pet","text_in_image":["속보","{headline}","{station}","{clock}"],"lighting":"crisp studio lighting, TV broadcast color","camera":"fixed broadcast wide shot with insets","negative":"no different subject, no other pet, no generic animal, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-05", theme: "petfood", dual: false, preview: "previews/pet-05.jpg",
    title: "반려동물 보그 매거진 표지",
    desc: "니트 입은 우리 아이가 패션지 커버 모델, VOGUE PAW",
    tags: ["반려동물", "보그", "매거진", "표지", "화보", "패션"],
    fields: [
      { key: "masthead", label: "잡지 제호", def: "VOGUE PAW" },
      { key: "coverline", label: "표지 기사", def: "올겨울 최고의 털코트" },
      { key: "issue", label: "호수", def: "2026. 12" }
    ],
    tpl: `{"task":"photo_transform","style":"high-fashion luxury magazine cover photograph, studio lighting, glossy print, minimal backdrop","scene":"the uploaded pet posing like a supermodel in a stylish knit sweater, chin up, proud gaze, soft beige studio backdrop, huge serif masthead at the top, chic cover lines on the side, issue date at the bottom","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{masthead}","{coverline}","{issue}"],"lighting":"soft editorial studio light","camera":"85mm portrait, eye level","negative":"no different subject, no other pet, no generic animal, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-06", theme: "petfood", dual: false, preview: "previews/pet-06.jpg",
    title: "우리 가게 음식 미슐랭 커버",
    desc: "클로슈 아래 반짝이는 대표 메뉴, 별 세 개 음식 잡지 커버",
    tags: ["음식", "미슐랭", "커버", "맛집", "요리", "식당"],
    fields: [
      { key: "dish", label: "대표 메뉴", def: "민수네 시그니처 보쌈" },
      { key: "restaurant", label: "가게 이름", def: "민수네 국밥" },
      { key: "year", label: "연도", def: "2026" }
    ],
    tpl: `{"task":"photo_transform","style":"luxury gourmet guide magazine cover, fine-dining food photography, cream and deep red elegant layout, three star icons","scene":"the uploaded dish presented on a white porcelain plate under a silver cloche lifted just above it, glossy sauce, garnish, steam, dramatic studio spotlight, Korean cover title and restaurant name, year at the bottom","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{dish}","{restaurant}","{year}"],"lighting":"fine-dining studio spotlight, rich shadows","camera":"macro 3/4 food shot, shallow depth","negative":"no different dish, no other food, no generic food, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-07", theme: "petfood", dual: false, preview: "previews/pet-07.jpg",
    title: "먹던 음식 흑백 펜화 레시피 노트",
    desc: "그 한 접시를 흑백 펜화로 그린 레시피 노트, 손글씨 메모까지",
    tags: ["음식", "펜화", "레시피", "노트", "흑백", "드로잉"],
    fields: [
      { key: "dish", label: "요리 이름", def: "엄마의 된장찌개" },
      { key: "note", label: "손글씨 메모", def: "된장 두 숟갈, 사랑 한 스푼" }
    ],
    tpl: `{"task":"photo_transform","style":"open recipe notebook page, detailed black-ink pen illustration of food, hand-lettered notes, coffee stain, washi tape","scene":"a cream notebook page with a fine cross-hatched pen drawing of the uploaded dish, steam lines, ingredient doodles, handwritten Korean recipe note, paper clips and a small spoon beside it, warm desk flat lay","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{dish}","{note}"],"lighting":"warm desk lamp light, paper texture","camera":"top-down flat lay","negative":"no different dish, no other food, no generic food, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-08", theme: "petfood", dual: false, preview: "previews/pet-08.jpg",
    title: "우리 동네 맛집 전단지",
    desc: "빨강·노랑 굵은 글씨에 대표 메뉴 사진, 동네 배달 전단지 감성",
    tags: ["맛집", "전단지", "홍보", "배달", "식당", "동네"],
    fields: [
      { key: "shop", label: "가게 이름", def: "민수네 국밥" },
      { key: "menu", label: "대표 메뉴", def: "얼큰 순대국 9,000원" },
      { key: "phone", label: "전화번호", def: "02-1234-5678" }
    ],
    tpl: `{"task":"photo_transform","style":"Korean neighborhood restaurant flyer, loud bold red and yellow print design, A5 flyer, appetizing food photo","scene":"a delivery flyer featuring a big hero photo of the uploaded dish steaming in a bowl, red Korean shop name at the top, bold menu line with price, phone number, small coupon stamps and side dish photos","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{shop}","{menu}","{phone}"],"lighting":"bright appetizing studio light","camera":"flat flyer layout","negative":"no different dish, no other food, no generic food, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-09", theme: "petfood", dual: false, preview: "previews/pet-09.jpg",
    title: "디저트·커피 지브리풍 수채화",
    desc: "창가 햇살과 김이 피어오르는 달콤한 한 상, 애니 배경 수채화",
    tags: ["디저트", "커피", "지브리", "수채화", "카페", "감성"],
    fields: [
      { key: "caption", label: "하단 문구", def: "오후의 달콤한 휴식" },
      { key: "place", label: "배경", def: "a sunlit cafe window table", options: [
        { l: "창가 카페", v: "a sunlit cafe window table" },
        { l: "숲속 테이블", v: "a wooden table in a green forest clearing" },
        { l: "부엌", v: "a cozy old-fashioned kitchen" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"hand-painted anime watercolor still life, Studio-Ghibli-inspired cozy mood, soft washes, warm light","scene":"the uploaded dessert and coffee arranged on {place}, delicate steam curling upward, glistening cream and crumbs, dappled sunlight, plants and tiny details, gentle caption at the bottom","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{caption}"],"lighting":"warm painted sunbeams, soft glow","camera":"close-up still life, gentle angle","negative":"no different dish, no other food, no generic food, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "pet-10", theme: "petfood", dual: false, preview: "previews/pet-10.jpg",
    title: "요리 사진 블록버스터 영화 포스터",
    desc: "한 접시가 영화 주인공, 불꽃과 연기 속 「불맛의 제왕」",
    tags: ["요리", "영화포스터", "블록버스터", "불맛", "패러디", "음식"],
    fields: [
      { key: "title", label: "영화 제목", def: "불맛의 제왕" },
      { key: "tagline", label: "한 줄 카피", def: "한 점의 반란" },
      { key: "date", label: "개봉 표기", def: "2026 대개봉" }
    ],
    tpl: `{"task":"photo_transform","style":"cinematic blockbuster movie poster, epic food photography, sparks and smoke, teal-and-orange rim light, dark dramatic background","scene":"the uploaded dish towering like a hero on a cast-iron pedestal, sizzling with sparks, steam and fire, sauce dripping in slow motion, bold Korean title at the bottom, tagline above, release date line, billing block","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{title}","{tagline}","{date}"],"lighting":"dramatic backlight, glowing embers","camera":"low angle hero shot of the dish","negative":"no different dish, no other food, no generic food, no extra text, no watermark","aspect":"4:5"}`
  },

  /* ═══════ 13. 자동차·사물·풍경 (비인물) ═══════ */
  {
    id: "scene-01", theme: "scene", dual: false, preview: "previews/scene-01.jpg",
    title: "내 차 빈티지 자동차 잡지",
    desc: "해안도로 위 내 차, 필름 그레인 빈티지 카 매거진 표지",
    tags: ["자동차", "잡지", "표지", "빈티지", "카매거진", "드라이브"],
    fields: [
      { key: "masthead", label: "잡지 제호", def: "CLASSIC MOTOR" },
      { key: "headline", label: "표지 기사", def: "이 차, 아직도 달린다" },
      { key: "issue", label: "호수", def: "2026 12" }
    ],
    tpl: `{"task":"photo_transform","style":"vintage car magazine cover photograph, 35mm film grain, golden hour coastal road, glossy print","scene":"the uploaded car parked on a scenic coastal road at sunset, warm chrome reflections, leather and wood interior detail visible, big serif masthead at the top, bold Korean cover headline and issue line","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{masthead}","{headline}","{issue}"],"lighting":"warm golden hour light, film grain","camera":"3/4 front angle, low stance","negative":"no different car, no other vehicle, no generic car, no brand logo, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-02", theme: "scene", dual: false, preview: "previews/scene-02.jpg",
    title: "내 차 다이캐스트 장난감 박스",
    desc: "투명 창 너머 미니 내 차, 1/64 컬렉터 에디션 박스",
    tags: ["자동차", "다이캐스트", "장난감", "미니카", "박스", "컬렉터"],
    fields: [
      { key: "model", label: "모델 이름", def: "민수 모터스 1호" },
      { key: "edition", label: "에디션 표기", def: "1/64 한정판" },
      { key: "line", label: "하단 표기", def: "COLLECTOR SERIES" }
    ],
    tpl: `{"task":"photo_transform","style":"diecast toy car box product photo, retro window box packaging, studio macro, illustrated box art","scene":"a collectible toy box with a clear window showing a miniature diecast model of the uploaded car, vintage-style box illustration of a winding road behind, model name, scale edition and collector line printed on the box, car sitting on a wooden desk","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{model}","{edition}","{line}"],"lighting":"clean studio product lighting","camera":"three-quarter product shot","negative":"no different car, no other vehicle, no generic car, no brand logo, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-03", theme: "scene", dual: false, preview: "previews/scene-03.jpg",
    title: "내 차 사막·알프스 CF 광고 컷",
    desc: "흙먼지 날리는 사막 도로를 달리는 내 차, 대형 CF 키비주얼",
    tags: ["자동차", "광고", "CF", "사막", "알프스", "드라이브"],
    fields: [
      { key: "place", label: "배경", def: "a vast desert highway at sunset", options: [
        { l: "사막 도로", v: "a vast desert highway at sunset" },
        { l: "알프스 패스", v: "a winding alpine mountain pass" },
        { l: "설원", v: "a snowy open plain" }
      ] },
      { key: "headline", label: "광고 카피", def: "어디든, 함께" },
      { key: "brand", label: "브랜드 문구", def: "SEONGBONG MOTORS" }
    ],
    tpl: `{"task":"photo_transform","style":"cinematic car commercial key visual, dynamic motion, dust or snow spray, dramatic sky, wide lens","scene":"the uploaded car driving on {place}, low and fast angle, headlights glowing, tire spray kicking up, landscape stretching behind, bold Korean advertising slogan at the bottom, brand line at the top","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{headline}","{brand}"],"lighting":"dramatic sunset rim light, lens flare","camera":"wide low angle tracking shot","negative":"no different car, no other vehicle, no generic car, no brand logo, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-04", theme: "scene", dual: false, preview: "previews/scene-04.jpg",
    title: "우리집·가게 풍경 지브리풍 엽서",
    desc: "내가 사는 집, 우리 가게를 손그림 애니 배경 엽서로",
    tags: ["풍경", "지브리", "우리집", "가게", "그림엽서", "애니"],
    fields: [
      { key: "caption", label: "엽서 문구", def: "우리 집, 행복동" },
      { key: "season", label: "계절", def: "early summer with lush green plants", options: [
        { l: "초여름", v: "early summer with lush green plants" },
        { l: "가을", v: "golden autumn with red maple leaves" },
        { l: "겨울", v: "quiet winter with soft snow on the roof" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"hand-painted anime background art postcard, Studio-Ghibli-inspired, fine watercolor details, nostalgic warm mood","scene":"the uploaded house or shopfront painted in {season}, potted plants, power lines, laundry waving, bicycle at the door, warm afternoon light, tiny clouds, handwritten-style Korean caption at the bottom","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{caption}"],"lighting":"warm painted afternoon light","camera":"eye-level establishing wide view","negative":"no different building, no different shop, no generic house, no text, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-05", theme: "scene", dual: false, preview: "previews/scene-05.jpg",
    title: "여행 풍경 대형 유화 + 이젤",
    desc: "그날의 여행 풍경이 캔버스에 통째로, 햇살 드는 작업실 이젤 위",
    tags: ["풍경", "유화", "이젤", "여행", "화실", "임파스토"],
    fields: [
      { key: "plaque", label: "액자 명패", def: "그날의 풍경" },
      { key: "season", label: "풍경 계절", def: "glowing autumn foliage", options: [
        { l: "가을", v: "glowing autumn foliage" },
        { l: "여름", v: "bright lush summer greens" },
        { l: "겨울", v: "quiet snowy winter landscape" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"photorealistic sunlit art studio, giant impasto oil landscape painting on a wooden easel, thick palette-knife strokes","scene":"a huge canvas on an easel in a window-lit studio, showing the uploaded travel scenery with {season}, rich texture and visible brushwork, paint tubes and brushes on a wooden stool, warm dust in the sunbeams, small brass plaque on the frame","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{plaque}"],"lighting":"warm studio window sunbeams, canvas glare","camera":"35mm eye level, slight angle","negative":"no different landscape, no different place, no generic scenery, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-06", theme: "scene", dual: false, preview: "previews/scene-06.jpg",
    title: "여행지 스노우볼 미니어처",
    desc: "그 여행지 풍경이 유리 구슬 안에 작게, 흔들면 눈이 소복이",
    tags: ["풍경", "스노우볼", "여행지", "미니어처", "유리", "기념품"],
    fields: [
      { key: "place", label: "구슬 안 문구", def: "그 곳의 여름" },
      { key: "weather", label: "구슬 속 날씨", def: "gentle falling snow", options: [
        { l: "눈 내리는 겨울", v: "gentle falling snow" },
        { l: "맑은 여름", v: "bright clear sunshine" },
        { l: "벚꽃 바람", v: "drifting cherry blossom petals" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"macro product photograph of a crystal-clear glass snow globe on a wooden desk, glass refraction, warm window light","scene":"inside the snow globe a detailed miniature diorama of the uploaded travel scenery, {weather}, tiny landmarks and trees, glitter swirl in the glass, small wooden base plaque with Korean text","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{place}"],"lighting":"warm sunlit window, glass sparkles","camera":"macro close-up, shallow depth","negative":"no different landscape, no different place, no generic scenery, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-07", theme: "scene", dual: false, preview: "previews/scene-07.jpg",
    title: "제품 사진 럭셔리 스튜디오 화보",
    desc: "중고거래 올릴 물건이 명품 화보로 — 어두운 스튜디오 스포트라이트",
    tags: ["제품", "중고거래", "스튜디오", "화보", "물건", "판매"],
    fields: [
      { key: "product", label: "상품 이름", def: "민수표 캠핑 의자" },
      { key: "price", label: "가격 표기", def: "급처 30,000원" },
      { key: "condition", label: "상태 표기", def: "S급 · 거의 새것" }
    ],
    tpl: `{"task":"photo_transform","style":"luxury product studio photograph, dark reflective backdrop, dramatic single spotlight, premium editorial, subtle reflection","scene":"the uploaded object displayed on a matte black pedestal like a luxury item, crisp rim light on the edges, dust-free surface, a small elegant price tag and condition label beside it, gallery-grade composition","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{product}","{price}","{condition}"],"lighting":"dramatic single spotlight, deep shadows","camera":"50mm product hero shot, eye level","negative":"no different object, no different product, no generic item, no extra text, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-08", theme: "scene", dual: true, preview: "previews/scene-08.jpg",
    title: "상품·소품 팝아트 포스터",
    desc: "그 물건이 앤디워홀 4분할 팝아트로, 형광 네온 컬러폭발",
    tags: ["팝아트", "포스터", "제품", "소품", "4분할", "앤디워홀"],
    fields: [
      { key: "title", label: "포스터 제목", def: "민수 팝" },
      { key: "palette", label: "컬러 팔레트", def: "hot pink, acid yellow, cyan and lime green", options: [
        { l: "네온 핑크·노랑·시안·라임", v: "hot pink, acid yellow, cyan and lime green" },
        { l: "파스텔 4색", v: "soft pastel pink, mint, butter yellow and lavender" },
        { l: "원색 4컬러", v: "primary red, blue, yellow and green" }
      ] },
      { key: "tagline", label: "하단 문구", def: "이건 사야 해" }
    ],
    tpl: `{"task":"photo_transform","style":"Andy Warhol pop art screen print poster, 2x2 grid, flattened colors, bold black outlines, halftone dots","scene":"a 4-panel pop art poster repeating the uploaded object in four different colorways from {palette}, thick outlines, playful sticker-like accents, bold Korean title at the top, tagline at the bottom","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","both_figures_same_person":"all four panels MUST show the exact same uploaded object","text_in_image":["{title}","{tagline}"],"lighting":"flat graphic studio color","camera":"square poster layout","negative":"no different object, no different product, no generic item, no photo realism, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-09", theme: "scene", dual: false, preview: "previews/scene-09.jpg",
    title: "동네 골목 흑백 신문 1면",
    desc: "우리 동네 랜드마크·골목이 신문 톱기사로, 빛바랜 흑백 지면",
    tags: ["골목", "랜드마크", "신문", "흑백", "1면", "동네"],
    fields: [
      { key: "masthead", label: "신문 제호", def: "동네 타임즈" },
      { key: "headline", label: "톱기사 제목", def: "이 골목이 다시 핫플이 되다" },
      { key: "date", label: "발행일", def: "2026. 12. 25" }
    ],
    tpl: `{"task":"photo_transform","style":"retro black-and-white newspaper front page on aged paper, halftone photo, ink grain","scene":"a big front-page photo of the uploaded alley or landmark, dramatic shadows and perspective, bold masthead at the top, Korean headline, columns of tiny unreadable body text and a date line","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{masthead}","{headline}","{date}"],"lighting":"scanned newsprint, high-contrast photo","camera":"flat newspaper scan","negative":"no different place, no different street, no generic building, no readable gibberish body text, no watermark","aspect":"4:5"}`
  },
  {
    id: "scene-10", theme: "scene", dual: false, preview: "previews/scene-10.jpg",
    title: "일출·야경 영화 스틸컷",
    desc: "그 풍경이 영화 한 장면으로 — 사이버펑크 네온부터 필름 감성까지",
    tags: ["풍경", "일출", "야경", "사이버펑크", "영화", "스틸컷"],
    fields: [
      { key: "caption", label: "영화 제목", def: "도시가 잠들지 않는 밤" },
      { key: "time", label: "시간대", def: "a neon-lit night", options: [
        { l: "야경", v: "a neon-lit night" },
        { l: "일출", v: "a dramatic sunrise" },
        { l: "비 오는 밤", v: "a rainy night with wet reflections" }
      ] },
      { key: "style", label: "영화 톤", def: "cyberpunk neon, teal and magenta", options: [
        { l: "사이버펑크", v: "cyberpunk neon, teal and magenta" },
        { l: "필름 감성", v: "warm analog film look, soft grain" },
        { l: "웅장한 대작", v: "epic blockbuster grade, golden and blue" }
      ] }
    ],
    tpl: `{"task":"photo_transform","style":"cinematic movie still, anamorphic lens flare, {style}, volumetric fog, letterbox subtitle","scene":"the uploaded landscape or cityscape in {time}, wide establishing shot, glowing lights and deep atmosphere, tiny details sharp, title and a Korean subtitle line at the bottom","subject_identity":"EXACT same subject (pet/food/car/object/scene) from uploaded reference photo, preserve shape, color, markings, labels, NO different subject","text_in_image":["{caption}"],"lighting":"dramatic cinematic light, lens flare","camera":"anamorphic 24mm wide","negative":"no different place, no different skyline, no generic landscape, no extra text, no watermark","aspect":"4:5"}`
  }
];
