/**
 * js/opic-killer-data.js
 * 킬러 학습 데이터: 만능 문법 12, 만능 문장, 기출 유형 질문(듣기 판별 훈련),
 * 맞춤 전략 추천 규칙, 우선 암기 질문 티어, 시험 당일 체크리스트.
 */
window.OPIC_KILLER = {
  // ======================================================================
  // 1. 만능 문법 12 — OPIc 답변의 90%는 이 12개 틀로 만들어진다
  // ======================================================================
  grammar: [
    {
      id: "g-present",
      rank: 1,
      title: "현재 습관: I usually + 동사",
      tag: "묘사 · 루틴",
      useFor: ["description", "routine"],
      formula: "I (usually / often / always) + 동사원형  ·  He/She + 동사-s",
      why: "Q2·Q5·Q8 등 '보통 ~해요?' 질문의 기본 틀. 빈도부사 하나만 넣어도 문장이 자연스러워집니다.",
      examples: [
        { en: "I usually go to the park on weekends.", ko: "저는 보통 주말에 공원에 가요." },
        { en: "I often listen to music when I commute.", ko: "저는 출퇴근할 때 자주 음악을 들어요." },
        { en: "My mom always cooks dinner for us.", ko: "엄마는 항상 저녁을 해주세요. (3인칭 → cooks)" }
      ],
      mistake: { wrong: "My friend like movies.", right: "My friend likes movies.", note: "주어가 he/she/my friend(3인칭 단수)면 동사에 -s를 붙입니다." },
      quiz: [
        { q: "I ____ go jogging in the morning. (보통)", choices: ["usually", "used", "was"], answer: 0, explain: "습관은 usually + 동사원형." },
        { q: "My sister ____ coffee every day.", choices: ["drink", "drinks", "drinking"], answer: 1, explain: "3인칭 단수 주어 → drinks." }
      ]
    },
    {
      id: "g-past",
      rank: 2,
      title: "과거 경험: 과거형 동사 TOP 20",
      tag: "과거경험 · Q4·Q7·Q10·Q13",
      useFor: ["past", "roleplay_past"],
      formula: "I + 과거동사(went / saw / ate / had / felt ...)",
      why: "채점자가 가장 먼저 보는 것이 '시제 전환'. 과거 질문에서 현재형으로 말하면 등급이 바로 떨어집니다. 아래 20개만 외우면 대부분 해결됩니다.",
      examples: [
        { en: "Last weekend, I went to Busan with my friends.", ko: "지난 주말에 친구들과 부산에 갔어요." },
        { en: "We ate seafood and took a lot of pictures.", ko: "해산물을 먹고 사진을 많이 찍었어요." },
        { en: "I felt really happy because it was my first trip in a long time.", ko: "오랜만의 여행이라 정말 행복했어요." }
      ],
      table: [
        ["go → went", "가다"], ["see → saw", "보다"], ["eat → ate", "먹다"], ["have → had", "가지다/먹다"],
        ["get → got", "얻다/되다"], ["take → took", "타다/찍다"], ["make → made", "만들다"], ["feel → felt", "느끼다"],
        ["meet → met", "만나다"], ["buy → bought", "사다"], ["come → came", "오다"], ["find → found", "찾다"],
        ["think → thought", "생각하다"], ["tell → told", "말하다"], ["leave → left", "떠나다/두고 오다"], ["spend → spent", "보내다/쓰다"],
        ["pay → paid", "지불하다"], ["say → said", "말하다"], ["lose → lost", "잃어버리다"], ["break → broke", "고장 나다/깨다"]
      ],
      mistake: { wrong: "Yesterday, I go to the cafe.", right: "Yesterday, I went to the cafe.", note: "yesterday / last ~ / ago / 'the last time' 가 들리면 무조건 과거형!" },
      quiz: [
        { q: "Last year, I ____ to Jeju Island.", choices: ["go", "went", "going"], answer: 1, explain: "Last year → 과거 went." },
        { q: "My phone ____ last week, so I bought a new one.", choices: ["breaks", "broke", "break"], answer: 1, explain: "last week → broke." },
        { q: "We ____ a great time at the concert.", choices: ["had", "have", "has"], answer: 0, explain: "과거 경험 → had a great time." }
      ]
    },
    {
      id: "g-usedto",
      rank: 3,
      title: "비교·변화: used to ~, but nowadays ~",
      tag: "비교 · Q14 필살기",
      useFor: ["comparison"],
      formula: "I used to + 동사원형, but nowadays I + 현재동사",
      why: "'과거와 현재가 어떻게 달라졌나요?' 질문(Q14 단골)은 이 한 문장 틀로 끝납니다. IM3 이상 필수 구문.",
      examples: [
        { en: "I used to watch TV a lot, but nowadays I watch YouTube on my phone.", ko: "예전엔 TV를 많이 봤는데 요즘은 휴대폰으로 유튜브를 봐요." },
        { en: "People used to pay with cash, but these days they use mobile apps.", ko: "사람들은 예전엔 현금을 냈지만 요즘은 모바일 앱을 써요." },
        { en: "In the past, it was hard to find information, but now it's super easy.", ko: "예전엔 정보 찾기가 어려웠지만 지금은 정말 쉬워요." }
      ],
      mistake: { wrong: "I used to went there.", right: "I used to go there.", note: "used to 뒤에는 항상 동사원형!" },
      quiz: [
        { q: "I used to ____ the bus, but now I drive.", choices: ["take", "took", "taking"], answer: 0, explain: "used to + 동사원형." },
        { q: "____, people use AI for everything.", choices: ["Used to", "Nowadays", "Yesterday"], answer: 1, explain: "현재 모습은 Nowadays / These days." }
      ]
    },
    {
      id: "g-thereis",
      rank: 4,
      title: "묘사: There is / There are",
      tag: "묘사 · 집·공원·동네",
      useFor: ["description"],
      formula: "There is + 단수 명사  ·  There are + 복수 명사 (+ 장소)",
      why: "집·공원·카페 묘사 질문에서 '~이 있어요'를 반복해서 쓸 수 있는 최강 틀.",
      examples: [
        { en: "There is a big park near my house.", ko: "우리 집 근처에 큰 공원이 있어요." },
        { en: "There are a lot of trees and benches.", ko: "나무와 벤치가 많이 있어요." },
        { en: "In my room, there is a desk, a bed, and a small sofa.", ko: "제 방에는 책상, 침대, 작은 소파가 있어요." }
      ],
      mistake: { wrong: "There is many people.", right: "There are many people.", note: "여러 개/여러 명이면 are." },
      quiz: [
        { q: "There ____ two bedrooms in my apartment.", choices: ["is", "are", "be"], answer: 1, explain: "two bedrooms(복수) → are." },
        { q: "There ____ a nice cafe on my street.", choices: ["is", "are", "have"], answer: 0, explain: "a cafe(단수) → is." }
      ]
    },
    {
      id: "g-because",
      rank: 5,
      title: "이유·결과: because ~ / so ~",
      tag: "모든 유형 · 문장 늘리기",
      useFor: ["description", "routine", "past", "comparison"],
      formula: "문장 + because + 이유  ·  문장, so + 결과",
      why: "짧은 문장을 두 배 길이로 만드는 가장 쉬운 방법. 발화량(답변 길이)이 등급을 좌우합니다.",
      examples: [
        { en: "I like this park because it's quiet and clean.", ko: "조용하고 깨끗해서 이 공원을 좋아해요." },
        { en: "It was raining, so we stayed home.", ko: "비가 와서 우리는 집에 있었어요." },
        { en: "I was really tired, so I went to bed early.", ko: "너무 피곤해서 일찍 잤어요." }
      ],
      mistake: { wrong: "Because it was cold.", right: "I stayed inside because it was cold.", note: "because 문장만 단독으로 쓰지 말고 앞 문장과 연결하세요." },
      quiz: [
        { q: "I love music ____ it helps me relax.", choices: ["so", "because", "but"], answer: 1, explain: "이유 → because." },
        { q: "The movie was boring, ____ I fell asleep.", choices: ["so", "because", "when"], answer: 0, explain: "결과 → so." }
      ]
    },
    {
      id: "g-when",
      rank: 6,
      title: "상황 연결: When / Whenever ~",
      tag: "루틴 · 과거 · 문장 늘리기",
      useFor: ["routine", "past"],
      formula: "When(Whenever) + 주어 + 동사, 주어 + 동사",
      why: "'~할 때(마다)'로 상황을 깔면 IM3 수준의 복문이 자동으로 만들어집니다.",
      examples: [
        { en: "Whenever I feel stressed, I go for a walk.", ko: "스트레스 받을 때마다 산책을 가요." },
        { en: "When I was a kid, I loved going to the beach.", ko: "어렸을 때 해변 가는 걸 정말 좋아했어요." },
        { en: "When I got home, I found out that the door was open.", ko: "집에 왔을 때 문이 열려 있는 걸 알았어요." }
      ],
      mistake: { wrong: "When I was young, I like it.", right: "When I was young, I liked it.", note: "When 절이 과거면 뒤 문장도 과거로 맞추세요." },
      quiz: [
        { q: "____ I have free time, I watch Netflix.", choices: ["Whenever", "Because", "So"], answer: 0, explain: "~할 때마다 → Whenever." },
        { q: "When I ____ a student, I lived in a dorm.", choices: ["am", "was", "were"], answer: 1, explain: "과거 상황 → I was." }
      ]
    },
    {
      id: "g-feeling",
      rank: 7,
      title: "감정 표현: It was ~ / I was ~ed",
      tag: "과거경험 마무리",
      useFor: ["past", "roleplay_past"],
      formula: "It was + 형용사(amazing / terrible)  ·  I was + 감정(-ed: excited, surprised)",
      why: "과거 경험 답변 마지막에 감정 한 문장을 붙이면 '이야기 완결성' 점수를 받습니다.",
      examples: [
        { en: "It was such an amazing experience.", ko: "정말 멋진 경험이었어요." },
        { en: "I was so surprised because I didn't expect it.", ko: "예상 못 해서 정말 놀랐어요." },
        { en: "It was a little stressful, but it was totally worth it.", ko: "조금 스트레스받았지만 완전히 그럴 가치가 있었어요." }
      ],
      mistake: { wrong: "I was very boring.", right: "I was very bored.", note: "내가 느낀 감정은 -ed(bored, excited), 무언가의 성질은 -ing(boring, exciting)." },
      quiz: [
        { q: "The concert was really ____.", choices: ["excited", "exciting"], answer: 1, explain: "콘서트(사물)의 성질 → exciting." },
        { q: "I was so ____ when I heard the news.", choices: ["surprised", "surprising"], answer: 0, explain: "내가 느낀 감정 → surprised." }
      ]
    },
    {
      id: "g-gerund",
      rank: 8,
      title: "취미 말하기: I like / enjoy + -ing",
      tag: "자기소개 · 취미 · 여가",
      useFor: ["intro", "description", "routine"],
      formula: "I like / love / enjoy + 동사-ing",
      why: "모든 취미·여가 질문의 첫 문장. enjoy 뒤에는 반드시 -ing.",
      examples: [
        { en: "I enjoy listening to music in my free time.", ko: "여가 시간에 음악 듣는 걸 즐겨요." },
        { en: "I love walking in the park after dinner.", ko: "저녁 먹고 공원 걷는 걸 정말 좋아해요." },
        { en: "Watching movies is my favorite way to relax.", ko: "영화 보는 게 제가 쉬는 가장 좋은 방법이에요." }
      ],
      mistake: { wrong: "I enjoy to watch movies.", right: "I enjoy watching movies.", note: "enjoy + -ing (to 불가)." },
      quiz: [
        { q: "I enjoy ____ new restaurants.", choices: ["try", "trying", "to try"], answer: 1, explain: "enjoy + -ing." },
        { q: "____ in the park is good for my health.", choices: ["Walk", "Walking", "Walked"], answer: 1, explain: "주어 자리 '걷는 것' → Walking." }
      ]
    },
    {
      id: "g-compare",
      rank: 9,
      title: "비교급: 형용사-er than / more ~ than",
      tag: "비교 · Q14·Q15",
      useFor: ["comparison"],
      formula: "A is 형용사-er than B  ·  A is more + 긴 형용사 + than B",
      why: "'예전과 지금', '두 장소 비교' 질문에서 쓰는 틀. 짧은 형용사는 -er, 긴 형용사는 more.",
      examples: [
        { en: "Smartphones are much faster than before.", ko: "스마트폰이 예전보다 훨씬 빨라요." },
        { en: "Online shopping is more convenient than going to stores.", ko: "온라인 쇼핑이 매장에 가는 것보다 편리해요." },
        { en: "Summers are getting hotter and hotter.", ko: "여름이 점점 더 더워지고 있어요." }
      ],
      mistake: { wrong: "It is more cheap than before.", right: "It is cheaper than before.", note: "짧은 형용사(cheap, big, hot)는 -er." },
      quiz: [
        { q: "Life is ____ than 10 years ago.", choices: ["more busy", "busier", "busy"], answer: 1, explain: "busy → busier." },
        { q: "Mobile banking is ____ than visiting a bank.", choices: ["convenienter", "more convenient"], answer: 1, explain: "긴 형용사 → more convenient." }
      ]
    },
    {
      id: "g-question",
      rank: 10,
      title: "질문 만들기: Do you ~? / Can I ~? / How much ~?",
      tag: "롤플레이 Q11 필살기",
      useFor: ["roleplay_ask"],
      formula: "Do you have ~? · Can I ~? · Is there ~? · How much / What time / How long ~?",
      why: "Q11은 '질문 3~4개 하기'. 의문문 어순만 맞으면 내용은 단순해도 됩니다. 아래 5개 틀을 돌려쓰세요.",
      examples: [
        { en: "Do you have any tickets for this Saturday?", ko: "이번 토요일 티켓 있나요?" },
        { en: "How much is it per person?", ko: "1인당 얼마예요?" },
        { en: "What time does it start?", ko: "몇 시에 시작하나요?" },
        { en: "Is there a parking lot nearby?", ko: "근처에 주차장이 있나요?" },
        { en: "Can I get a discount for students?", ko: "학생 할인 받을 수 있나요?" }
      ],
      mistake: { wrong: "How much it is?", right: "How much is it?", note: "의문사 + be동사 + 주어 순서." },
      quiz: [
        { q: "____ you have a room for two nights?", choices: ["Are", "Do", "Is"], answer: 1, explain: "have(일반동사) 질문 → Do you have." },
        { q: "What time ____ the store open?", choices: ["do", "does", "is"], answer: 1, explain: "the store(3인칭 단수) → does." }
      ]
    },
    {
      id: "g-alternative",
      rank: 11,
      title: "대안 제시: Could you ~? / How about ~? / If not, ~",
      tag: "롤플레이 Q12 필살기",
      useFor: ["roleplay_solve"],
      formula: "I'm sorry, but ~. → Could you ~? → If not, how about ~?",
      why: "Q12 채점 포인트는 '사과 + 문제 설명 + 대안 2개'. 이 3단 틀 그대로 말하면 됩니다.",
      examples: [
        { en: "I'm so sorry, but I can't make it on Friday.", ko: "정말 죄송한데 금요일에 못 갈 것 같아요." },
        { en: "Could you change my ticket to Saturday?", ko: "제 티켓을 토요일로 바꿔주실 수 있나요?" },
        { en: "If not, how about giving me a full refund?", ko: "안 된다면 전액 환불해 주시는 건 어때요?" }
      ],
      mistake: { wrong: "How about give me a refund?", right: "How about giving me a refund?", note: "How about 뒤에는 -ing 또는 명사." },
      quiz: [
        { q: "____ you exchange it for a new one?", choices: ["Could", "Did", "Are"], answer: 0, explain: "정중한 요청 → Could you." },
        { q: "If not, how about ____ it next week?", choices: ["deliver", "delivering", "delivered"], answer: 1, explain: "How about + -ing." }
      ]
    },
    {
      id: "g-perfect",
      rank: 12,
      title: "IH 가산점: I have been ~ / I've p.p.",
      tag: "IM3 → IH 업그레이드",
      useFor: ["description", "past", "comparison"],
      formula: "I have been to ~ (가 본 적 있다) · I've been ~ing for ~ (~째 하고 있다)",
      why: "목표가 IM3·IH라면 한 답변에 한 번만 넣어도 '다양한 시제 구사'로 평가됩니다. IM2 목표면 건너뛰어도 OK.",
      examples: [
        { en: "I've been to Jeju Island three times.", ko: "제주도에 세 번 가봤어요." },
        { en: "I've been living here for about five years.", ko: "여기 산 지 5년 정도 됐어요." },
        { en: "I've never seen such a beautiful beach.", ko: "그렇게 아름다운 해변은 처음 봤어요." }
      ],
      mistake: { wrong: "I have went there.", right: "I have been there. / I have gone there.", note: "have 뒤에는 과거분사(p.p.)." },
      quiz: [
        { q: "I've ____ to Japan twice.", choices: ["went", "been", "go"], answer: 1, explain: "가 본 경험 → have been to." },
        { q: "I've been ____ English for two weeks.", choices: ["study", "studying", "studied"], answer: 1, explain: "have been + -ing (계속)." }
      ]
    }
  ],

  // ======================================================================
  // 2. 만능 문장 — 어떤 질문이든 앞·중간·뒤에 붙이는 문장 (한글 발음 포함)
  // ======================================================================
  phrases: [
    {
      id: "p-open", title: "🚀 시작 멘트 (첫 문장)", tip: "질문을 듣자마자 바로 이 문장으로 시작하면 3초 정적을 없앨 수 있어요.",
      items: [
        { en: "Oh, that's a good question.", ko: "오, 좋은 질문이네요.", pron: "오, 댓츠 어 굿 퀘스쳔" },
        { en: "Well, let me tell you about my favorite park.", ko: "음, 제가 좋아하는 공원에 대해 말해볼게요.", pron: "웰, 렛 미 텔 유 어바웃 마이 페이버릿 파크" },
        { en: "Okay, I'm going to talk about my home.", ko: "좋아요, 저희 집에 대해 이야기할게요.", pron: "오케이, 아임 고잉 투 톡 어바웃 마이 홈" },
        { en: "Actually, I have a lot to say about this.", ko: "사실 이것에 대해 할 말이 많아요.", pron: "액츄얼리, 아이 해브 어 랏 투 세이 어바웃 디스" }
      ]
    },
    {
      id: "p-filler", title: "⏳ 시간 벌기 (필러)", tip: "말이 막힐 때 침묵 대신 이걸 말하세요. 자연스러운 필러는 오히려 유창성 점수에 도움이 됩니다.",
      items: [
        { en: "Hmm, let me think.", ko: "음, 생각 좀 해볼게요.", pron: "흠, 렛 미 띵크" },
        { en: "How can I put it?", ko: "어떻게 말해야 할까요?", pron: "하우 캔 아이 풋 잇" },
        { en: "You know, ...", ko: "그러니까, 있잖아요…", pron: "유 노우" },
        { en: "I mean, ...", ko: "제 말은…", pron: "아이 민" },
        { en: "What else... oh, yeah!", ko: "또 뭐가 있지… 아, 맞다!", pron: "왓 엘스… 오, 예!" }
      ]
    },
    {
      id: "p-connect", title: "🔗 문장 늘리기 (연결어)", tip: "문장 사이사이에 넣으면 답변 길이와 논리성이 동시에 올라갑니다.",
      items: [
        { en: "The reason is that it's really convenient.", ko: "그 이유는 정말 편리하기 때문이에요.", pron: "더 리즌 이즈 댓 잇츠 리얼리 컨비니언트" },
        { en: "On top of that, it's not expensive.", ko: "게다가 비싸지도 않아요.", pron: "온 탑 오브 댓, 잇츠 낫 익스펜시브" },
        { en: "That's why I love it so much.", ko: "그래서 제가 그걸 정말 좋아해요.", pron: "댓츠 와이 아이 러브 잇 쏘 머치" },
        { en: "For example, last weekend I went there with my friend.", ko: "예를 들어 지난 주말에 친구랑 거기 갔어요.", pron: "포 이그잼플, 라스트 위켄드 아이 웬트 데어 위드 마이 프렌드" },
        { en: "After that, we grabbed something to eat.", ko: "그 후에 우리는 간단히 뭘 먹었어요.", pron: "애프터 댓, 위 그랩드 썸띵 투 잇" }
      ]
    },
    {
      id: "p-feeling", title: "💖 감정·평가 (과거경험 마무리)", tip: "과거 경험 답변 끝에 한 문장 붙이면 이야기가 완성됩니다.",
      items: [
        { en: "It was such a great experience.", ko: "정말 좋은 경험이었어요.", pron: "잇 워즈 써치 어 그레잇 익스피리언스" },
        { en: "I'll never forget that day.", ko: "그날을 절대 잊지 못할 거예요.", pron: "아일 네버 포겟 댓 데이" },
        { en: "It was a little stressful, but it was totally worth it.", ko: "조금 스트레스였지만 완전 그럴 가치가 있었어요.", pron: "잇 워즈 어 리틀 스트레스풀, 벗 잇 워즈 토털리 워쓰 잇" },
        { en: "I was so relieved.", ko: "정말 안심했어요.", pron: "아이 워즈 쏘 릴리브드" }
      ]
    },
    {
      id: "p-close", title: "🏁 마무리 멘트 (끝 문장)", tip: "끝맺음이 없으면 답이 '잘린' 느낌을 줍니다. 마지막엔 꼭 이 중 하나!",
      items: [
        { en: "So, that's all about my favorite place.", ko: "자, 제가 좋아하는 장소에 대한 얘기는 여기까지예요.", pron: "쏘, 댓츠 올 어바웃 마이 페이버릿 플레이스" },
        { en: "Anyway, that's my story.", ko: "어쨌든 그게 제 이야기예요.", pron: "애니웨이, 댓츠 마이 스토리" },
        { en: "That's pretty much it. Thank you, Eva.", ko: "대충 이 정도예요. 고마워요, Eva.", pron: "댓츠 프리티 머치 잇. 땡큐, 에바" }
      ]
    },
    {
      id: "p-panic", title: "🆘 못 알아들었을 때 (피벗)", tip: "Replay 1회 사용 후에도 모르면, 알아들은 단어 하나로 내가 외운 이야기로 넘어갑니다.",
      items: [
        { en: "I'm not exactly sure what you mean, but let me talk about something related.", ko: "정확히 무슨 뜻인지 모르겠지만 관련된 이야기를 해볼게요.", pron: "아임 낫 이그잭틀리 슈어 왓 유 민, 벗 렛 미 톡 어바웃 썸띵 릴레이티드" },
        { en: "I've never really thought about it, but I think...", ko: "깊게 생각해 본 적은 없지만 제 생각엔…", pron: "아이브 네버 리얼리 쏘트 어바웃 잇, 벗 아이 띵크" },
        { en: "To be honest, I don't know much about it, but...", ko: "솔직히 그것에 대해 잘 모르지만…", pron: "투 비 아니스트, 아이 돈트 노우 머치 어바웃 잇, 벗" }
      ]
    },
    {
      id: "p-rp11", title: "📞 롤플레이 Q11 (질문하기)", tip: "인사 → 전화 목적 → 질문 3~4개 → 감사. 이 순서 고정!",
      items: [
        { en: "Hi, I'm calling because I'd like to ask a few questions.", ko: "안녕하세요, 몇 가지 여쭤보고 싶어서 전화드렸어요.", pron: "하이, 아임 콜링 비코즈 아이드 라익 투 애스크 어 퓨 퀘스쳔스" },
        { en: "First of all, ...? Second, ...? Lastly, ...?", ko: "먼저 ~? 두 번째로 ~? 마지막으로 ~?", pron: "퍼스트 오브 올… 세컨드… 래스틀리…" },
        { en: "Thank you so much for your help. Have a nice day!", ko: "도와주셔서 정말 감사해요. 좋은 하루 보내세요!", pron: "땡큐 쏘 머치 포 유어 헬프. 해브 어 나이스 데이" }
      ]
    },
    {
      id: "p-rp12", title: "🛠️ 롤플레이 Q12 (문제 해결 + 대안 2개)", tip: "사과 → 문제 설명 → 대안 ① → 대안 ② → 마무리.",
      items: [
        { en: "Hi, I'm so sorry, but there's a problem.", ko: "안녕하세요, 정말 죄송한데 문제가 생겼어요.", pron: "하이, 아임 쏘 쏘리, 벗 데어즈 어 프라블럼" },
        { en: "I have two options for you.", ko: "두 가지 방법을 제안할게요.", pron: "아이 해브 투 옵션스 포 유" },
        { en: "First, could you ...? If that's not possible, how about ...?", ko: "첫째, ~해 주실 수 있나요? 그게 안 되면 ~는 어떨까요?", pron: "퍼스트, 쿠쥬…? 이프 댓츠 낫 파서블, 하우 어바웃…?" },
        { en: "Please let me know which one works for you.", ko: "어느 쪽이 괜찮으신지 알려주세요.", pron: "플리즈 렛 미 노우 위치 원 웍스 포 유" }
      ]
    },
    {
      id: "p-adv", title: "🧠 Q14·15 고급 (비교·의견)", tip: "의견 + 이유 2개 + 예시 1개면 충분합니다.",
      items: [
        { en: "Compared to the past, things have changed a lot.", ko: "예전과 비교하면 많은 것이 변했어요.", pron: "컴페어드 투 더 패스트, 띵스 해브 체인지드 어 랏" },
        { en: "In my opinion, there are pros and cons.", ko: "제 생각엔 장단점이 있어요.", pron: "인 마이 오피니언, 데어 아 프로즈 앤 콘즈" },
        { en: "I think the biggest reason is technology.", ko: "가장 큰 이유는 기술이라고 생각해요.", pron: "아이 띵크 더 비기스트 리즌 이즈 테크놀로지" },
        { en: "People are worried about this issue these days.", ko: "요즘 사람들은 이 문제를 걱정해요.", pron: "피플 아 워리드 어바웃 디스 이슈 디즈 데이즈" }
      ]
    }
  ],

  // ======================================================================
  // 3. 기출 유형 질문 (Eva 화법) — 질문 유형 판별 듣기 훈련용
  //    type: description | routine | past | comparison | roleplay_ask | roleplay_solve | opinion
  //    recycle: 이 질문에 재활용할 질문은행 문항 ID
  // ======================================================================
  examQuestions: [
    { topic: "집", type: "description", en: "You indicated that you live in a house or an apartment. Describe your home to me. What does it look like? How many rooms are there?", ko: "집을 묘사해 주세요. 어떻게 생겼고 방은 몇 개인가요?", keywords: ["home", "look like", "rooms"], recycle: "q-survey-home-1" },
    { topic: "집", type: "comparison", en: "How has your home changed since you moved in? Tell me about the changes in as much detail as possible.", ko: "이사 온 뒤로 집이 어떻게 바뀌었나요? 자세히 말해 주세요.", keywords: ["changed", "moved in"], recycle: "q-survey-home-3" },
    { topic: "집", type: "routine", en: "Who do you usually do household chores with? Tell me about the chores each person does.", ko: "집안일은 보통 누구와 하나요? 각자 맡은 일을 말해 주세요.", keywords: ["usually", "household chores"], recycle: "q-unexp-chore-1" },
    { topic: "영화", type: "routine", en: "What do you usually do when you go to the movies? Do you do anything before or after the movie?", ko: "영화 보러 가면 보통 뭘 하나요? 영화 전후에 하는 일이 있나요?", keywords: ["usually", "movies", "before or after"], recycle: "q-survey-movie-2" },
    { topic: "영화", type: "past", en: "Tell me about a memorable movie you saw recently. What was it about, and why was it memorable?", ko: "최근 본 기억에 남는 영화를 말해 주세요. 무슨 내용이었고 왜 기억에 남나요?", keywords: ["memorable movie", "recently", "why"], recycle: "q-survey-movie-3" },
    { topic: "영화", type: "comparison", en: "How have movies changed over the years? Compare the movies from when you were young with the movies today.", ko: "영화는 어떻게 변해왔나요? 어릴 때 영화와 요즘 영화를 비교해 주세요.", keywords: ["changed", "when you were young", "today"], recycle: "q-adv-14-1" },
    { topic: "콘서트/공연", type: "description", en: "You said that you like to go to concerts. What kind of concerts do you like? Who do you usually go with?", ko: "어떤 콘서트를 좋아하고 보통 누구와 가나요?", keywords: ["concerts", "what kind", "go with"], recycle: "q-survey-concert-1" },
    { topic: "콘서트/공연", type: "past", en: "Tell me about the first concert you ever went to. When was it, who did you go with, and how did you feel?", ko: "처음 간 콘서트에 대해 말해 주세요. 언제, 누구와, 기분은?", keywords: ["first concert", "how did you feel"], recycle: "q-survey-concert-3" },
    { topic: "공원", type: "description", en: "Tell me about a park you often go to. Where is it, and what does it look like?", ko: "자주 가는 공원을 말해 주세요. 어디에 있고 어떻게 생겼나요?", keywords: ["park", "often go", "look like"], recycle: "q-survey-park-1" },
    { topic: "공원", type: "routine", en: "What do people usually do at the park? What do you do when you go there?", ko: "사람들은 공원에서 보통 무엇을 하나요? 당신은요?", keywords: ["people usually do", "park"], recycle: "q-survey-park-2" },
    { topic: "공원", type: "past", en: "Have you ever had a memorable or unexpected experience at a park? Tell me what happened.", ko: "공원에서 기억에 남거나 예상치 못한 경험이 있나요?", keywords: ["unexpected experience", "park", "what happened"], recycle: "q-survey-park-3" },
    { topic: "걷기/조깅", type: "routine", en: "You indicated that you go jogging or walking. When and where do you usually go walking? Who do you go with?", ko: "언제, 어디서, 누구와 걷기/조깅을 하나요?", keywords: ["walking", "when and where", "who"], recycle: "q-survey-park-2" },
    { topic: "해변", type: "description", en: "Tell me about a beach you like to go to. Where is it, and what does it look like?", ko: "좋아하는 해변을 묘사해 주세요.", keywords: ["beach", "where", "look like"], recycle: "q-survey-beach-1" },
    { topic: "해변", type: "past", en: "Tell me about the last time you went to the beach. Who did you go with, and what did you do there?", ko: "마지막으로 해변에 간 경험을 말해 주세요.", keywords: ["last time", "beach", "what did you do"], recycle: "q-survey-beach-3" },
    { topic: "음악", type: "description", en: "What kind of music do you like? Who are your favorite singers or musicians?", ko: "어떤 음악을 좋아하나요? 좋아하는 가수는?", keywords: ["kind of music", "favorite singers"], recycle: "q-survey-music-1" },
    { topic: "음악", type: "routine", en: "When and where do you usually listen to music? What devices do you use?", ko: "언제 어디서 음악을 듣나요? 어떤 기기를 쓰나요?", keywords: ["when and where", "listen to music", "devices"], recycle: "q-survey-music-2" },
    { topic: "음악", type: "comparison", en: "How has your taste in music changed since you were young? What kind of music did you listen to in the past?", ko: "어릴 때와 비교해 음악 취향이 어떻게 변했나요?", keywords: ["taste in music", "changed", "in the past"], recycle: "q-survey-music-3" },
    { topic: "국내/해외여행", type: "description", en: "You said that you like to travel. Tell me about one of the places you like to visit. Why do you like it?", ko: "여행 가기 좋아하는 곳 하나와 이유를 말해 주세요.", keywords: ["travel", "places", "why"], recycle: "q-survey-trip-1" },
    { topic: "국내/해외여행", type: "routine", en: "What do you usually do to prepare for a trip? What do you pack?", ko: "여행 준비는 보통 어떻게 하나요? 무엇을 챙기나요?", keywords: ["prepare", "trip", "pack"], recycle: "q-survey-trip-2" },
    { topic: "국내/해외여행", type: "past", en: "Tell me about a memorable trip you took. Where did you go, and what made it so special?", ko: "기억에 남는 여행에 대해 말해 주세요. 어디였고 무엇이 특별했나요?", keywords: ["memorable trip", "special"], recycle: "q-survey-trip-3" },
    { topic: "국내/해외여행", type: "past", en: "Have you ever had a problem while traveling? What happened, and how did you deal with it?", ko: "여행 중 문제를 겪은 적 있나요? 어떻게 해결했나요?", keywords: ["problem", "traveling", "deal with"], recycle: "q-survey-trip-3" },
    { topic: "집에서 보내는 휴가", type: "routine", en: "What do you usually do when you spend your vacation at home? Who do you spend time with?", ko: "집에서 휴가를 보낼 때 보통 뭘 하나요? 누구와 보내나요?", keywords: ["vacation at home", "usually"], recycle: "q-survey-staycation-1" },
    { topic: "집에서 보내는 휴가", type: "past", en: "Tell me about your last vacation at home. What did you do from the beginning to the end?", ko: "지난 집콕 휴가를 처음부터 끝까지 말해 주세요.", keywords: ["last vacation", "at home", "beginning to the end"], recycle: "q-survey-staycation-3" },
    { topic: "돌발: 날씨", type: "description", en: "What is the weather like in your country? Tell me about the seasons.", ko: "당신 나라의 날씨는 어떤가요? 계절에 대해 말해 주세요.", keywords: ["weather", "seasons"], recycle: "q-unexp-weather-1" },
    { topic: "돌발: 날씨", type: "comparison", en: "How has the weather changed compared to when you were young?", ko: "어릴 때와 비교해 날씨가 어떻게 변했나요?", keywords: ["weather", "changed", "when you were young"], recycle: "q-unexp-weather-3" },
    { topic: "돌발: 교통", type: "description", en: "Tell me about the transportation in your country. What kinds of transportation do people use?", ko: "당신 나라의 교통수단에 대해 말해 주세요.", keywords: ["transportation", "what kinds"], recycle: "q-unexp-trans-1" },
    { topic: "돌발: 재활용", type: "routine", en: "Tell me about recycling in your country. What items do people recycle, and how do they do it?", ko: "당신 나라의 재활용은 어떻게 하나요?", keywords: ["recycling", "what items", "how"], recycle: "q-unexp-recycle-1" },
    { topic: "돌발: 가전제품", type: "past", en: "Have you ever had a problem with one of your home appliances? What was the problem, and how did you solve it?", ko: "가전제품에 문제가 생긴 적 있나요? 어떻게 해결했나요?", keywords: ["problem", "home appliances", "solve"], recycle: "q-survey-home-3" },
    { topic: "돌발: 은행", type: "description", en: "Tell me about the banks in your country. What are they like, and what services do they offer?", ko: "당신 나라의 은행은 어떤가요? 어떤 서비스가 있나요?", keywords: ["banks", "services"], recycle: "q-unexp-bank-1" },
    { topic: "돌발: 인터넷", type: "routine", en: "What do you usually do on the Internet? Which websites or apps do you use the most?", ko: "인터넷으로 보통 무엇을 하나요? 가장 많이 쓰는 앱은?", keywords: ["usually", "Internet", "apps"], recycle: "q-unexp-internet-1" },
    { topic: "돌발: 음식", type: "description", en: "What kinds of food do you like? Do you usually cook at home or eat out?", ko: "어떤 음식을 좋아하나요? 집에서 요리하나요, 외식하나요?", keywords: ["food", "cook at home", "eat out"], recycle: "q-unexp-food-1" },
    { topic: "돌발: 명절", type: "routine", en: "What do people in your country usually do during holidays? Tell me about a typical holiday.", ko: "당신 나라 사람들은 명절에 보통 무엇을 하나요?", keywords: ["holidays", "usually do"], recycle: "q-unexp-holiday-1" },
    { topic: "롤플레이", type: "roleplay_ask", en: "I'd like to give you a situation and ask you to act it out. You want to go to a concert with your friend. Call the ticket office and ask three or four questions to get the information you need.", ko: "[상황극] 친구와 콘서트에 가려 합니다. 매표소에 전화해 3~4가지 질문하세요.", keywords: ["act it out", "ticket office", "three or four questions"], recycle: "q-rp-4-11" },
    { topic: "롤플레이", type: "roleplay_ask", en: "Pretend that you are planning a trip. Call a travel agency and ask three or four questions about the tour package.", ko: "[상황극] 여행을 계획 중입니다. 여행사에 전화해 패키지에 대해 3~4가지 질문하세요.", keywords: ["planning a trip", "travel agency", "questions"], recycle: "q-rp-3-11" },
    { topic: "롤플레이", type: "roleplay_ask", en: "Your friend has just moved to a new apartment. Call your friend and ask three or four questions about the new place.", ko: "[상황극] 친구가 새 아파트로 이사했습니다. 전화해서 새 집에 대해 3~4가지 질문하세요.", keywords: ["friend", "new apartment", "questions"], recycle: "q-rp-1-11" },
    { topic: "롤플레이", type: "roleplay_solve", en: "I'm sorry, but there is a problem I need you to resolve. When you arrived at the concert hall, you realized that the tickets were for the wrong date. Call the ticket office, explain the situation, and suggest two or three alternatives.", ko: "[상황극] 공연장에 도착해 보니 날짜가 잘못된 티켓이었습니다. 매표소에 상황을 설명하고 대안 2~3개를 제시하세요.", keywords: ["problem", "wrong date", "alternatives"], recycle: "q-rp-4-12" },
    { topic: "롤플레이", type: "roleplay_solve", en: "Unfortunately, the item you ordered online arrived broken. Call the store, explain the problem, and offer two or three solutions.", ko: "[상황극] 온라인 주문한 물건이 파손되어 도착했습니다. 매장에 문제를 설명하고 해결책 2~3개를 제시하세요.", keywords: ["unfortunately", "arrived broken", "solutions"], recycle: "q-rp-1-12" },
    { topic: "롤플레이", type: "roleplay_solve", en: "You borrowed a book from your friend, but you lost it. Call your friend, explain what happened, and suggest some ways to solve the problem.", ko: "[상황극] 친구에게 빌린 책을 잃어버렸습니다. 친구에게 전화해 상황을 설명하고 해결 방법을 제안하세요.", keywords: ["borrowed", "lost it", "solve the problem"], recycle: "q-rp-2-12" },
    { topic: "롤플레이", type: "past", en: "That's the end of the situation. Have you ever had a similar experience where something went wrong with a plan? Tell me what happened and how you handled it.", ko: "[상황 종료] 계획이 틀어졌던 비슷한 경험이 있나요? 무슨 일이 있었고 어떻게 해결했나요?", keywords: ["end of the situation", "similar experience", "what happened"], recycle: "q-rp-4-13" },
    { topic: "고급", type: "comparison", en: "How have people's shopping habits changed over the past few years? What caused these changes?", ko: "지난 몇 년간 사람들의 쇼핑 습관은 어떻게 변했나요? 원인은?", keywords: ["shopping habits", "changed", "caused"], recycle: "q-adv-14-3" },
    { topic: "고급", type: "opinion", en: "What are some issues or concerns people have about technology these days? Why are people worried about them?", ko: "요즘 사람들이 기술에 대해 갖는 우려는 무엇인가요? 왜 걱정하나요?", keywords: ["issues", "concerns", "technology"], recycle: "q-adv-15-1" },
    { topic: "고급", type: "opinion", en: "What are some environmental problems that people in your country talk about? What do you think should be done?", ko: "당신 나라에서 이야기되는 환경 문제는? 어떻게 해야 한다고 생각하나요?", keywords: ["environmental problems", "should be done"], recycle: "q-adv-15-2" }
  ],

  typeLabels: {
    description: { label: "묘사", hint: "현재형 · There is/are · 특징 2개 + 느낌", grammar: ["g-thereis", "g-present", "g-because"] },
    routine: { label: "루틴/습관", hint: "현재형 · usually · 순서(first → then → after that)", grammar: ["g-present", "g-when", "g-gerund"] },
    past: { label: "과거경험", hint: "과거형 필수 · 언제 → 무슨 일 → 감정", grammar: ["g-past", "g-feeling", "g-when"] },
    comparison: { label: "비교/변화", hint: "used to ~, but nowadays ~ · 비교급", grammar: ["g-usedto", "g-compare"] },
    roleplay_ask: { label: "롤플레이 질문하기", hint: "의문문 3~4개 · Do you / How much / What time", grammar: ["g-question"] },
    roleplay_solve: { label: "롤플레이 문제해결", hint: "사과 → 문제 → 대안 2개", grammar: ["g-alternative"] },
    roleplay_past: { label: "관련 과거경험", hint: "과거형 · 롤플레이 상황과 비슷한 경험", grammar: ["g-past", "g-feeling"] },
    opinion: { label: "사회 이슈/의견", hint: "In my opinion · 이유 2개 · 예시", grammar: ["g-because", "g-compare"] },
    intro: { label: "자기소개", hint: "신분 · 거주 · 취미 4문장", grammar: ["g-gerund", "g-present"] }
  },

  // ======================================================================
  // 4. 맞춤 전략 추천 규칙
  // ======================================================================
  diagnostic: {
    levels: [
      { id: "0", label: "왕초보", desc: "영어 문장을 거의 못 만들어요 (단어 몇 개만 앎)" },
      { id: "1", label: "기초", desc: "I like ~ / I go to ~ 정도의 짧은 문장은 가능해요" },
      { id: "2", label: "초중급", desc: "천천히라면 3~4문장으로 내 얘기를 할 수 있어요" }
    ],
    goals: [
      { id: "IL", label: "IL~IM1", desc: "일단 등급만 있으면 돼요 (최소 합격)" },
      { id: "IM2", label: "IM2", desc: "회사·학교 기준 점수가 IM2예요 (가장 흔한 기준)" },
      { id: "IM3", label: "IM3 이상", desc: "IM3~IH가 필요해요" }
    ],
    weaks: [
      { id: "listening", label: "듣기", desc: "Eva 질문을 잘 못 알아들어요" },
      { id: "speaking", label: "말하기", desc: "외워도 입이 잘 안 떨어져요" },
      { id: "memory", label: "암기", desc: "외워도 금방 잊어버려요" },
      { id: "none", label: "잘 모르겠어요", desc: "골고루 연습할게요" }
    ]
  },

  // 우선 암기 질문 티어 (시간이 없을수록 앞 티어만)
  priorityTiers: [
    {
      id: "tier1",
      title: "1순위: 생존 세트 (이것만 외워도 모든 질문에 '착지' 가능)",
      ids: ["q-intro-1", "q-survey-home-1", "q-survey-home-3", "q-survey-park-2", "q-survey-music-1", "q-survey-trip-3", "q-rp-4-11", "q-rp-4-12"]
    },
    {
      id: "tier2",
      title: "2순위: 서베이 콤보 완성",
      ids: ["q-survey-home-2", "q-survey-movie-1", "q-survey-movie-3", "q-survey-park-1", "q-survey-park-3", "q-survey-music-2", "q-survey-staycation-1", "q-survey-concert-3", "q-rp-1-11", "q-rp-1-12", "q-rp-4-13"]
    },
    {
      id: "tier3",
      title: "3순위: 돌발 · 고급 (IM3 이상 목표)",
      ids: ["q-unexp-weather-1", "q-unexp-weather-3", "q-unexp-internet-1", "q-unexp-trans-1", "q-unexp-recycle-1", "q-adv-14-1", "q-adv-15-1", "q-adv-14-2", "q-adv-15-2"]
    }
  ],

  // 시험 당일 체크리스트
  examDay: [
    { when: "시험 전날", items: ["신분증(주민등록증·운전면허증·여권) 챙기기 — 없으면 응시 불가", "수험표/접수 확인 메일에서 고사장 위치·입실 시간 확인", "이 앱의 '1순위 생존 세트' 소리 내어 1회독", "자기소개(Q1)와 마무리 멘트 3개 최종 점검"] },
    { when: "입실 ~ 오리엔테이션", items: ["입실 마감 시간 엄수 (늦으면 입실 불가)", "Background Survey: 이 앱의 '국룰 서베이 12개' 그대로 체크", "Self-Assessment: 앱에서 추천받은 난이도 선택", "헤드셋 마이크 볼륨·녹음 테스트 꼼꼼히 (작게 녹음되면 감점 위험)"] },
    { when: "시험 중", items: ["질문은 화면에 텍스트가 나오지 않음 — 키워드 2~3개만 잡기", "다시 듣기(Replay)는 질문이 끝난 직후 짧은 시간 안에만 1회 가능 — 못 들었으면 바로 누르기", "각 답변은 약 1분 ~ 1분 30초 목표 (IM2는 1분 내외로도 충분)", "시작 멘트 → 본론 → 마무리 멘트 구조 지키기", "침묵하지 말고 필러(Hmm, let me think...)로 시간 벌기", "7번 문항 후 난이도 재조정: '비슷한 난이도' 선택", "틀린 문법보다 침묵이 더 치명적! 계속 말하기"] },
    { when: "주의 사항", items: ["외운 티가 너무 나는 '로봇 낭독'은 감점 요인 — 중간에 Hmm, you know 같은 자연스러운 멈춤 넣기", "모든 답변을 똑같은 문장으로 시작하지 말기 (시작 멘트 3~4개 돌려쓰기)", "한국어 사용 금지, 모르는 단어는 쉬운 단어로 풀어 말하기"] }
  ]
};
