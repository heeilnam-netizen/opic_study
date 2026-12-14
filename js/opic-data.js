window.OPIC_DATA = {
  profileOptions: {
    status: [
      {
        id: "worker",
        label: "직장인",
        tokens: {
          statusNoun: "an office worker",
          statusPlace: "my office",
          statusRoutine: "commute to work and handle daily tasks",
          statusRole: "working full-time at a company",
          statusNounKo: "직장인",
          statusPlaceKo: "회사",
          statusRoutineKo: "출근해서 매일 업무를 처리",
          statusRoleKo: "직장 생활"
        }
      },
      {
        id: "student",
        label: "대학생",
        tokens: {
          statusNoun: "a university student",
          statusPlace: "my campus",
          statusRoutine: "attend lectures and work on assignments",
          statusRole: "studying at university",
          statusNounKo: "대학생",
          statusPlaceKo: "학교",
          statusRoutineKo: "수업을 듣고 과제를",
          statusRoleKo: "학교 공부"
        }
      },
      {
        id: "jobseeker",
        label: "취준생",
        tokens: {
          statusNoun: "a job seeker",
          statusPlace: "my study desk",
          statusRoutine: "prepare my resume and study for interviews",
          statusRole: "preparing for my career",
          statusNounKo: "취업 준비생",
          statusPlaceKo: "책상 앞",
          statusRoutineKo: "이력서를 쓰고 면접을 준비",
          statusRoleKo: "취업 준비"
        }
      }
    ],
    living: [
      {
        id: "alone",
        label: "혼자 자취",
        tokens: {
          livingDesc: "living alone in a studio apartment",
          livingWho: "by myself",
          livingHome: "my studio apartment",
          livingDetail: "It's a bit small, but it's super cozy and private.",
          livingDescKo: "원룸에서 혼자 자취하고 있어요",
          livingWhoKo: "혼자서",
          livingHomeKo: "제 원룸",
          livingDetailKo: "조금 작지만 아주 아늑하고 편해요."
        }
      },
      {
        id: "family",
        label: "가족과 거주",
        tokens: {
          livingDesc: "living with my family in an apartment",
          livingWho: "with my family",
          livingHome: "my family's apartment",
          livingDetail: "It's spacious and lively because we often share meals together.",
          livingDescKo: "아파트에서 가족과 함께 살고 있어요",
          livingWhoKo: "가족과 함께",
          livingHomeKo: "저희 집",
          livingDetailKo: "집이 넓고 다 같이 식사도 자주 해서 활기차요."
        }
      },
      {
        id: "dorm",
        label: "기숙사",
        tokens: {
          livingDesc: "living in a university dormitory",
          livingWho: "with my roommate",
          livingHome: "my dorm room",
          livingDetail: "It's right on campus, so it's super convenient for daily life.",
          livingDescKo: "대학교 기숙사에 살고 있어요",
          livingWhoKo: "룸메이트와 함께",
          livingHomeKo: "제 기숙사 방",
          livingDetailKo: "캠퍼스 안에 있어서 일상생활하기에 정말 편해요."
        }
      }
    ],
    hobby: [
      {
        id: "music_cafe",
        label: "음악·카페",
        tokens: {
          hobbyPhrase: "listening to music at cozy cafes",
          hobbyNoun: "music and cafes",
          hobbyVerb: "listen to music and relax at a cafe",
          hobbyPlace: "a quiet neighborhood cafe",
          hobbyPast: "went to a new cafe and listened to my favorite playlist",
          hobbyPhraseKo: "아늑한 카페에서 음악 듣는 것",
          hobbyNounKo: "음악과 카페",
          hobbyVerbKo: "카페에서 음악을 들으며 쉬기",
          hobbyPlaceKo: "조용한 동네 카페",
          hobbyPastKo: "새로운 카페에 가서 좋아하는 플레이리스트를 들었어요"
        }
      },
      {
        id: "movie_netflix",
        label: "영화·넷플릭스",
        tokens: {
          hobbyPhrase: "watching movies on Netflix",
          hobbyNoun: "movies and Netflix",
          hobbyVerb: "watch a good movie on Netflix",
          hobbyPlace: "my cozy room with a big screen",
          hobbyPast: "watched an amazing thriller movie on Netflix",
          hobbyPhraseKo: "넷플릭스로 영화 보는 것",
          hobbyNounKo: "영화와 넷플릭스",
          hobbyVerbKo: "넷플릭스로 재밌는 영화 보기",
          hobbyPlaceKo: "큰 화면이 있는 제 아늑한 방",
          hobbyPastKo: "넷플릭스에서 정말 재밌는 스릴러 영화를 봤어요"
        }
      },
      {
        id: "park_walk",
        label: "공원·산책",
        tokens: {
          hobbyPhrase: "taking walks in the park",
          hobbyNoun: "walking in the park",
          hobbyVerb: "take a relaxing walk in the park",
          hobbyPlace: "a nearby park with lots of trees",
          hobbyPast: "took a long walk in the park around sunset",
          hobbyPhraseKo: "공원에서 산책하는 것",
          hobbyNounKo: "공원 산책",
          hobbyVerbKo: "공원에서 여유롭게 산책하기",
          hobbyPlaceKo: "나무가 많은 근처 공원",
          hobbyPastKo: "해 질 녘에 공원에서 오래 산책을 했어요"
        }
      },
      {
        id: "travel_food",
        label: "여행·맛집",
        tokens: {
          hobbyPhrase: "traveling and exploring good restaurants",
          hobbyNoun: "traveling and local food",
          hobbyVerb: "go on a short trip and try delicious food",
          hobbyPlace: "a popular local restaurant",
          hobbyPast: "visited a famous local restaurant and tried a new dish",
          hobbyPhraseKo: "여행 다니며 맛집 탐방하는 것",
          hobbyNounKo: "여행과 맛집",
          hobbyVerbKo: "짧은 여행을 가서 맛있는 음식 먹기",
          hobbyPlaceKo: "인기 있는 동네 맛집",
          hobbyPastKo: "유명한 맛집에 가서 새로운 음식을 먹어봤어요"
        }
      }
    ],
    target: [
      { id: "IM2", label: "IM2 (중급)", patternLevel: "im2", minSeconds: 40 },
      { id: "IM3", label: "IM3 (중상급 시작)", patternLevel: "im3_ih", minSeconds: 60 },
      { id: "IH", label: "IH (중상급 고득점)", patternLevel: "im3_ih", minSeconds: 75 }
    ]
  },

  crammer: {
    difficultyGuide: {
      recommendedLevel: "목표에 따라 3-3 또는 5-5",
      reason: "목표가 IM1~IM2이고 영어가 많이 약하다면 3-3(또는 3-4)이 질문이 짧고 쉬워 가장 안전합니다. IM3~IH가 필요하다면 5-5를 선택해 고난도 문항(비교·이슈)을 소화해야 합니다. 1~2단계는 문항이 너무 쉬워 높은 등급을 받기 어렵다는 것이 일반적인 평가입니다. ('🏠 오늘의 학습' 탭의 맞춤 전략 추천에서 내 상황에 맞는 난이도를 바로 확인하세요.)",
      steps: [
        { step: "1차 선택 (시험 시작 전)", choice: "IM2 이하 목표: 3단계 / IM3 이상 목표: 5단계", tip: "Self-Assessment 6개 보기 중 위에서부터 세어 선택합니다." },
        { step: "2차 재조정 (7번 문항 후)", choice: "'비슷한 난이도' 선택", tip: "어렵게 느껴져도 '쉬운 질문'을 고르면 이후 문항 구성이 달라질 수 있어, 대부분 '비슷한 난이도'를 권장합니다." }
      ]
    },
    examFlow: [
      { range: "Q1", title: "자기소개 (Self-Introduction)", role: "워밍업 (채점 비중 매우 낮음)", tip: "준비한 4~5문장을 막힘없이 말해 입을 풀고 자신감을 확보하세요." },
      { range: "Q2~Q4", title: "서베이 콤보 1 (3문항)", role: "묘사 → 루틴 → 과거 경험", tip: "내가 고른 서베이 주제가 나옵니다. Q4에서 과거 시제(went, saw, felt) 전환이 핵심!" },
      { range: "Q5~Q7", title: "서베이 콤보 2 또는 돌발 (3문항)", role: "묘사 → 루틴 → 과거/비교", tip: "익숙한 취미·장소 만능 스토리를 자연스럽게 연결하세요." },
      { range: "Q8~Q10", title: "서베이 콤보 3 또는 돌발 (3문항)", role: "묘사 → 루틴 → 과거/비교", tip: "돌발 Top 12가 나와도 당황하지 말고 키워드 2개만 잡아 만능 패턴에 태우세요." },
      { range: "Q11~Q13", title: "롤플레이 3종 세트 (IM3/IH 결정타)", role: "Q11 질문 3~4개 → Q12 문제+대안 2개 → Q13 과거경험", tip: "Q11은 의문문 어순, Q12는 사과+문제설명+대안 2가지 제시가 필수 채점 포인트입니다." },
      { range: "Q14~Q15", title: "고급 콤보 (Advanced 2문항)", role: "과거 vs 현재 비교 / 사회·기술 이슈", tip: "'Back in the day, I used to ~, but nowadays ~' 구문만 써도 IH 점수가 크게 오릅니다." }
    ],
    surveyCombo: {
      title: "시험장 서베이(Background Survey) 클릭 가이드",
      reason: "서베이는 앞부분(Part 1~3)은 질문마다 하나만 고르고, 마지막 Part 4(여가·취미·운동·휴가)만 체크박스로 여러 개를 고릅니다. Part 4는 합계 12개 이상을 체크해야 다음 화면으로 넘어갑니다.",
      parts: [
        { part: "Part 1. 일 경험", choice: "일 경험 없음", why: "업무·회의·프로젝트 같은 회사 질문을 원천 차단합니다. (실제 직장인이어도 선택 가능)" },
        { part: "Part 2. 현재 학생인가요?", choice: "아니오 → 이어지는 질문에서 '수강 후 5년 이상 지남'", why: "전공·수업·교수님 같은 학교 질문을 피합니다." },
        { part: "Part 3. 거주지", choice: "개인 주택이나 아파트에 홀로 거주", why: "가족·룸메이트 질문이 줄고, 집 묘사·집안일·가전제품 돌발과 스토리를 공유합니다." }
      ],
      groups: [
        {
          name: "여가 활동", min: 2,
          items: [
            { choice: "영화 보기", why: "주말 외출 + 최근 본 영화 만능 스토리" },
            { choice: "공연 보기", why: "영화·콘서트와 같은 '예매 → 관람 → 카페' 스토리" },
            { choice: "콘서트 보기", why: "공연·음악 감상 스토리와 겹침" },
            { choice: "공원 가기", why: "날씨·산책·휴식 어디에나 연결" },
            { choice: "해변 가기", why: "여행·공원 자연 스토리 재활용" }
          ]
        },
        {
          name: "취미나 관심사", min: 1,
          items: [
            { choice: "음악 감상하기", why: "출퇴근·카페·산책 어디에나 붙는 1등 취미" }
          ]
        },
        {
          name: "운동", min: 1,
          items: [
            { choice: "조깅", why: "공원 가기와 같은 스토리" },
            { choice: "걷기", why: "규칙 설명이 필요 없는 가장 쉬운 운동" },
            { choice: "하이킹/트레킹", why: "해변·공원·여행 자연 스토리와 겹침" }
          ]
        },
        {
          name: "휴가나 출장", min: 1,
          items: [
            { choice: "국내 여행", why: "부산·제주 맛집·바다 스토리로 통일" },
            { choice: "해외 여행", why: "국내 여행 스토리에서 장소만 바꿈" },
            { choice: "집에서 보내는 휴가", why: "집 묘사 + 넷플릭스·음악 루틴 재사용" }
          ]
        }
      ],
      whySimilar: "12개를 꼭 골라야 하는데, 서로 다른 주제를 고르면 준비할 이야기가 12개로 늘어납니다. 영화·공연·콘서트, 조깅·걷기·하이킹, 국내·해외 여행처럼 비슷한 것끼리 고르면 문제가 어떤 항목에서 나와도 같은 이야기 3~4개로 답할 수 있습니다. 그래서 일부러 비슷한 항목을 묶어서 고르는 것입니다.",
      caution: "항목 이름과 순서는 시험 버전에 따라 조금 다를 수 있습니다. 시험 화면에서 비슷한 이름을 찾아 체크하고, 화면의 '최소 선택 개수' 안내를 우선하세요."
    },
    questionTypes: [
      { id: "description", name: "1. 묘사 (Description)", tense: "현재 시제", structure: "전체 인상 → 위치/특징 2가지 → 나의 느낌", starter: "Well, let me tell you about..." },
      { id: "routine", name: "2. 습관·루틴 (Habit/Routine)", tense: "현재 시제 (Usually / Normally)", structure: "빈도·시간 → 누구와 → 하는 행동 2가지", starter: "Normally, whenever I have free time..." },
      { id: "past", name: "3. 과거 경험 (Past Experience)", tense: "과거 시제 필수! (went, saw, felt)", structure: "언제/누구와 → 무슨 일(사건) → 느낀 점", starter: "Actually, I remember a memorable time when..." },
      { id: "comparison", name: "4. 비교·변화 (Comparison - IM3/IH)", tense: "과거(used to) vs 현재(nowadays)", structure: "예전 모습 → 바뀐 계기 → 현재 모습과 장단점", starter: "Back in the day, I used to..., but nowadays..." }
    ],
    listeningRules: [
      "질문을 100% 번역하려 하지 마세요. [의문사 + 핵심 명사 + 시제 단서] 2~3단어만 잡으면 충분합니다.",
      "시제 단서 잡기: 'usually / typically / like to' → 현재 시제, 'last / memorable / first time / changed' → 과거 시제 또는 비교!",
      "2회 듣기(Replay) 전략: 첫 번째 재생에서는 '주제 명사'를 잡고, 두 번째 재생에서는 '시제와 세부 조건(2가지 물어보는지 등)'을 확인하세요."
    ],
    panicEscapes: [
      {
        situation: "질문을 아예 놓쳤을 때 (화면 Replay 1회 즉시 사용)",
        english: "To be honest, I didn't catch every single detail, so let me share a related story about {{hobbyNoun}}.",
        korean: "주의: 실제 Eva는 녹음 아바타라 말로 '다시 말해달라'고 해도 반응하지 않습니다! 반드시 화면의 Replay 버튼(1회)을 누르고, 그래도 못 들었으면 바로 안전 주제로 피벗하세요."
      },
      {
        situation: "다시 들어도 세부 질문을 모르겠을 때",
        english: "To be honest, I'm not 100% sure about the exact details, but talking about {{hobbyNoun}}, I'd like to share my experience.",
        korean: "알아들은 핵심 주제 키워드만 짚고, 내가 외운 만능 스토리로 안전하게 착지하는 브릿지 멘트입니다."
      },
      {
        situation: "단어가 생각 안 나서 정적이 흐를 때",
        english: "Well, how should I put this... Let me think for a second. Basically, what I mean is...",
        korean: "5초 이상의 침묵(Silence)은 치명적입니다. 필러로 시간을 벌며 쉬운 단어로 돌려 말하세요."
      }
    ]
  },

  questions: [
    // ================= 1. INTRO (Q1) =================
    {
      id: "q-intro-1",
      category: "intro",
      isRecommendedSurvey: false,
      topic: "자기소개",
      questionOrderHint: "Q1",
      questionType: "intro",
      questionTypeLabel: "자기소개",
      evaQuestion: "Let's start the interview now. Tell me something about yourself.",
      koreanSummary: "인터뷰를 시작하겠습니다. 본인에 대해 간단히 소개해 주세요.",
      listenKeywords: ["start", "about yourself"],
      tenseAlert: "현재 시제 (가벼운 워밍업)",
      panicEscape: "Hi Eva! I'm happy to talk with you today. I'm {{statusNoun}}, and I'm {{livingDesc}}.",
      panicEscapeKo: "안녕 Eva! 오늘 대화하게 되어 기뻐요. 저는 {{statusNounKo}}이고, {{livingDescKo}}.",
      storyRecyclingTip: "Q1은 채점 비중이 낮습니다. 신분 + 거주 + 취미 4문장만 또박또박 말해 입을 푸세요.",
      keyVocab: [
        { word: "introduce myself", pron: "인트로듀스 마이셀프", meaning: "자기소개를 하다" },
        { word: "unwind", pron: "언와인드", meaning: "긴장을 풀다, 쉬다" },
        { word: "look forward to", pron: "룩 포워드 투", meaning: "~을 기대하다" }
      ],
      universalPattern: {
        im2: {
          text: "Hi Eva, nice to meet you. I'm {{statusNoun}}, and right now I'm {{livingDesc}}. In my free time, I really enjoy {{hobbyPhrase}} because it helps me relax. I'm excited to talk with you today!",
          koreanTranslation: "안녕 Eva, 만나서 반가워요. 저는 {{statusNounKo}}이고, 지금 {{livingDescKo}}. 여가 시간에는 긴장을 푸는 데 도움이 되어서 {{hobbyPhraseKo}}을 정말 좋아해요. 오늘 함께 이야기하게 되어 신나요!",
          koreanTip: "신분, 거주 형태, 취미 3가지만 간단명료하게 말하세요.",
          fillers: ["Hi Eva,", "Right now,"]
        },
        im3_ih: {
          text: "Hi Eva, it's great to meet you today! To briefly introduce myself, I'm currently {{statusNoun}}, so I usually {{statusRoutine}}. Outside of that, I'm {{livingDesc}}. Whenever I need to unwind from a busy week, I love {{hobbyPhrase}}. I'm really looking forward to our conversation!",
          koreanTranslation: "안녕 Eva, 오늘 만나서 정말 반가워요! 간단히 제 소개를 하자면, 저는 현재 {{statusNounKo}}이라서 보통 {{statusRoutineKo}} 해요. 그 외에는 {{livingDescKo}}. 바쁜 한 주에서 벗어나 쉬고 싶을 때마다 {{hobbyPhraseKo}}을 즐겨요. 오늘 대화가 정말 기대됩니다!",
          koreanTip: "To briefly introduce myself, Whenever I need to unwind 같은 자연스러운 연결어로 유창성을 보여주세요.",
          fillers: ["To briefly introduce myself,", "Whenever I need to unwind,"]
        }
      }
    },

    // ================= 2. 추천 서베이 12항목 전체 콤보 (24문항) =================
    // (1) 집/거주지 (3문항)
    {
      id: "q-survey-home-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 집/거주지",
      questionOrderHint: "Q2~Q4",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You indicated in the survey that you live in an apartment or house. Please describe your home in detail. What does it look like, and what is your favorite room?",
      koreanSummary: "설문에서 아파트나 주택에 산다고 답하셨네요. 집에 대해 자세히 묘사해 주세요. 어떻게 생겼고 가장 좋아하는 방은 어디인가요?",
      listenKeywords: ["your home", "describe", "favorite room"],
      tenseAlert: "현재 시제 (위치, 크기, 분위기 묘사)",
      panicEscape: "Well, I'm currently {{livingDesc}}. {{livingDetail}} My favorite spot is definitely my bedroom because it's super comfortable.",
      panicEscapeKo: "음, 저는 현재 {{livingDescKo}}. {{livingDetailKo}} 제가 가장 좋아하는 공간은 당연히 정말 편안한 제 침실이에요.",
      storyRecyclingTip: "집 묘사는 '집에서 보내는 휴가', '집안일', '가전제품' 질문에도 그대로 재활용됩니다.",
      keyVocab: [
        { word: "cozy", pron: "코우지", meaning: "아늑한, 포근한" },
        { word: "natural sunlight", pron: "내추럴 선라이트", meaning: "자연광(햇빛)" },
        { word: "recharge", pron: "리차지", meaning: "재충전하다" }
      ],
      universalPattern: {
        im2: {
          text: "Right now, I'm {{livingDesc}}. {{livingDetail}} In {{livingHome}}, there is a cozy bedroom, a small kitchen, and a clean bathroom. My favorite place is my bedroom because I have a comfortable bed and a desk there. After a long day, I love to rest in my room and {{hobbyVerb}}.",
          koreanTranslation: "지금 저는 {{livingDescKo}}. {{livingDetailKo}} {{livingHomeKo}}에는 아늑한 침실과 작은 부엌, 그리고 깨끗한 화장실이 있어요. 가장 좋아하는 곳은 편안한 침대와 책상이 있는 제 침실이에요. 긴 하루를 마친 후에는 방에서 쉬면서 {{hobbyVerbKo}}를 좋아해요.",
          koreanTip: "거주 형태 → 방 구조 2~3개 → 가장 좋아하는 공간과 이유 순서로 말하세요.",
          fillers: ["Right now,", "Actually,"]
        },
        im3_ih: {
          text: "Well, let me tell you about {{livingHome}}. Currently, I'm {{livingDesc}}. {{livingDetail}} Inside, there's a bright living space, a functional kitchen, and my bedroom. To be honest, my favorite spot is my bedroom by far. It gets plenty of natural sunlight during the day, and I decorated it with warm lighting. Whenever I come back from {{statusPlace}}, it's the best place to recharge.",
          koreanTranslation: "음, {{livingHomeKo}}에 대해 이야기해 드릴게요. 현재 저는 {{livingDescKo}}. {{livingDetailKo}} 안에는 밝은 거실 공간과 실용적인 부엌, 그리고 제 침실이 있어요. 솔직히 제가 가장 좋아하는 공간은 단연 제 침실이에요. 낮에는 햇빛이 잘 들어오고, 따뜻한 조명으로 꾸며 놓았거든요. {{statusPlaceKo}}에서 돌아올 때마다 재충전하기 가장 좋은 곳이에요.",
          koreanTip: "by far, plenty of natural sunlight, warm lighting 같은 묘사 표현을 추가하면 IH에 가까워집니다.",
          fillers: ["Well, let me tell you about", "To be honest,"]
        }
      }
    },
    {
      id: "q-survey-home-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 집/거주지",
      questionOrderHint: "Q2~Q4",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "What do you usually do when you are at home? Walk me through your typical evening routine.",
      koreanSummary: "집에 있을 때 보통 무엇을 하나요? 평범한 저녁 루틴을 순서대로 말해 주세요.",
      listenKeywords: ["usually do", "at home", "evening routine"],
      tenseAlert: "현재 시제 (시간 순서대로 연결)",
      panicEscape: "Normally, when I get home, I take a shower first, eat dinner, and then {{hobbyVerb}} before going to bed.",
      panicEscapeKo: "보통 집에 오면 먼저 샤워를 하고, 저녁을 먹은 다음, 잠자리에 들기 전에 {{hobbyVerbKo}}를 해요.",
      storyRecyclingTip: "집에서의 루틴은 '집에서 보내는 휴가', '집안일' 질문과 동일하게 쓸 수 있습니다.",
      keyVocab: [
        { word: "evening routine", pron: "이브닝 루틴", meaning: "저녁 일과" },
        { word: "shake off", pron: "셰이크 오프", meaning: "(스트레스 등을) 털어내다" },
        { word: "call it a night", pron: "콜 잇 어 나이트", meaning: "하루 일과를 마치고 자다" }
      ],
      universalPattern: {
        im2: {
          text: "Usually, when I come back to {{livingHome}} in the evening, I wash my hands and take a warm shower first. After that, I have dinner {{livingWho}}. Then, I like to {{hobbyVerb}} to relax. Before going to bed around midnight, I check my smartphone for a little bit.",
          koreanTranslation: "보통 저녁에 {{livingHomeKo}}에 돌아오면 먼저 손을 씻고 따뜻한 물로 샤워를 해요. 그다음에는 {{livingWhoKo}} 저녁을 먹어요. 그리고 긴장을 풀기 위해 {{hobbyVerbKo}}를 좋아해요. 자정쯤 잠자리에 들기 전에는 스마트폰을 잠깐 확인해요.",
          koreanTip: "First → After that → Then → Before going to bed 순서대로 말하면 막히지 않습니다.",
          fillers: ["Usually,", "After that,"]
        },
        im3_ih: {
          text: "Normally, my evening routine at {{livingHome}} is pretty simple and relaxing. As soon as I get back from {{statusPlace}}, I change into comfortable clothes and wash up to shake off the stress of the day. Once I finish dinner {{livingWho}}, I spend about an hour or two enjoying {{hobbyPhrase}}. Finally, I set my alarm for the next morning and call it a night around 11:30.",
          koreanTranslation: "보통 {{livingHomeKo}}에서의 제 저녁 일과는 아주 단순하고 여유로워요. {{statusPlaceKo}}에서 돌아오자마자 편한 옷으로 갈아입고 씻으면서 하루의 스트레스를 털어내요. {{livingWhoKo}} 저녁 식사를 마치고 나면, 한두 시간 정도 {{hobbyPhraseKo}}을 즐겨요. 마지막으로 다음 날 아침 알람을 맞추고 11시 반쯤 하루를 마무리해요.",
          koreanTip: "shake off the stress, call it a night 같은 원어민 관용어를 넣으면 IM3~IH 고득점에 유리합니다.",
          fillers: ["Normally,", "As soon as", "Finally,"]
        }
      }
    },
    {
      id: "q-survey-home-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 집/거주지",
      questionOrderHint: "Q2~Q4",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a memorable event or problem you experienced at your home recently. What happened and how did you handle it?",
      koreanSummary: "최근 집에서 겪었던 기억에 남는 일이나 문제 상황에 대해 말해 주세요.",
      listenKeywords: ["memorable", "home", "what happened"],
      tenseAlert: "과거 시제 필수! (broke, called, fixed, felt)",
      panicEscape: "Actually, a few weeks ago, something unexpected happened at {{livingHome}}. My air conditioner stopped working, so I had to call a repairman.",
      panicEscapeKo: "사실 몇 주 전에 {{livingHomeKo}}에서 뜻밖의 일이 있었어요. 에어컨이 갑자기 작동을 멈춰서 수리 기사를 불러야 했어요.",
      storyRecyclingTip: "이 '가전제품/시설 고장 해결 스토리'는 돌발 '가전제품', '집안일', '롤플레이 Q13'에도 그대로 씁니다!",
      keyVocab: [
        { word: "repairman / technician", pron: "리페어맨 / 테크니션", meaning: "수리 기사" },
        { word: "relieved", pron: "릴리브드", meaning: "안도한, 다행인" },
        { word: "leak", pron: "리크", meaning: "(물이) 새다" },
        { word: "plumber", pron: "플러머", meaning: "배관공" }
      ],
      universalPattern: {
        im2: {
          text: "Actually, I remember a stressful time at {{livingHome}} last month. One evening, my air conditioner suddenly stopped working. It was really hot, so I couldn't sleep well. The next morning, I called the repair center and a technician came to fix it. Fortunately, it was just a small problem, so he fixed it quickly. I was so relieved!",
          koreanTranslation: "사실 지난달에 {{livingHomeKo}}에서 스트레스받았던 일이 기억나요. 어느 날 저녁에 에어컨이 갑자기 작동을 멈췄어요. 너무 더워서 잠을 잘 수가 없었어요. 다음 날 아침 수리 센터에 전화했더니 기사님이 오셔서 고쳐주셨어요. 다행히 작은 문제라서 금방 고쳤고, 정말 안심이 되었어요!",
          koreanTip: "고장 발생 → 불편함 → 수리 기사 호출 → 해결 및 안도감의 4단계 과거 시제 스토리입니다.",
          fillers: ["Actually,", "Fortunately,"]
        },
        im3_ih: {
          text: "You know, looking back, I had quite a memorable incident at {{livingHome}} a couple of months ago. One weekend, the kitchen sink started leaking water everywhere. At first, I totally panicked because I didn't know what to do. I quickly grabbed some towels to stop the water and called a plumber right away. Thankfully, he arrived within an hour and replaced a broken pipe. It taught me how important it is to stay calm during home emergencies!",
          koreanTranslation: "돌이켜보면, 두어 달 전에 {{livingHomeKo}}에서 꽤 기억에 남는 사건이 있었어요. 어느 주말에 부엌 싱크대에서 물이 사방으로 새기 시작했거든요. 처음에는 뭘 해야 할지 몰라서 완전히 당황했어요. 얼른 수건을 가져와 물을 막고 바로 배관공을 불렀어요. 다행히 한 시간 안에 오셔서 고장 난 파이프를 교체해 주셨어요. 집에서 비상 상황이 생겼을 때 침착함을 유지하는 게 얼마나 중요한지 깨달았어요!",
          koreanTip: "panicked, grabbed, arrived, replaced, taught 등 과거 동사를 정확하게 짚어주는 것이 핵심입니다.",
          fillers: ["You know, looking back,", "At first,", "Thankfully,"]
        }
      }
    },

    // (2) 영화 보기 (3문항)
    {
      id: "q-survey-movie-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 영화 보기",
      questionOrderHint: "Q2~Q7",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You indicated in the survey that you like watching movies. What kind of movies do you like, and who is your favorite actor or director?",
      koreanSummary: "설문에서 영화 보기를 좋아한다고 하셨네요. 어떤 장르의 영화를 좋아하고, 가장 좋아하는 배우나 감독은 누구인가요?",
      listenKeywords: ["movies", "what kind", "favorite actor"],
      tenseAlert: "현재 시제 (좋아하는 장르 + 이유 2가지)",
      panicEscape: "I love watching thriller and action movies because they are exciting and help me forget about stress.",
      panicEscapeKo: "저는 스릴러와 액션 영화를 보는 걸 정말 좋아해요. 흥미진진하고 스트레스를 잊는 데 도움이 되거든요.",
      storyRecyclingTip: "영화 장르는 '스릴러/액션(thriller/action)'으로 고정하면 줄거리 설명 없이 '반전/긴장감'만 말해도 됩니다.",
      keyVocab: [
        { word: "genre", pron: "장르", meaning: "장르" },
        { word: "thriller", pron: "스릴러", meaning: "스릴러" },
        { word: "plot twist", pron: "플롯 트위스트", meaning: "줄거리의 반전" }
      ],
      universalPattern: {
        im2: {
          text: "I really love watching movies in my free time. My favorite genres are action and thriller movies because they are super exciting and never boring. When I watch a fast-paced movie, I can forget about stress from {{statusRole}}. Also, I really like actor Ma Dong-seok because his acting is powerful and funny at the same time.",
          koreanTranslation: "저는 여가 시간에 영화 보는 걸 정말 좋아해요. 가장 좋아하는 장르는 액션과 스릴러인데, 엄청 흥미진진하고 절대 지루하지 않거든요. 전개 빠른 영화를 보면 {{statusRoleKo}}에서 받은 스트레스를 잊을 수 있어요. 또 마동석 배우를 좋아하는데 연기가 파워풀하면서도 웃기기 때문이에요.",
          koreanTip: "좋아하는 장르(액션/스릴러) → 이유(스트레스 해소) → 좋아하는 배우 순서로 말하세요.",
          fillers: ["Also,", "When I watch"]
        },
        im3_ih: {
          text: "To be honest, I'm a huge movie buff, and my absolute favorite genre is thriller. What draws me to thrillers is the suspense and unexpected plot twists that keep me on the edge of my seat. Watching them either on Netflix or at a theater helps me completely escape from {{statusRole}}. Plus, I'm a big fan of director Bong Joon-ho because his storytelling is always so creative and thought-provoking.",
          koreanTranslation: "솔직히 저는 엄청난 영화광인데, 가장 좋아하는 장르는 단연 스릴러예요. 제가 스릴러에 끌리는 이유는 손에 땀을 쥐게 만드는 긴장감과 예상치 못한 반전 때문이에요. 넷플릭스나 영화관에서 보면 {{statusRoleKo}}에서 완전히 벗어날 수 있거든요. 게다가 봉준호 감독의 팬인데 스토리텔링이 항상 무척 창의적이고 생각을 자극하기 때문이에요.",
          koreanTip: "movie buff, keep me on the edge of my seat 표현이 IH에 딱 맞습니다.",
          fillers: ["To be honest,", "Plus,"]
        }
      }
    },
    {
      id: "q-survey-movie-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 영화 보기",
      questionOrderHint: "Q2~Q7",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "How often do you go to the movies, and what do you usually do before and after watching a movie?",
      koreanSummary: "영화관에 얼마나 자주 가고, 영화를 보기 전과 후에는 보통 무엇을 하나요?",
      listenKeywords: ["how often", "before and after", "movie"],
      tenseAlert: "현재 시제 (전: 팝콘/예매 → 후: 카페에서 감상 나누기)",
      panicEscape: "I usually go to the theater once or twice a month. Before the movie, I buy popcorn, and afterward I go to a cafe.",
      panicEscapeKo: "저는 보통 한 달에 한두 번 영화관에 가요. 영화 전에는 팝콘을 사고, 끝난 뒤에는 카페에 가요.",
      storyRecyclingTip: "영화 보기 루틴(예매→팝콘→감상→카페)은 '공연/콘서트 보기' 루틴과 100% 똑같이 쓸 수 있습니다.",
      keyVocab: [
        { word: "book tickets", pron: "북 티켓츠", meaning: "표를 예매하다" },
        { word: "grab a bite", pron: "그랩 어 바이트", meaning: "간단히 먹다" },
        { word: "beforehand", pron: "비포핸드", meaning: "미리, 사전에" }
      ],
      universalPattern: {
        im2: {
          text: "Usually, I go to the movie theater about once or twice a month on weekends, and I also watch Netflix at {{livingHome}}. Before a movie starts, I book my tickets online and buy sweet caramel popcorn and a drink. After the movie ends, I usually go to a nearby cafe with my friend and talk about our favorite scenes.",
          koreanTranslation: "보통 주말에 한 달에 한두 번 정도 영화관에 가고, {{livingHomeKo}}에서 넷플릭스도 봐요. 영화가 시작하기 전에는 온라인으로 표를 예매하고 달콤한 카라멜 팝콘과 음료를 사요. 영화가 끝난 후에는 보통 친구와 근처 카페에 가서 가장 좋았던 장면에 대해 이야기해요.",
          koreanTip: "Before(온라인 예매+팝콘) → After(카페에서 수다) 구조로 말하세요.",
          fillers: ["Usually,", "Before a movie starts,", "After the movie ends,"]
        },
        im3_ih: {
          text: "Normally, I hit the theater about twice a month, though I stream movies on OTT platforms much more often. Whenever I go to the cinema, I always book the middle seats beforehand using a mobile app. I grab some popcorn and iced Americano, and silence my phone before entering. Afterward, the best part is grabbing a bite or coffee nearby to share our honest reviews.",
          koreanTranslation: "보통 한 달에 두 번 정도 영화관에 가지만, OTT 플랫폼으로 영화를 보는 건 훨씬 더 자주 해요. 영화관에 갈 때마다 항상 모바일 앱으로 미리 가운데 좌석을 예매해요. 팝콘과 아이스 아메리카노를 사서 들어가기 전에 휴대폰을 무음으로 해 두죠. 영화가 끝난 뒤 가장 좋은 시간은 근처에서 식사나 커피를 마시며 솔직한 감상평을 나누는 거예요.",
          koreanTip: "hit the theater, beforehand, honest reviews 표현이 자연스럽습니다.",
          fillers: ["Normally,", "Afterward,"]
        }
      }
    },
    {
      id: "q-survey-movie-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 영화 보기",
      questionOrderHint: "Q2~Q7",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about the last time you watched a movie. What movie did you see, and was there anything memorable about it?",
      koreanSummary: "가장 최근에 영화를 봤던 경험에 대해 말해 주세요. 무슨 영화를 봤고 기억에 남는 점이 있었나요?",
      listenKeywords: ["last time", "watched a movie", "memorable"],
      tenseAlert: "과거 시제 필수! (went, watched, impressed)",
      panicEscape: "Last weekend, I watched a great action movie at the theater with my friend. The ending was so surprising!",
      panicEscapeKo: "지난 주말에 친구와 영화관에서 멋진 액션 영화를 봤어요. 결말이 정말 놀라웠어요!",
      storyRecyclingTip: "돌발 '공연/영화' 과거 경험과 동일한 만능 스토리입니다.",
      keyVocab: [
        { word: "cinematography", pron: "시네마토그래피", meaning: "영상미, 촬영 기법" },
        { word: "live up to the hype", pron: "리브 업 투 더 하이프", meaning: "기대(입소문)에 부응하다" },
        { word: "touching", pron: "터칭", meaning: "감동적인" }
      ],
      universalPattern: {
        im2: {
          text: "Last month, I went to a movie theater with my friend and watched a popular action movie. We bought popcorn and drinks before the movie started. The story was very exciting, and the main actor's performance was amazing. Also, the soundtrack was great. After the movie, we talked about our favorite scenes at a cafe.",
          koreanTranslation: "지난달에 친구와 영화관에 가서 인기 있는 액션 영화를 봤어요. 영화가 시작하기 전에 팝콘과 음료를 샀어요. 이야기가 아주 흥미진진했고 주연 배우의 연기가 대단했어요. 또 OST 음악도 정말 좋았어요. 영화가 끝난 뒤에는 카페에서 가장 좋았던 장면에 대해 이야기했어요.",
          koreanTip: "줄거리 설명 대신 팝콘, 배우 연기, 음악, 카페 수다로 분량을 채우세요.",
          fillers: ["Last month,", "Also,"]
        },
        im3_ih: {
          text: "Oh, just a couple of weeks ago, I caught a blockbuster movie at the theater with my close friend. I'm usually a fan of thrillers, and this one totally lived up to the hype. The plot had some unexpected twists, and the cinematography on the big screen was breathtaking. Afterward, we grabbed coffee nearby and spent an hour analyzing the ending. It was a great way to unwind!",
          koreanTranslation: "아, 딱 몇 주 전에 친한 친구와 영화관에서 블록버스터 영화를 봤어요. 제가 원래 스릴러 팬인데, 이 영화는 입소문대로 정말 기대 이상이었어요. 줄거리에 예상치 못한 반전도 있었고 큰 화면으로 보는 영상미가 숨 막히게 멋졌거든요. 끝나고 근처에서 커피를 마시며 한 시간 동안 결말을 분석했어요. 스트레스 풀기에 정말 좋은 방법이었어요!",
          koreanTip: "lived up to the hype, unexpected twists, cinematography 어휘를 활용하세요.",
          fillers: ["Oh,", "Afterward,"]
        }
      }
    },

    // (3) 콘서트/공연 (3문항)
    {
      id: "q-survey-concert-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 콘서트/공연",
      questionOrderHint: "Q2~Q7",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You indicated that you enjoy going to concerts or live performances. Please describe the type of concerts you like and the venues you usually visit.",
      koreanSummary: "콘서트나 공연 관람을 즐긴다고 답하셨네요. 어떤 종류의 콘서트를 좋아하고 주로 어떤 공연장에 가나요?",
      listenKeywords: ["concerts", "performances", "venues"],
      tenseAlert: "현재 시제 (좋아하는 가수/장르 + 공연장 분위기)",
      panicEscape: "I love going to K-pop and indie band concerts at big stadiums or cozy live halls because the energy is amazing.",
      panicEscapeKo: "저는 큰 경기장이나 아늑한 라이브 홀에서 열리는 케이팝이나 인디 밴드 콘서트에 가는 걸 좋아해요. 에너지가 대단하거든요.",
      storyRecyclingTip: "공연장 묘사는 '웅장한 사운드 + 반짝이는 응원봉(light sticks) + 팬들의 떼창' 3가지로 묘사하세요.",
      keyVocab: [
        { word: "venue", pron: "베뉴", meaning: "공연장, 장소" },
        { word: "live atmosphere", pron: "라이브 애트모스피어", meaning: "현장 분위기" },
        { word: "energetic", pron: "에너제틱", meaning: "에너지가 넘치는" }
      ],
      universalPattern: {
        im2: {
          text: "I really enjoy going to live concerts, especially K-pop or acoustic music concerts. Usually, I go to big concert halls or outdoor festivals in Seoul. The venues have huge screens and amazing sound systems, so you can feel the music with your whole body. Watching the stage with thousands of fans holding light sticks is always super exciting!",
          koreanTranslation: "저는 라이브 콘서트에 가는 걸 정말 좋아해요. 특히 케이팝이나 어쿠스틱 음악 콘서트를 좋아해요. 보통 서울에 있는 큰 콘서트홀이나 야외 페스티벌에 가요. 공연장에는 커다란 스크린과 멋진 음향 시스템이 있어서 온몸으로 음악을 느낄 수 있어요. 응원봉을 든 수천 명의 팬들과 함께 무대를 보는 건 언제나 정말 신나요!",
          koreanTip: "장르(K-pop/어쿠스틱) → 공연장 특징(큰 스크린/음향) → 팬들과 응원봉 분위기 순서입니다.",
          fillers: ["Usually,", "Especially,"]
        },
        im3_ih: {
          text: "To be honest, nothing beats the energy of a live concert. I mostly go to pop or indie band concerts at large indoor arenas or cozy outdoor venues. What I love about big venues is the top-notch sound system, colorful stage lighting, and thousands of fans singing along together. Even though getting tickets is tough, the electric atmosphere makes it totally worth it.",
          koreanTranslation: "솔직히 라이브 콘서트의 에너지를 이길 수 있는 건 없어요. 저는 주로 대형 실내 아레나나 아늑한 야외 공연장에서 열리는 팝이나 인디 밴드 콘서트에 가요. 대형 공연장의 좋은 점은 최고급 음향 시스템과 화려한 무대 조명, 그리고 수천 명의 팬들이 함께 떼창하는 모습이에요. 티켓팅이 치열하긴 하지만 그 짜릿한 분위기 때문에 갈 가치가 충분해요.",
          koreanTip: "nothing beats, top-notch, electric atmosphere 표현이 IH 수준입니다.",
          fillers: ["To be honest,", "Even though"]
        }
      }
    },
    {
      id: "q-survey-concert-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 콘서트/공연",
      questionOrderHint: "Q2~Q7",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "How often do you attend concerts or shows, and how do you prepare before going to one?",
      koreanSummary: "콘서트나 공연에 얼마나 자주 가고, 가기 전에 보통 어떻게 준비하나요?",
      listenKeywords: ["how often", "concerts", "prepare"],
      tenseAlert: "현재 시제 (티켓팅 → 플레이리스트 예습 → 편한 신발)",
      panicEscape: "I go to concerts once or twice a year. Before going, I listen to the artist's songs and wear comfortable shoes.",
      panicEscapeKo: "저는 일 년에 한두 번 콘서트에 가요. 가기 전에는 가수의 노래를 미리 듣고 편한 신발을 신어요.",
      storyRecyclingTip: "공연 준비 루틴은 '티켓팅 → 노래 예습 → 보조배터리/편한 신발 챙기기' 3단계입니다.",
      keyVocab: [
        { word: "book in advance", pron: "북 인 어드밴스", meaning: "미리 예매하다" },
        { word: "sing along", pron: "싱 얼롱", meaning: "따라 부르다(떼창하다)" },
        { word: "portable charger", pron: "포터블 차저", meaning: "보조 배터리" }
      ],
      universalPattern: {
        im2: {
          text: "Since concert tickets are quite expensive, I usually go once or twice a year with my close friend. Before going to a concert, I listen to the singer's playlist every day so I can sing along. Also, I always wear comfortable sneakers and bring a bottle of water and a portable charger. After the show, we take photos and grab dinner together.",
          koreanTranslation: "콘서트 티켓이 꽤 비싸서 보통 일 년에 한두 번 친한 친구와 함께 가요. 콘서트에 가기 전에는 따라 부를 수 있도록 가수 플레이리스트를 매일 들어요. 또 항상 편한 운동화를 신고 물 한 병과 보조 배터리를 챙겨요. 공연이 끝나면 사진을 찍고 같이 저녁을 먹어요.",
          koreanTip: "연 1~2회 → 플레이리스트 예습 → 운동화/보조배터리 준비 → 끝나고 저녁 식사!",
          fillers: ["Usually,", "Also,"]
        },
        im3_ih: {
          text: "Because good concerts sell out fast, I only manage to go about once or twice a year. Once I succeed in booking tickets in advance, I start preparing by streaming the artist's setlist during my commute to {{statusPlace}}. On the day of the show, I make sure to wear comfortable shoes, pack a portable charger, and arrive early to buy some merchandise. It's like a mini festival for me!",
          koreanTranslation: "좋은 콘서트는 금방 매진되기 때문에 일 년에 한두 번 정도만 갈 수 있어요. 사전 예매에 성공하고 나면 {{statusPlaceKo}}에 오가는 길에 가수의 셋리스트를 들으며 준비를 시작해요. 공연 당일에는 꼭 편한 신발을 신고 보조 배터리를 챙기며, 굿즈를 사기 위해 일찍 도착해요. 제게는 작은 축제나 다름없어요!",
          koreanTip: "sell out fast, setlist, merchandise 표현을 사용하면 생생합니다.",
          fillers: ["Once I succeed,", "On the day of the show,"]
        }
      }
    },
    {
      id: "q-survey-concert-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 콘서트/공연",
      questionOrderHint: "Q2~Q7",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about the most memorable concert or live performance you have ever been to. What happened and why was it unforgettable?",
      koreanSummary: "지금까지 가본 콘서트나 라이브 공연 중 가장 기억에 남는 것에 대해 말해 주세요.",
      listenKeywords: ["memorable concert", "live performance", "unforgettable"],
      tenseAlert: "과거 시제 필수! (sang, cheered, surprised, felt)",
      panicEscape: "Last year, I went to my favorite singer's concert. The live singing was incredible and there was a surprise encore!",
      panicEscapeKo: "작년에 제가 가장 좋아하는 가수의 콘서트에 갔어요. 라이브 가창력이 엄청났고 깜짝 앵콜 무대도 있었어요!",
      storyRecyclingTip: "과거 콘서트 경험은 '깜짝 앵콜(encore) + 팬들 떼창 + 감동'으로 마무리하면 됩니다.",
      keyVocab: [
        { word: "unforgettable", pron: "언포게터블", meaning: "잊을 수 없는" },
        { word: "encore", pron: "앙코르", meaning: "앵콜 무대" },
        { word: "goosebumps", pron: "구스범프스", meaning: "소름, 전율" }
      ],
      universalPattern: {
        im2: {
          text: "My most unforgettable concert was last autumn when I went to see my favorite singer in Seoul. Even though my seat was a little far from the stage, the live singing was incredible! Everyone stood up, waved their light sticks, and sang together. At the end, the singer came back for a surprise encore. I was so touched and forgot all my stress from {{statusRole}}.",
          koreanTranslation: "가장 잊을 수 없는 콘서트는 작년 가을 서울에서 가장 좋아하는 가수를 보러 갔을 때였어요. 좌석이 무대에서 조금 멀긴 했지만 라이브 가창력이 정말 대단했어요! 모두가 일어나서 응원봉을 흔들며 함께 노래를 불렀어요. 마지막에는 가수가 깜짝 앵콜 무대를 위해 다시 나왔어요. 정말 감동받았고 {{statusRoleKo}}에서 받은 스트레스를 다 잊었어요.",
          koreanTip: "작년 가을 → 라이브 감동 → 팬들 떼창 → 깜짝 앵콜 → 스트레스 해소 순서입니다.",
          fillers: ["Even though,", "At the end,"]
        },
        im3_ih: {
          text: "I'll never forget an outdoor music concert I attended last fall. The weather was crisp and cool, and the moment the main band walked on stage, the crowd went wild. Their live performance was even better than their recorded albums—it literally gave me goosebumps! When thousands of people sang the chorus together under the night sky, I felt completely alive. It's a memory I'll cherish for a long time.",
          koreanTranslation: "작년 가을에 갔던 야외 음악 콘서트를 절대 잊을 수 없어요. 날씨가 선선하고 쾌적했고, 메인 밴드가 무대에 걸어 나오는 순간 관중들이 열광했어요. 라이브 공연이 녹음된 앨범보다 훨씬 더 뛰어나서 말 그대로 소름이 돋았어요! 밤하늘 아래 수천 명이 함께 후렴구를 떼창할 때 정말 살아있는 기분이 들었어요. 오랫동안 소중히 간직할 기억이에요.",
          koreanTip: "the crowd went wild, gave me goosebumps, cherish 표현이 IH에 딱 맞습니다.",
          fillers: ["I'll never forget", "Literally,"]
        }
      }
    },

    // (4) 공원/걷기·조깅 (3문항)
    {
      id: "q-survey-park-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 공원/걷기",
      questionOrderHint: "Q2~Q7",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You indicated that you like going to parks and walking. Tell me about your favorite park. What does it look like, and what can people do there?",
      koreanSummary: "공원 가기와 걷기를 좋아한다고 하셨네요. 가장 좋아하는 공원에 대해 묘사하고, 사람들이 거기서 무엇을 할 수 있는지 말해 주세요.",
      listenKeywords: ["favorite park", "look like", "do there"],
      tenseAlert: "현재 시제 (위치, 나무/호수, 산책로, 사람들 모습)",
      panicEscape: "My favorite park is near {{livingHome}}. It has a wide walking trail, tall green trees, and a peaceful lake.",
      panicEscapeKo: "제가 가장 좋아하는 공원은 {{livingHomeKo}} 근처에 있어요. 넓은 산책로와 푸른 나무들, 평화로운 호수가 있어요.",
      storyRecyclingTip: "공원 묘사는 돌발 '지형(강/산)', '날씨(가을 산책)', '운동(걷기)'에 모두 100% 재활용됩니다.",
      keyVocab: [
        { word: "walking path", pron: "워킹 패스", meaning: "산책로" },
        { word: "scenery", pron: "시너리", meaning: "풍경, 경치" },
        { word: "breeze", pron: "브리즈", meaning: "산들바람" }
      ],
      universalPattern: {
        im2: {
          text: "My favorite park is a big neighborhood park just 10 minutes away from {{livingHome}}. It has lots of tall green trees, colorful flowers, and a wide walking path around a small lake. On weekends, you can see families having picnics, people walking their dogs, and joggers exercising. Whenever I go there, I feel very peaceful.",
          koreanTranslation: "제가 가장 좋아하는 공원은 {{livingHomeKo}}에서 딱 10분 거리에 있는 큰 동네 공원이에요. 키 큰 푸른 나무들과 알록달록한 꽃들, 그리고 작은 호수 주변의 넓은 산책로가 있어요. 주말에는 피크닉을 즐기는 가족들, 강아지를 산책시키는 사람들, 조깅하는 사람들을 볼 수 있어요. 그곳에 갈 때마다 정말 평화로워져요.",
          koreanTip: "거리(10분) → 자연 요소(나무/호수/산책로) → 사람들 모습(피크닉/강아지/조깅) 3단계입니다.",
          fillers: ["Whenever I go there,", "On weekends,"]
        },
        im3_ih: {
          text: "There's a lovely park within walking distance of {{livingHome}} that I absolutely adore. It's beautifully landscaped with shady trees, blooming flowers, and a well-paved trail stretching along a tranquil pond. In the evenings, the park comes alive with locals jogging, couples strolling, and kids riding bikes. The cool breeze and scenic view make it my favorite escape from the busy city.",
          koreanTranslation: "{{livingHomeKo}}에서 걸어갈 수 있는 거리에 제가 정말 아끼는 예쁜 공원이 있어요. 그늘진 나무와 활짝 핀 꽃들, 고요한 연못을 따라 뻗어 있는 잘 정비된 산책로가 아름답게 조경되어 있어요. 저녁이면 조깅하는 주민들, 산책하는 커플들, 자전거 타는 아이들로 공원이 활기를 띠어요. 시원한 산들바람과 멋진 풍경 덕분에 바쁜 도시에서 벗어날 수 있는 최고의 쉼터예요.",
          koreanTip: "within walking distance, landscaped, tranquil pond 표현을 활용하세요.",
          fillers: ["In the evenings,", "To be honest,"]
        }
      }
    },
    {
      id: "q-survey-park-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 공원/걷기",
      questionOrderHint: "Q2~Q7",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "How often do you go to the park or go for a walk? What do you usually do while walking?",
      koreanSummary: "공원에 가거나 산책을 얼마나 자주 하나요? 걸으면서 보통 무엇을 하나요?",
      listenKeywords: ["how often", "walk", "usually do"],
      tenseAlert: "현재 시제 (주 2~3회 저녁/주말 + 음악 들으며 걷기)",
      panicEscape: "I usually walk in the park three times a week for about 40 minutes while listening to my favorite music.",
      panicEscapeKo: "저는 보통 일주일에 세 번 정도 좋아하는 음악을 들으면서 40분간 공원을 걸어요.",
      storyRecyclingTip: "'음악 들으며 공원 걷기'는 운동, 여가, 스트레스 해소 질문에 모두 통하는 만능 루틴입니다.",
      keyVocab: [
        { word: "clear my head", pron: "클리어 마이 헤드", meaning: "머리를 식히다, 생각을 정리하다" },
        { word: "work out", pron: "워크 아웃", meaning: "운동하다" },
        { word: "keep in shape", pron: "킵 인 셰이프", meaning: "건강/체력을 유지하다" }
      ],
      universalPattern: {
        im2: {
          text: "Normally, I go for a walk in the park about three times a week, mostly in the evening after {{statusRole}}. I put on my wireless earphones, play upbeat music, and walk briskly for about 40 minutes. It doesn't require any special equipment, and it helps me stay healthy and clear my head.",
          koreanTranslation: "보통 저는 일주일에 세 번 정도, 주로 {{statusRoleKo}} 후에 저녁에 산책을 하러 가요. 무선 이어폰을 끼고 신나는 음악을 틀어놓은 채 40분 정도 빠르게 걸어요. 특별한 장비가 전혀 필요 없고 건강을 유지하고 머리를 식히는 데 큰 도움이 돼요.",
          koreanTip: "빈도(주 3회) → 준비물(무선 이어폰+음악) → 장점(장비 불필요+건강+기분전환) 순서입니다.",
          fillers: ["Normally,", "Mostly,"]
        },
        im3_ih: {
          text: "I try to take a walk at the park at least three or four times a week, especially when the weather is nice. After spending all day sitting during {{statusRole}}, my body really needs to move. I usually plug in my earphones, listen to a podcast or chill playlist, and walk for about an hour. It's the easiest way for me to keep in shape and relieve daily stress.",
          koreanTranslation: "저는 특히 날씨가 좋을 때 일주일에 최소 서너 번은 공원 산책을 하려고 해요. {{statusRoleKo}} 동안 하루 종일 앉아 있다 보면 몸을 움직여야 하거든요. 보통 이어폰을 꽂고 팟캐스트나 잔잔한 플레이리스트를 들으면서 한 시간 정도 걸어요. 체력을 유지하고 일상의 스트레스를 푸는 가장 쉬운 방법이에요.",
          koreanTip: "keep in shape, plug in my earphones 표현이 아주 자연스럽습니다.",
          fillers: ["Especially,", "Usually,"]
        }
      }
    },
    {
      id: "q-survey-park-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 공원/걷기",
      questionOrderHint: "Q2~Q7",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a memorable experience you had at a park recently. What happened and how did you feel?",
      koreanSummary: "최근 공원에서 겪었던 기억에 남는 경험에 대해 말해 주세요. 무슨 일이 있었고 기분이 어땠나요?",
      listenKeywords: ["memorable experience", "park", "recently"],
      tenseAlert: "과거 시제 필수! (saw, took, sat, felt)",
      panicEscape: "Last weekend, I went to the park around sunset, saw a beautiful sky, and saw a street musician playing guitar.",
      panicEscapeKo: "지난 주말 해 질 녘에 공원에 갔다가 아름다운 노을과 기타를 치는 거리 악사를 보았어요.",
      storyRecyclingTip: "공원에서 버스킹(street performance)을 보거나 예쁜 노을을 본 기억은 언제든 써먹기 좋습니다.",
      keyVocab: [
        { word: "sunset", pron: "선셋", meaning: "해 질 녘, 노을" },
        { word: "busking / street performance", pron: "버스킹 / 스트릿 퍼포먼스", meaning: "거리 공연" },
        { word: "cheer up", pron: "치어 업", meaning: "기운을 북돋우다" }
      ],
      universalPattern: {
        im2: {
          text: "Last Sunday evening, I went to the park because I was feeling a little tired. While I was walking, I saw a small street performance near the lake. A young singer was playing acoustic guitar and singing popular songs. Many people stopped to listen and clapped together. I sat on a bench, enjoyed the warm sunset, and felt completely cheered up!",
          koreanTranslation: "지난 일요일 저녁에 조금 피곤한 기분이 들어서 공원에 갔어요. 걷고 있는데 호수 근처에서 작은 거리 공연을 보았어요. 한 젊은 가수가 어쿠스틱 기타를 치며 인기곡을 부르고 있었어요. 많은 사람들이 멈춰 서서 듣고 함께 박수를 쳤어요. 저도 벤치에 앉아 따뜻한 노을을 감상하면서 기분이 완전히 좋아졌어요!",
          koreanTip: "피곤해서 공원 방문 → 거리 공연 발견 → 벤치에서 노을 감상 → 기분 전환 순서입니다.",
          fillers: ["Last Sunday,", "While I was walking,"]
        },
        im3_ih: {
          text: "Just a couple of weeks ago, I had a really heartwarming moment at my neighborhood park. I went for an evening walk after a stressful week of {{statusRole}}. Suddenly, I heard live acoustic music coming from the main plaza—a local band was busking under the sunset! Listening to their soothing songs while watching the pink sky made me forget all my worries. It felt like a scene from a movie!",
          koreanTranslation: "딱 몇 주 전에 동네 공원에서 정말 마음이 따뜻해지는 순간을 경험했어요. {{statusRoleKo}} 때문에 스트레스받은 한 주를 보내고 저녁 산책을 나갔거든요. 그런데 갑자기 중앙 광장에서 라이브 어쿠스틱 음악이 들리는 거예요—한 인디 밴드가 노을 아래에서 버스킹을 하고 있었어요! 분홍빛 하늘을 보며 잔잔한 노래를 들으니 모든 걱정이 사라졌어요. 영화 속 한 장면 같았어요!",
          koreanTip: "heartwarming moment, soothing songs, scene from a movie 표현을 쓰세요.",
          fillers: ["Just a couple of weeks ago,", "Suddenly,"]
        }
      }
    },

    // (5) 해변/하이킹 (3문항)
    {
      id: "q-survey-beach-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 해변/하이킹",
      questionOrderHint: "Q5~Q10",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You selected going to the beach or hiking in the survey. Describe a beach or mountain you like to visit. What does it look like?",
      koreanSummary: "해변 가기나 하이킹을 선택하셨네요. 자주 가거나 좋아하는 해변(또는 산)의 모습을 묘사해 주세요.",
      listenKeywords: ["beach", "hiking", "describe"],
      tenseAlert: "현재 시제 (부산 해운대 해변으로 고정하면 국내여행과 100% 호환!)",
      panicEscape: "My favorite beach is Haeundae Beach in Busan. It has soft white sand, clear blue water, and tall buildings behind it.",
      panicEscapeKo: "제가 가장 좋아하는 해변은 부산 해운대 해변이에요. 부드러운 백사장과 맑은 푸른 바다, 그리고 뒤편의 높은 건물들이 어우러져 있어요.",
      storyRecyclingTip: "해변은 무조건 '부산 해운대(Haeundae Beach)'로 고정해 국내여행·호텔·지형 질문까지 한 번에 해결하세요!",
      keyVocab: [
        { word: "soft sand", pron: "소프트 샌드", meaning: "부드러운 모래" },
        { word: "crashing waves", pron: "크래싱 웨이브즈", meaning: "부서지는 파도" },
        { word: "horizon", pron: "호라이즌", meaning: "수평선, 지평선" }
      ],
      universalPattern: {
        im2: {
          text: "My favorite beach to visit is Haeundae Beach in Busan. It is famous for its long, wide sandy beach and clear blue ocean. Behind the beach, there are tall modern buildings and lots of nice cafes. In the evening, the city lights shine on the water, and listening to the waves makes me feel super relaxed.",
          koreanTranslation: "제가 가장 좋아하는 해변은 부산의 해운대 해변이에요. 길고 넓은 백사장과 맑고 푸른 바다로 유명해요. 해변 뒤편에는 높은 현대식 건물들과 예쁜 카페들이 아주 많아요. 저녁이 되면 도시 불빛이 바다 위에 반짝이고, 파도 소리를 들으면 마음이 정말 편안해져요.",
          koreanTip: "해운대 백사장 + 푸른 바다 + 뒤편 카페/건물 + 야경과 파도 소리 4가지만 묘사하세요.",
          fillers: ["In the evening,", "Especially,"]
        },
        im3_ih: {
          text: "If I had to pick my favorite beach, it would definitely be Haeundae Beach in Busan. What makes it unique is the dramatic contrast between the endless blue ocean and the modern city skyline right behind it. The sand is soft and clean, and there's a lively boardwalk lined with trendy cafes and restaurants. Watching the sunrise over the horizon there is truly unforgettable.",
          koreanTranslation: "가장 좋아하는 해변을 하나 꼽으라면 단연 부산의 해운대 해변이에요. 이곳이 특별한 이유는 끝없는 푸른 바다와 바로 뒤편에 있는 현대적인 도시 스카이라인의 극적인 대비 때문이에요. 모래가 부드럽고 깨끗하며, 트렌디한 카페와 식당들이 늘어선 활기찬 산책로도 있어요. 그곳 수평선 너머로 떠오르는 일출을 보는 건 정말 잊을 수 없어요.",
          koreanTip: "dramatic contrast, skyline, boardwalk 표현이 묘사 점수를 크게 올려줍니다.",
          fillers: ["If I had to pick,", "What makes it unique is"]
        }
      }
    },
    {
      id: "q-survey-beach-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 해변/하이킹",
      questionOrderHint: "Q5~Q10",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "What do you usually do when you go to the beach? Do you prefer swimming or just relaxing on the sand?",
      koreanSummary: "해변에 가면 보통 무엇을 하나요? 수영을 하나요, 아니면 모래사장에서 쉬는 걸 선호하나요?",
      listenKeywords: ["usually do", "beach", "prefer"],
      tenseAlert: "현재 시제 (수영보다 산책+사진+해산물/커피)",
      panicEscape: "When I go to the beach, I prefer walking along the shore, taking photos, and drinking iced coffee rather than swimming.",
      panicEscapeKo: "해변에 가면 수영하기보다는 해변을 따라 걷고, 사진을 찍고, 아이스 커피를 마시는 걸 더 좋아해요.",
      storyRecyclingTip: "물놀이/수영 어휘가 어렵다면 '걷기 + 사진 찍기 + 카페' 루틴으로 통일하세요.",
      keyVocab: [
        { word: "along the shore", pron: "얼롱 더 쇼어", meaning: "해안가를 따라" },
        { word: "barefoot", pron: "베어풋", meaning: "맨발로" },
        { word: "dip my feet", pron: "딥 마이 핏", meaning: "발을 담그다" }
      ],
      universalPattern: {
        im2: {
          text: "When I visit the beach, I prefer relaxing and walking along the water rather than swimming. Usually, I take off my shoes, walk barefoot on the cool sand, and dip my feet in the ocean. I also take lots of pretty photos with my friends. Afterward, we always visit an ocean-view cafe and eat delicious seafood.",
          koreanTranslation: "해변에 갈 때 저는 수영하기보다는 쉬면서 물가를 따라 걷는 걸 선호해요. 보통 신발을 벗고 시원한 모래 위를 맨발로 걸으며 바다에 발을 담가요. 친구들과 예쁜 사진도 많이 찍어요. 그런 다음에는 항상 오션뷰 카페에 가고 맛있는 해산물을 먹어요.",
          koreanTip: "신발 벗고 발 담그기(dip my feet) + 사진 + 오션뷰 카페로 쉽게 말하세요.",
          fillers: ["Usually,", "Afterward,"]
        },
        im3_ih: {
          text: "Honestly, I'm not much of a swimmer, so I prefer soaking up the atmosphere rather than getting into deep water. Whenever I go to the beach, I love strolling barefoot along the shoreline and listening to the crashing waves. Sometimes I bring a picnic mat, read a book, or listen to music while enjoying the ocean breeze. Ending the day with fresh seafood by the beach is my favorite routine!",
          koreanTranslation: "솔직히 저는 수영을 잘하는 편이 아니라서 깊은 물에 들어가기보다는 분위기를 만끽하는 걸 선호해요. 해변에 갈 때마다 해안선을 따라 맨발로 거닐며 부서지는 파도 소리를 듣는 걸 좋아해요. 가끔은 피크닉 매트를 가져가서 바닷바람을 맞으며 책을 읽거나 음악을 들어요. 해변가에서 신선한 해산물로 하루를 마무리하는 게 제가 가장 좋아하는 루틴이에요!",
          koreanTip: "not much of a swimmer, soaking up the atmosphere 표현이 매우 자연스럽습니다.",
          fillers: ["Honestly,", "Whenever I go,"]
        }
      }
    },
    {
      id: "q-survey-beach-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 해변/하이킹",
      questionOrderHint: "Q5~Q10",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a memorable trip to the beach or mountains you took in the past. What happened?",
      koreanSummary: "과거에 해변이나 산으로 갔던 기억에 남는 여행에 대해 말해 주세요. 무슨 일이 있었나요?",
      listenKeywords: ["memorable", "beach", "past"],
      tenseAlert: "과거 시제 필수! (went, saw, rained, stayed)",
      panicEscape: "Last summer, I went to Busan beach with my friend. It rained unexpectedly, so we watched the ocean from a cozy cafe.",
      panicEscapeKo: "작년 여름 친구와 부산 해변에 갔어요. 뜻밖에 비가 와서 아늑한 카페에서 바다를 바라보았어요.",
      storyRecyclingTip: "국내여행(부산) 과거 경험과 100% 동일한 스토리를 재활용하세요!",
      keyVocab: [
        { word: "rainstorm", pron: "레인스톰", meaning: "폭우, 비바람" },
        { word: "ocean-view", pron: "오션 뷰", meaning: "바다 전망의" },
        { word: "bummed out", pron: "범드 아웃", meaning: "실망한, 우울한" }
      ],
      universalPattern: {
        im2: {
          text: "Last summer, I went to Haeundae Beach in Busan with my best friend. We planned to walk on the beach all afternoon, but suddenly it started raining heavily! At first, we were disappointed. However, we found a famous ocean-view cafe nearby. Watching the rain fall on the ocean while drinking warm coffee turned out to be an unforgettable memory!",
          koreanTranslation: "작년 여름 가장 친한 친구와 부산 해운대 해변에 갔어요. 오후 내내 해변을 걸을 계획이었는데 갑자기 비가 엄청 쏟아졌어요! 처음엔 실망했죠. 하지만 근처에서 유명한 오션뷰 카페를 찾았어요. 따뜻한 커피를 마시면서 바다 위로 떨어지는 빗방울을 본 게 잊을 수 없는 추억이 되었어요!",
          koreanTip: "비 오는 해변 → 실망 → 오션뷰 카페 발견 → 멋진 추억 전개입니다.",
          fillers: ["At first,", "However,"]
        },
        im3_ih: {
          text: "I'll never forget my trip to Busan beach last summer. My friend and I had planned a whole sunny afternoon by the shore, but out of nowhere, a sudden rainstorm hit. We were pretty bummed out at first, so we ducked into a stylish ocean-view cafe. Watching the dramatic waves crash against the shore with hot coffee and great music ended up being the highlight of our trip!",
          koreanTranslation: "작년 여름 부산 해변 여행을 절대 잊지 못할 거예요. 친구랑 화창한 오후를 바닷가에서 보낼 계획이었는데, 갑자기 폭우가 쏟아졌거든요. 처음엔 꽤 실망해서 세련된 오션뷰 카페로 피신했어요. 따뜻한 커피와 좋은 음악을 들으며 해안에 부서지는 역동적인 파도를 지켜본 게 여행의 하이라이트가 되었어요!",
          koreanTip: "ducked into(피신하다), dramatic waves 표현을 활용하세요.",
          fillers: ["I'll never forget", "Out of nowhere,"]
        }
      }
    },

    // (6) 음악 감상 (3문항)
    {
      id: "q-survey-music-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 음악 감상",
      questionOrderHint: "Q5~Q10",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You indicated in the survey that you like listening to music. What kind of music do you like, and who is your favorite singer?",
      koreanSummary: "음악 감상을 좋아한다고 하셨네요. 어떤 장르의 음악을 좋아하고, 가장 좋아하는 가수는 누구인가요?",
      listenKeywords: ["listening to music", "what kind", "favorite singer"],
      tenseAlert: "현재 시제 (좋아하는 장르 1~2개 + 가수 + 이유)",
      panicEscape: "I love listening to pop and acoustic R&B music because the melodies are smooth and help me relax.",
      panicEscapeKo: "저는 팝과 어쿠스틱 R&B 음악 듣는 걸 좋아해요. 멜로디가 부드럽고 마음을 편하게 해 주거든요.",
      storyRecyclingTip: "좋아하는 음악은 '어쿠스틱 팝 / K-pop 발라드'로 고정하면 카페, 산책, 출퇴근 어디에나 어울립니다.",
      keyVocab: [
        { word: "soothing", pron: "수딩", meaning: "마음을 진정시키는, 편안한" },
        { word: "lyrics", pron: "리릭스", meaning: "노래 가사" },
        { word: "lift my mood", pron: "리프트 마이 무드", meaning: "기분을 띄우다" }
      ],
      universalPattern: {
        im2: {
          text: "I really love listening to music every day. My favorite genres are K-pop and soft acoustic pop. I like K-pop when I need energy in the morning, and I listen to soft pop at night to relax. My favorite singer is IU because her voice is so sweet and clear, and her lyrics are very meaningful.",
          koreanTranslation: "저는 매일 음악 듣는 걸 정말 좋아해요. 가장 좋아하는 장르는 케이팝과 부드러운 어쿠스틱 팝이에요. 아침에 에너지가 필요할 때는 케이팝을 듣고, 밤에 쉴 때는 잔잔한 팝을 들어요. 가장 좋아하는 가수는 아이유인데, 목소리가 정말 감미롭고 맑으며 가사도 무척 의미가 깊거든요.",
          koreanTip: "아침(에너지 K-pop) / 밤(휴식 잔잔한 팝) + 최애 가수(IU) 이유로 구성하세요.",
          fillers: ["When I need energy,", "My favorite singer is"]
        },
        im3_ih: {
          text: "To be honest, music is a huge part of my daily life. I'm especially fond of indie pop and R&B because the melodies are so soothing and help lift my mood after {{statusRole}}. My absolute favorite artist is IU—her voice has a unique warmth, and her lyrics always feel like comforting stories. Whether I'm happy or stressed, her songs always hit the spot.",
          koreanTranslation: "솔직히 음악은 제 일상의 아주 큰 부분이에요. 특히 인디 팝과 R&B를 좋아하는데, 멜로디가 정말 편안해서 {{statusRoleKo}} 후에 기분을 끌어올려 주거든요. 제가 가장 좋아하는 아티스트는 아이유인데, 목소리에 특유의 따뜻함이 있고 가사가 항상 위로가 되는 이야기처럼 느껴져요. 기쁠 때나 스트레스받을 때나 그녀의 노래는 언제나 딱이에요.",
          koreanTip: "fond of, soothing, hit the spot 표현이 IH 감점을 막아줍니다.",
          fillers: ["To be honest,", "Whether I'm happy or stressed,"]
        }
      }
    },
    {
      id: "q-survey-music-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 음악 감상",
      questionOrderHint: "Q5~Q10",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "When and where do you usually listen to music? What device do you use to listen to music?",
      koreanSummary: "언제, 어디서 주로 음악을 듣나요? 음악을 들을 때 어떤 기기를 사용하나요?",
      listenKeywords: ["when and where", "listen to music", "device"],
      tenseAlert: "현재 시제 (스마트폰+무선 이어폰, 출퇴근/산책/집안일)",
      panicEscape: "I usually listen to music on my smartphone using wireless earphones while commuting, walking, or doing chores.",
      panicEscapeKo: "저는 보통 출퇴근하거나 산책하거나 집안일을 할 때 무선 이어폰을 낀 스마트폰으로 음악을 들어요.",
      storyRecyclingTip: "가전제품(스마트폰/이어폰), 대중교통, 집안일 질문과 완벽하게 겹치는 만능 답변입니다.",
      keyVocab: [
        { word: "wireless earphones", pron: "와이어리스 이어폰즈", meaning: "무선 이어폰" },
        { word: "streaming app", pron: "스트리밍 앱", meaning: "스트리밍 앱" },
        { word: "noise-canceling", pron: "노이즈 캔슬링", meaning: "소음 차단(노이즈 캔슬링)" }
      ],
      universalPattern: {
        im2: {
          text: "I listen to music almost all day using my smartphone and wireless earphones. Usually, I use a music streaming app like Melon or YouTube Music. I listen to music on the subway on my way to {{statusPlace}}, while doing chores at {{livingHome}}, and before going to sleep. Music always makes boring routines much more enjoyable!",
          koreanTranslation: "저는 스마트폰과 무선 이어폰을 사용해서 거의 하루 종일 음악을 들어요. 보통 멜론이나 유튜브 뮤직 같은 음악 스트리밍 앱을 써요. {{statusPlaceKo}}에 가는 지하철 안에서, {{livingHomeKo}}에서 집안일을 할 때, 그리고 잠자리에 들기 전에 음악을 들어요. 음악은 항상 지루한 일상을 훨씬 더 즐겁게 만들어 줘요!",
          koreanTip: "기기(스마트폰+무선이어폰) → 앱 → 듣는 시간대 3가지(지하철/집안일/자기 전) 순서입니다.",
          fillers: ["Usually,", "Before going to sleep,"]
        },
        im3_ih: {
          text: "Honestly, I have music playing in the background for most of my day. I rely on a music streaming app on my smartphone paired with noise-canceling wireless earphones. During my commute to {{statusPlace}}, it blocks out the crowd noise and creates my own little world. At {{livingHome}}, I also play chill playlists on a Bluetooth speaker while cleaning or resting.",
          koreanTranslation: "솔직히 하루 대부분 동안 음악을 틀어놓고 지내요. 스마트폰의 음악 스트리밍 앱과 노이즈 캔슬링 무선 이어폰을 주로 사용해요. {{statusPlaceKo}}에 오가는 길에는 주변 소음을 차단해 주고 저만의 작은 세상을 만들어 주거든요. {{livingHomeKo}}에서는 청소하거나 쉴 때 블루투스 스피커로 잔잔한 플레이리스트를 틀기도 해요.",
          koreanTip: "noise-canceling, blocks out the crowd noise 표현이 매우 세련됩니다.",
          fillers: ["Honestly,", "During my commute,"]
        }
      }
    },
    {
      id: "q-survey-music-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 음악 감상",
      questionOrderHint: "Q5~Q10",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a time when music helped you through a difficult moment, or how your taste in music has changed over time.",
      koreanSummary: "음악이 힘든 순간을 이겨내는 데 도움이 되었던 경험이나, 시간이 지나며 음악 취향이 어떻게 변했는지 말해 주세요.",
      listenKeywords: ["music helped", "taste in music", "changed"],
      tenseAlert: "과거 시제 (used to listen to ~ / helped me when ~)",
      panicEscape: "When I was stressed out last year, listening to comforting songs helped me calm down and feel hopeful again.",
      panicEscapeKo: "작년에 스트레스를 많이 받았을 때, 위로가 되는 노래를 들으면서 마음을 진정시키고 다시 힘을 냈어요.",
      storyRecyclingTip: "힘들었던 시기 + 위로가 된 노래 + 취향 변화(아이돌 댄스곡 → 잔잔한 어쿠스틱)로 말하세요.",
      keyVocab: [
        { word: "taste in music", pron: "테이스트 인 뮤직", meaning: "음악 취향" },
        { word: "comforting", pron: "컴퍼팅", meaning: "위로가 되는" },
        { word: "lyrics", pron: "리릭스", meaning: "가사" }
      ],
      universalPattern: {
        im2: {
          text: "My taste in music has changed a lot as I grew up. When I was a teenager, I used to listen to loud, fast dance songs. However, nowadays I prefer calm, comforting songs with good lyrics. Last year, when I was really stressed from {{statusRole}}, I listened to a warm ballad every night. It really comforted me and gave me strength!",
          koreanTranslation: "제가 자라면서 음악 취향이 많이 변했어요. 10대 때는 시끄럽고 빠른 댄스곡을 주로 듣곤 했어요. 하지만 요즘은 가사가 좋은 잔잔하고 위로가 되는 노래를 더 좋아해요. 작년에 {{statusRoleKo}} 때문에 정말 스트레스받았을 때 매일 밤 따뜻한 발라드를 들었어요. 정말 큰 위로가 되었고 힘을 얻었어요!",
          koreanTip: "10대(빠른 댄스곡) vs 현재(잔잔한 발라드) + 작년 위로받은 경험 조합입니다.",
          fillers: ["When I was a teenager,", "However, nowadays"]
        },
        im3_ih: {
          text: "Actually, music played a huge role in helping me through a tough time last year. I was feeling overwhelmed with {{statusRole}} and couldn't sleep well. One night, I stumbled upon an acoustic song with deeply comforting lyrics. Listening to it on repeat helped me calm down and regain my confidence. Also, compared to my teens when I only liked upbeat pop, I've grown to appreciate meaningful lyrics much more.",
          koreanTranslation: "사실 작년에 힘든 시기를 이겨내는 데 음악이 엄청나게 큰 역할을 했어요. {{statusRoleKo}} 때문에 압박감을 많이 느껴서 잠을 잘 못 잤거든요. 어느 날 밤 우연히 정말 위로가 되는 가사의 어쿠스틱 곡을 발견했어요. 그 노래를 반복해서 들으면서 마음을 진정시키고 자신감을 되찾을 수 있었어요. 또 신나는 팝만 좋아하던 10대 시절과 비교해, 이제는 의미 있는 가사의 가치를 훨씬 더 잘 느끼게 되었어요.",
          koreanTip: "overwhelmed, stumbled upon, regain my confidence 표현이 IH에 딱 맞습니다.",
          fillers: ["Actually,", "Also, compared to"]
        }
      }
    },

    // (7) 국내·해외 여행 (3문항)
    {
      id: "q-survey-trip-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 국내/해외 여행",
      questionOrderHint: "Q8~Q10",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You indicated that you like domestic and international travel. What is your favorite place to travel, and what makes it special?",
      koreanSummary: "국내 및 해외 여행을 좋아한다고 하셨네요. 가장 좋아하는 여행지는 어디이고, 그곳이 특별한 이유는 무엇인가요?",
      listenKeywords: ["travel", "favorite place", "special"],
      tenseAlert: "현재 시제 (부산/제주도 중 1곳 고정 추천)",
      panicEscape: "My favorite travel destination in Korea is Busan because it has beautiful beaches, great food, and a vibrant atmosphere.",
      panicEscapeKo: "한국에서 제가 가장 좋아하는 여행지는 부산이에요. 아름다운 해변과 맛있는 음식, 그리고 활기찬 분위기가 있거든요.",
      storyRecyclingTip: "국내 여행지는 '부산(Busan)'으로 고정해 해변, 호텔, 맛집 질문까지 다 해결하세요.",
      keyVocab: [
        { word: "coastal city", pron: "코우스털 시티", meaning: "해안 도시" },
        { word: "weekend getaway", pron: "위켄드 겟어웨이", meaning: "주말 짧은 여행" },
        { word: "vibrant", pron: "바이브런트", meaning: "활기찬, 생동감 있는" }
      ],
      universalPattern: {
        im2: {
          text: "My favorite place to travel in Korea is Busan. It's a big coastal city in the south, and it takes about three hours by KTX train. What makes Busan special is its beautiful beaches and amazing seafood. You can see the blue ocean during the day and colorful city lights at night. It's always exciting to visit!",
          koreanTranslation: "한국에서 제가 가장 좋아하는 여행지는 부산이에요. 남쪽에 있는 큰 해안 도시인데 KTX 기차로 3시간 정도 걸려요. 부산이 특별한 이유는 아름다운 바다와 환상적인 해산물 때문이에요. 낮에는 푸른 바다를 보고 밤에는 화려한 도시 야경을 볼 수 있어요. 언제 가도 신나는 곳이에요!",
          koreanTip: "부산(Busan)으로 고정해 두고 KTX, 바다, 해산물, 야경 4개 키워드만 기억하세요.",
          fillers: ["Well,", "What makes it special is"]
        },
        im3_ih: {
          text: "Without a doubt, my favorite domestic destination is Busan. Located on the southeastern coast, it's easily accessible by high-speed train, which makes it perfect for a weekend getaway. What I love most about Busan is the unique blend of stunning ocean views and vibrant city life. You can walk along Haeundae Beach, explore cute hillside villages, and enjoy fresh seafood at night. It truly has something for everyone!",
          koreanTranslation: "의심할 여지 없이 제가 가장 좋아하는 국내 여행지는 부산이에요. 남동쪽 해안에 위치해 있고 고속열차로 쉽게 갈 수 있어서 주말 짧은 여행으로 딱이에요. 부산에서 가장 좋아하는 점은 멋진 바다 풍경과 활기찬 도시 생활의 독특한 조화예요. 해운대 해변을 걷고, 아기자기한 언덕 마을을 구경하고, 밤에는 신선한 해산물을 즐길 수 있죠. 정말 누구나 좋아할 만한 매력이 있어요!",
          koreanTip: "Without a doubt, weekend getaway, unique blend of ~ 표현이 IH 감점 없는 유창성을 만들어 줍니다.",
          fillers: ["Without a doubt,", "What I love most is"]
        }
      }
    },
    {
      id: "q-survey-trip-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 국내/해외 여행",
      questionOrderHint: "Q8~Q10",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "What do you usually do when you go on vacation or take a trip? Do you prefer relaxing or doing many activities?",
      koreanSummary: "휴가나 여행을 갈 때 보통 무엇을 하나요? 휴식형인가요, 활동형인가요?",
      listenKeywords: ["usually do", "vacation", "prefer"],
      tenseAlert: "현재 시제 (여행 스타일 + 음식 + 사진)",
      panicEscape: "When I go on vacation, I definitely prefer relaxing. I like to sleep in, visit nice cafes, and try local food.",
      panicEscapeKo: "휴가를 갈 때 저는 확실히 쉬는 걸 선호해요. 늦잠을 자고, 예쁜 카페에 가고, 현지 음식을 먹어보는 걸 좋아해요.",
      storyRecyclingTip: "여행 스타일은 무조건 '휴식 + 맛집 + 카페'로 통일하면 '집에서 보내는 휴가'와도 겹칩니다.",
      keyVocab: [
        { word: "tight schedule", pron: "타이트 스케줄", meaning: "빡빡한 일정" },
        { word: "soak in", pron: "소우크 인", meaning: "(분위기 등을) 흠뻑 느끼다" },
        { word: "take it easy", pron: "테이크 잇 이지", meaning: "여유를 갖고 쉬다" }
      ],
      universalPattern: {
        im2: {
          text: "When I go on vacation, I definitely prefer relaxing rather than having a tight schedule. Normally, I wake up late, eat a delicious brunch, and visit famous local cafes. In the afternoon, I like to walk around slowly and take pretty pictures. For me, eating good food and resting well is the best kind of trip.",
          koreanTranslation: "휴가를 갈 때 저는 빡빡한 일정을 잡기보다 무조건 쉬는 편을 선호해요. 보통 늦게 일어나서 맛있는 브런치를 먹고 유명한 동네 카페에 가요. 오후에는 천천히 걸어 다니며 예쁜 사진을 찍는 걸 좋아해요. 저에게는 맛있는 걸 먹고 푹 쉬는 게 최고의 여행이에요.",
          koreanTip: "빡빡한 일정보다 휴식 선호(prefer relaxing rather than having a tight schedule)로 통일하세요.",
          fillers: ["Normally,", "For me,"]
        },
        im3_ih: {
          text: "To be honest, I'm definitely a 'relax and recharge' type of traveler rather than someone who packs every hour with sightseeing. Whenever I take a vacation, I skip the early alarms, enjoy a slow morning, and spend time exploring local restaurants and cozy cafes. Instead of rushing from place to place, I like to soak in the local atmosphere and just take it easy.",
          koreanTranslation: "솔직히 저는 매시간 관광으로 꽉 채우는 사람보다는 확실히 '휴식과 재충전' 스타일의 여행자예요. 휴가를 갈 때마다 이른 아침 알람은 끄고 여유로운 아침을 즐기며, 현지 맛집과 아늑한 카페를 탐방해요. 여기저기 서둘러 돌아다니는 대신 현지 분위기를 흠뻑 느끼며 그냥 편하게 쉬는 걸 좋아해요.",
          koreanTip: "relax and recharge type, soak in the local atmosphere 같은 표현이 아주 자연스럽습니다.",
          fillers: ["To be honest,", "Whenever I take a vacation,"]
        }
      }
    },
    {
      id: "q-survey-trip-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 국내/해외 여행",
      questionOrderHint: "Q8~Q10",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a memorable trip you took in the past. Where did you go, and did anything unexpected happen?",
      koreanSummary: "과거에 다녀온 기억에 남는 여행에 대해 말해 주세요. 어디로 갔고 뜻밖의 일이 있었나요?",
      listenKeywords: ["memorable trip", "past", "unexpected"],
      tenseAlert: "과거 시제 필수! (rained, changed, found)",
      panicEscape: "Last summer, I went to Busan with my friend. Suddenly it rained heavily, so we went to a cozy cafe instead and had a great time.",
      panicEscapeKo: "작년 여름에 친구와 부산에 갔어요. 갑자기 비가 많이 와서 대신 아늑한 카페에 갔는데 정말 좋은 시간을 보냈어요.",
      storyRecyclingTip: "'비가 와서 실내 카페/맛집으로 계획 변경' 스토리는 날씨 돌발, 여행 돌발 어디서나 만능입니다!",
      keyVocab: [
        { word: "disappointed", pron: "디서포인티드", meaning: "실망한" },
        { word: "turned out to be", pron: "턴드 아웃 투 비", meaning: "결국 ~이 되다" },
        { word: "out of nowhere", pron: "아웃 오브 노웨어", meaning: "갑자기, 뜬금없이" }
      ],
      universalPattern: {
        im2: {
          text: "Last summer, I took a two-day trip to Busan with my best friend. On the first day, we planned to walk on the beach, but suddenly it started raining very hard! At first, we were disappointed. However, we found a famous ocean-view cafe nearby. We drank warm coffee, watched the rain, and chatted for hours. It turned out to be my best memory!",
          koreanTranslation: "작년 여름에 가장 친한 친구와 부산으로 1박 2일 여행을 갔어요. 첫날에 해변을 걸으려고 했는데 갑자기 비가 엄청나게 쏟아졌어요! 처음에는 실망했죠. 하지만 근처에서 유명한 오션뷰 카페를 찾았어요. 따뜻한 커피를 마시고 빗소리를 들으며 몇 시간 동안 수다를 떨었어요. 결국 제 최고의 추억이 되었어요!",
          koreanTip: "비 오는 날 → 실망 → 예쁜 오션뷰 카페 발견 → 오히려 좋은 추억(turned out to be) 전개입니다.",
          fillers: ["At first,", "However,"]
        },
        im3_ih: {
          text: "Speaking of trips, I'll never forget my trip to Busan last summer. My friend and I had planned a whole day at the beach, but out of nowhere, a heavy rainstorm hit the city. Honestly, we were pretty bummed out at first. Instead of staying in our hotel, we decided to visit a cozy ocean-view cafe we found online. Watching the waves with hot coffee and great music ended up being the most relaxing moment of the entire trip!",
          koreanTranslation: "여행 이야기가 나와서 말인데, 작년 여름 부산 여행을 절대 잊을 수 없어요. 친구랑 하루 종일 해변에서 놀 계획이었는데, 갑자기 폭우가 쏟아졌거든요. 솔직히 처음엔 꽤 실망했어요. 하지만 호텔에만 있는 대신 인터넷에서 찾은 아늑한 오션뷰 카페에 가기로 했어요. 따뜻한 커피와 좋은 음악을 들으며 파도를 바라본 게 여행 전체에서 가장 편안한 순간이 되었어요!",
          koreanTip: "out of nowhere, bummed out, ended up being 구문이 생생한 경험담을 완성해 줍니다.",
          fillers: ["Speaking of trips,", "Honestly,"]
        }
      }
    },

    // (8) 집에서 보내는 휴가 (3문항)
    {
      id: "q-survey-staycation-1",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 집에서 보내는 휴가",
      questionOrderHint: "Q8~Q10",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "You indicated that you enjoy spending your vacation at home. Why do you like staycations, and what do you like most about them?",
      koreanSummary: "집에서 보내는 휴가(스테이케이션)를 즐긴다고 하셨네요. 왜 집콕 휴가를 좋아하고, 가장 좋은 점은 무엇인가요?",
      listenKeywords: ["vacation at home", "why", "like most"],
      tenseAlert: "현재 시제 (장점 2가지: 비용·체력 절약 + 내 취미 마음껏)",
      panicEscape: "I love spending my vacation at {{livingHome}} because I can save money, avoid crowded places, and {{hobbyVerb}}.",
      panicEscapeKo: "저는 {{livingHomeKo}}에서 휴가를 보내는 게 좋아요. 돈도 아끼고 붐비는 곳도 피하면서 마음껏 {{hobbyVerbKo}}를 할 수 있거든요.",
      storyRecyclingTip: "집에서 보내는 휴가는 '집 묘사 + 내 취미(넷플릭스/음악) + 배달 음식' 3단 콤보로 끝납니다.",
      keyVocab: [
        { word: "staycation", pron: "스테이케이션", meaning: "집/근처에서 보내는 휴가" },
        { word: "crowded", pron: "크라우디드", meaning: "사람이 붐비는" },
        { word: "at my own pace", pron: "앳 마이 온 페이스", meaning: "내 속도대로, 여유롭게" }
      ],
      universalPattern: {
        im2: {
          text: "I really like spending my vacation at {{livingHome}} for two reasons. First, popular travel spots are always too crowded and expensive during the holiday season. Staying home saves me a lot of money and energy. Second, I can sleep as much as I want and enjoy {{hobbyPhrase}} all day long without worrying about time!",
          koreanTranslation: "저는 두 가지 이유 때문에 {{livingHomeKo}}에서 휴가를 보내는 걸 정말 좋아해요. 첫째, 휴가철에는 유명한 여행지들이 항상 너무 붐비고 비싸잖아요. 집에 있으면 돈과 체력을 많이 아낄 수 있어요. 둘째, 시간 걱정 없이 원하는 만큼 자고 하루 종일 {{hobbyPhraseKo}}을 즐길 수 있어요!",
          koreanTip: "이유 1(붐비지 않고 비용 절약) + 이유 2(늦잠+내 취미 만끽) 구조입니다.",
          fillers: ["First,", "Second,"]
        },
        im3_ih: {
          text: "To be honest, I'm a big fan of staycations at {{livingHome}}. After months of busy {{statusRole}}, the last thing I want is to deal with traffic jams and crowded tourist spots. Being at home allows me to truly recharge at my own pace. I can sleep in, order my favorite food, and spend hours enjoying {{hobbyPhrase}}. For me, that's the ultimate luxury!",
          koreanTranslation: "솔직히 저는 {{livingHomeKo}}에서 보내는 스테이케이션의 열렬한 팬이에요. 몇 달 동안 바쁜 {{statusRoleKo}}를 하고 나면 교통 체증이나 붐비는 관광지는 정말 피하고 싶거든요. 집에 있으면 제 페이스대로 진정한 재충전을 할 수 있어요. 늦잠을 자고, 좋아하는 음식을 배달시켜 먹고, 몇 시간씩 {{hobbyPhraseKo}}을 즐길 수 있죠. 저에게는 그게 최고의 호사예요!",
          koreanTip: "at my own pace, the ultimate luxury 표현이 IH 감점 없이 깔끔합니다.",
          fillers: ["To be honest,", "For me,"]
        }
      }
    },
    {
      id: "q-survey-staycation-2",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 집에서 보내는 휴가",
      questionOrderHint: "Q8~Q10",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "Walk me through a typical day when you spend your vacation at home. What do you do from morning to night?",
      koreanSummary: "집에서 휴가를 보낼 때 아침부터 밤까지 보통 하루를 어떻게 보내는지 말해 주세요.",
      listenKeywords: ["typical day", "vacation at home", "morning to night"],
      tenseAlert: "현재 시제 (아침 늦잠 → 점심 배달 → 오후 취미 → 밤 치맥/영화)",
      panicEscape: "When I stay home on vacation, I wake up late, order delivery food, and {{hobbyVerb}} all afternoon.",
      panicEscapeKo: "집에서 휴가를 보낼 때는 늦게 일어나서 배달 음식을 시켜 먹고, 오후 내내 {{hobbyVerbKo}}를 해요.",
      storyRecyclingTip: "아침/점심/오후/저녁 시간순으로 말하면 1분 채우기가 가장 쉽습니다.",
      keyVocab: [
        { word: "sleep in", pron: "슬립 인", meaning: "늦잠 자다" },
        { word: "binge-watch", pron: "빈지 워치", meaning: "(드라마 등을) 몰아보다" },
        { word: "delivery food", pron: "딜리버리 푸드", meaning: "배달 음식" }
      ],
      universalPattern: {
        im2: {
          text: "On a staycation day at {{livingHome}}, I turn off my alarm and sleep in until noon. For lunch, I order delicious delivery food like chicken or pasta. In the afternoon, I put on comfortable pajamas and {{hobbyVerb}} on my bed or sofa. At night, I watch fun YouTube videos and go to sleep whenever I feel sleepy. It's super relaxing!",
          koreanTranslation: "{{livingHomeKo}}에서 휴가를 보내는 날에는 알람을 끄고 정오까지 늦잠을 자요. 점심으로는 치킨이나 파스타 같은 맛있는 배달 음식을 시켜 먹어요. 오후에는 편한 잠옷을 입고 침대나 소파에서 {{hobbyVerbKo}}를 해요. 밤에는 재밌는 유튜브 영상을 보다가 졸릴 때 잠들어요. 정말 편안해요!",
          koreanTip: "알람 끄고 늦잠 → 배달 음식 → 오후 취미 → 밤 유튜브 순서로 말하세요.",
          fillers: ["For lunch,", "In the afternoon,"]
        },
        im3_ih: {
          text: "My staycation routine at {{livingHome}} is all about doing nothing stressful. I usually sleep in guilt-free until around 11 a.m. and make myself a slow brunch. In the afternoon, I dive into {{hobbyPhrase}} or binge-watch a trending Netflix series without checking the clock. For dinner, I order in my favorite comfort food and enjoy a cold drink. It's simple, cozy, and completely stress-free.",
          koreanTranslation: "{{livingHomeKo}}에서의 제 휴가 루틴은 스트레스받는 일을 전혀 하지 않는 거예요. 보통 오전 11시쯤까지 죄책감 없이 늦잠을 자고 여유롭게 브런치를 만들어 먹어요. 오후에는 시계도 보지 않고 {{hobbyPhraseKo}}에 빠지거나 인기 있는 넷플릭스 시리즈를 몰아봐요. 저녁에는 제가 좋아하는 소울 푸드를 배달시켜서 시원한 음료와 함께 즐겨요. 단순하고 아늑하며 스트레스가 전혀 없어요.",
          koreanTip: "guilt-free, dive into, comfort food 표현이 원어민스럽습니다.",
          fillers: ["Usually,", "In the afternoon,"]
        }
      }
    },
    {
      id: "q-survey-staycation-3",
      category: "survey",
      isRecommendedSurvey: true,
      topic: "서베이: 집에서 보내는 휴가",
      questionOrderHint: "Q8~Q10",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about the last time you spent a holiday or vacation at home. What did you do and was it enjoyable?",
      koreanSummary: "가장 최근에 집에서 휴일이나 휴가를 보냈던 경험에 대해 말해 주세요. 무엇을 했고 즐거웠나요?",
      listenKeywords: ["last time", "holiday at home", "enjoyable"],
      tenseAlert: "과거 시제 필수! (stayed, ordered, watched, recharged)",
      panicEscape: "Last holiday, I stayed at {{livingHome}}, ordered delicious food, and watched a whole drama series. It was so relaxing!",
      panicEscapeKo: "지난 연휴에 {{livingHomeKo}}에 있으면서 맛있는 음식을 시켜 먹고 드라마 한 편을 정주행했어요. 정말 편했어요!",
      storyRecyclingTip: "최근 연휴/주말에 집에서 쉰 스토리로 과거 시제 동사만 정확히 챙기세요.",
      keyVocab: [
        { word: "long weekend", pron: "롱 위켄드", meaning: "연휴(긴 주말)" },
        { word: "fully recharged", pron: "풀리 리차지드", meaning: "완전히 재충전된" },
        { word: "worth it", pron: "워스 잇", meaning: "가치가 있는" }
      ],
      universalPattern: {
        im2: {
          text: "During the last long weekend, I decided to stay at {{livingHome}} instead of traveling anywhere. I was very tired from {{statusRole}}, so I really needed rest. On Saturday, I slept late, ordered spicy tteokbokki, and watched a whole Netflix drama in one day! On Sunday, I cleaned my room a little and rested. By Monday, I felt totally recharged!",
          koreanTranslation: "지난 연휴 동안 저는 어디론가 여행 가는 대신 {{livingHomeKo}}에 있기로 했어요. {{statusRoleKo}} 때문에 너무 피곤해서 휴식이 꼭 필요했거든요. 토요일에는 늦게까지 자고 매콤한 떡볶이를 시켜 먹으면서 하루 만에 넷플릭스 드라마를 다 봤어요! 일요일에는 방을 조금 치우고 푹 쉬었어요. 월요일이 되자 완전히 재충전된 기분이 들었어요!",
          koreanTip: "지난 연휴 → 피곤해서 집콕 선택 → 떡볶이+드라마 정주행 → 재충전 완료 순서입니다.",
          fillers: ["During the last long weekend,", "By Monday,"]
        },
        im3_ih: {
          text: "Just last month, we had a three-day weekend, and I spent the entire time relaxing at {{livingHome}}. Since I had been exhausted from {{statusRole}}, I didn't make any plans at all. I cooked a nice meal, listened to my favorite music, and finished an entire season of a thriller show I'd been meaning to watch. Doing absolutely nothing for three days felt amazing and totally recharged my energy!",
          koreanTranslation: "바로 지난달에 3일 연휴가 있었는데, 저는 {{livingHomeKo}}에서 쉬면서 시간을 다 보냈어요. {{statusRoleKo}} 때문에 지쳐 있어서 아무 계획도 세우지 않았거든요. 맛있는 요리도 해 먹고, 좋아하는 음악도 듣고, 계속 보려고 했던 스릴러 드라마 시즌 하나를 통째로 다 봤어요. 3일 동안 아무것도 안 한 게 정말 환상적이었고 에너지가 완전히 충전되었어요!",
          koreanTip: "exhausted, I'd been meaning to watch 표현이 자연스럽습니다.",
          fillers: ["Just last month,", "Since I had been"]
        }
      }
    },

    // ================= 3. 돌발 TOP 12 + 최신 트렌드 (28문항) =================
    // (1) 재활용 (3문항)
    {
      id: "q-unexp-recycle-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 재활용",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "Now let's talk about recycling. How do people in your country recycle, and how do you handle garbage at your home?",
      koreanSummary: "이제 재활용에 대해 이야기해 봅시다. 한국의 재활용 방식과 본인이 집에서 쓰레기를 처리하는 방법을 말해 주세요.",
      listenKeywords: ["recycling", "garbage", "at your home"],
      tenseAlert: "현재 시제 (분리수거 종류: plastic, paper, cans)",
      panicEscape: "In Korea, recycling is very strict. At {{livingHome}}, I separate plastic, paper, and cans and throw them out on designated days.",
      panicEscapeKo: "한국은 재활용이 매우 엄격해요. {{livingHomeKo}}에서 플라스틱, 종이, 캔을 분리해서 정해진 날에 버려요.",
      storyRecyclingTip: "집/거주지(livingHome)와 연결해 플라스틱/종이/캔 분리수거 3단계만 말하면 됩니다.",
      keyVocab: [
        { word: "separate", pron: "세퍼레이트", meaning: "분리하다, 나누다" },
        { word: "designated day", pron: "데지그네이티드 데이", meaning: "지정된 날" },
        { word: "rinse out", pron: "린스 아웃", meaning: "물로 헹구어 내다" }
      ],
      universalPattern: {
        im2: {
          text: "In Korea, everyone has to recycle carefully. At {{livingHome}}, I separate my trash into plastic, paper, glass, and food waste. I wash the plastic containers first and put them into separate bags. Then, on the designated day of the week, I take them outside to the recycling area. It takes some effort, but it's good for the environment.",
          koreanTranslation: "한국에서는 모두가 꼼꼼하게 분리수거를 해야 해요. {{livingHomeKo}}에서 저는 쓰레기를 플라스틱, 종이, 유리, 음식물 쓰레기로 나눠요. 플라스틱 용기는 먼저 씻어서 따로 봉투에 담아요. 그런 다음 정해진 요일에 밖의 재활용 구역으로 내다 버려요. 손이 좀 가지만 환경에 좋잖아요.",
          koreanTip: "separate into(분류하다), wash first(씻다), designated day(지정된 날) 3개 단어만 기억하세요.",
          fillers: ["First,", "Then,"]
        },
        im3_ih: {
          text: "Actually, Korea has a very strict and well-organized recycling system. At {{livingHome}}, I always sort my garbage into different categories like plastics, cardboard, cans, and food waste. Before throwing away plastic bottles, I make sure to rinse them out and remove the labels. Usually, I take everything down to the recycling bins once or twice a week. Although it can be a bit of a hassle, I feel proud knowing it helps protect the environment.",
          koreanTranslation: "사실 한국은 매우 엄격하고 체계적인 재활용 시스템을 갖추고 있어요. {{livingHomeKo}}에서 저는 항상 쓰레기를 플라스틱, 종이 상자, 캔, 음식물 쓰레기 같은 항목별로 분류해요. 페트병을 버리기 전에는 꼭 물로 헹구고 라벨을 떼어내요. 보통 일주일에 한두 번 재활용품 수거함으로 다 가지고 내려가요. 조금 번거롭긴 하지만 환경 보호에 도움이 된다고 생각하면 뿌듯해요.",
          koreanTip: "rinse them out, remove the labels, a bit of a hassle 표현을 쓰면 돌발에서도 IH급 디테일이 나옵니다.",
          fillers: ["Actually,", "Although"]
        }
      }
    },
    {
      id: "q-unexp-recycle-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 재활용",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about the last time you had a problem or made a mistake while recycling. What happened?",
      koreanSummary: "가장 최근에 재활용을 하다가 겪었던 문제나 실수에 대해 말해 주세요. 무슨 일이 있었나요?",
      listenKeywords: ["last time", "mistake", "recycling"],
      tenseAlert: "과거 시제 필수! (forgot, mixed up, brought back)",
      panicEscape: "Actually, last month I accidentally put plastic in the general trash bag, so I had to sort it again.",
      panicEscapeKo: "사실 지난달에 실수로 플라스틱을 일반 쓰레기봉투에 넣어서 다시 분류해야 했어요.",
      storyRecyclingTip: "실수(잘못 버림) → 다시 분류함 → 그 뒤로 두 번 확인함 3단계 과거 스토리입니다.",
      keyVocab: [
        { word: "in a hurry", pron: "인 어 허리", meaning: "서둘러서, 급해서" },
        { word: "mix up", pron: "믹스 업", meaning: "착각하다, 혼동하다" },
        { word: "embarrassing", pron: "임배러싱", meaning: "민망한, 부끄러운" }
      ],
      universalPattern: {
        im2: {
          text: "Actually, I made a small mistake while recycling at {{livingHome}} last month. I was in a hurry, so I accidentally threw a dirty plastic bottle into the paper bin without washing it. Later, I noticed my mistake, took it out, rinsed it with water, and put it in the right plastic bin. Ever since then, I always check twice before throwing anything away!",
          koreanTranslation: "사실 지난달에 {{livingHomeKo}}에서 분리수거를 하다가 작은 실수를 했어요. 너무 급해서 실수로 더러운 페트병을 씻지도 않고 종이함에 버렸거든요. 나중에 실수를 알아채고 꺼내서 물로 헹군 뒤 맞는 플라스틱함에 넣었어요. 그 뒤로는 뭘 버리기 전에 항상 두 번 확인해요!",
          koreanTip: "급해서 잘못 버림 → 알아채고 꺼내서 씻어 다시 버림 → 교훈 순서입니다.",
          fillers: ["Actually,", "Ever since then,"]
        },
        im3_ih: {
          text: "You know, I actually had a funny incident with recycling a couple of months ago. One evening, I was so tired after {{statusRole}} that I mixed up the recycling days and carried all my bags outside on the wrong night. The next morning, my neighbor kindly told me about it, so I had to bring everything back to {{livingHome}}! It was a bit embarrassing, but I never forgot the schedule after that.",
          koreanTranslation: "있잖아요, 사실 두어 달 전에 분리수거 때문에 웃긴 일이 있었어요. 어느 날 저녁 {{statusRoleKo}} 후에 너무 피곤해서 배출 요일을 착각하고 잘못된 날 밤에 쓰레기 봉투를 다 들고 나갔어요. 다음 날 아침 이웃분이 친절하게 알려주셔서 {{livingHomeKo}}으로 다 다시 들고 들어와야 했어요! 좀 민망했지만 그 뒤로는 요일을 절대 안 잊어버려요.",
          koreanTip: "mixed up the recycling days, embarrassing 표현으로 자연스러운 에피소드를 만드세요.",
          fillers: ["You know,", "It was a bit embarrassing, but"]
        }
      }
    },
    {
      id: "q-unexp-recycle-3",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 재활용",
      questionOrderHint: "돌발 콤보",
      questionType: "comparison",
      questionTypeLabel: "과거 vs 현재 비교",
      evaQuestion: "How has recycling in your country changed compared to the past? Are there any new rules people have to follow now?",
      koreanSummary: "과거와 비교했을 때 한국의 재활용은 어떻게 변했나요? 요즘 지켜야 하는 새로운 규칙이 있나요?",
      listenKeywords: ["recycling", "changed", "new rules"],
      tenseAlert: "과거(used to) vs 현재(nowadays)",
      panicEscape: "In the past, recycling was simpler, but nowadays we have stricter rules like separating clear plastic bottles.",
      panicEscapeKo: "과거에는 재활용이 더 간단했지만, 요즘은 투명 페트병을 따로 분리하는 등 규칙이 더 엄격해졌어요.",
      storyRecyclingTip: "투명 페트병 분리배출(clear plastic bottles)과 일회용품 줄이기만 말하면 됩니다.",
      keyVocab: [
        { word: "strict", pron: "스트릭트", meaning: "엄격한" },
        { word: "peel off", pron: "필 오프", meaning: "(라벨·껍질을) 떼어내다" },
        { word: "single-use", pron: "싱글 유즈", meaning: "일회용의" }
      ],
      universalPattern: {
        im2: {
          text: "Recycling has become much stricter than in the past. Years ago, people used to throw all plastic into one bag. Nowadays, we have to remove labels from clear plastic bottles and separate them from colored plastic. Also, cafes use paper straws instead of plastic ones. It takes more time, but it's much better for nature.",
          koreanTranslation: "재활용이 과거보다 훨씬 엄격해졌어요. 몇 년 전에는 사람들이 모든 플라스틱을 한 봉투에 버리곤 했어요. 하지만 요즘은 투명 페트병에서 라벨을 제거하고 색깔 있는 플라스틱과 분리해야 해요. 또 카페에서는 플라스틱 빨대 대신 종이 빨대를 써요. 시간이 더 걸리지만 자연에는 훨씬 좋아요.",
          koreanTip: "한꺼번에 버림(used to) vs 라벨 제거·투명 페트병 분리(nowadays) 대비입니다.",
          fillers: ["Years ago,", "Nowadays,"]
        },
        im3_ih: {
          text: "There's definitely been a huge shift in how we recycle. Back in the day, people used to sort trash very loosely, and single-use plastics were everywhere. Nowadays, the rules are much more detailed—for instance, we have to peel off labels and separate clear PET bottles from other plastics. Even though it takes extra effort, I think everyone agrees it's necessary for the future.",
          koreanTranslation: "우리가 재활용하는 방식에 확실히 큰 변화가 있었어요. 예전에는 사람들이 쓰레기를 아주 느슨하게 분류했고 일회용 플라스틱이 어디에나 있었어요. 요즘은 규칙이 훨씬 세세해져서, 예를 들어 라벨을 떼어내고 투명 페트병을 다른 플라스틱과 분리해야 해요. 수고가 더 들긴 하지만 미래를 위해 꼭 필요하다고 다들 동의하는 것 같아요.",
          koreanTip: "peel off labels, clear PET bottles, extra effort 표현을 활용하세요.",
          fillers: ["Back in the day,", "Even though"]
        }
      }
    },

    // (2) 날씨·이상기후 (3문항)
    {
      id: "q-unexp-weather-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 날씨/이상기후",
      questionOrderHint: "돌발 콤보",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "Let's talk about the weather in your country. Describe the four seasons and tell me which season you like best and why.",
      koreanSummary: "한국의 날씨에 대해 이야기해 봅시다. 사계절을 묘사하고 가장 좋아하는 계절과 그 이유를 말해 주세요.",
      listenKeywords: ["weather", "four seasons", "like best"],
      tenseAlert: "현재 시제 (4계절 + 좋아하는 계절 이유)",
      panicEscape: "Korea has four distinct seasons. My favorite season is autumn because the weather is cool, and I love to {{hobbyVerb}}.",
      panicEscapeKo: "한국은 사계절이 뚜렷해요. 제가 가장 좋아하는 계절은 날씨가 선선한 가을이고, {{hobbyVerbKo}}를 정말 좋아해요.",
      storyRecyclingTip: "좋아하는 계절은 무조건 '가을(autumn)'로 고정하고, 취미 스토리를 그대로 붙이세요!",
      keyVocab: [
        { word: "distinct", pron: "디스팅크트", meaning: "뚜렷한, 분명한" },
        { word: "humid", pron: "휴미드", meaning: "습한" },
        { word: "breathtaking", pron: "브레스테이킹", meaning: "숨이 멎을 듯 아름다운" }
      ],
      universalPattern: {
        im2: {
          text: "Korea has four clear seasons: spring, summer, fall, and winter. Summer is very hot and humid, while winter is quite cold. My favorite season is definitely fall. The weather is cool and the sky is super clear. During fall, I love to {{hobbyVerb}} on weekends. It always makes me feel happy and peaceful.",
          koreanTranslation: "한국에는 봄, 여름, 가을, 겨울 사계절이 뚜렷해요. 여름은 매우 덥고 습한 반면 겨울은 꽤 추워요. 제가 가장 좋아하는 계절은 단연 가을이에요. 날씨가 선선하고 하늘이 정말 맑거든요. 가을에는 주말마다 {{hobbyVerbKo}}를 좋아해요. 언제나 행복하고 평화로운 기분이 들어요.",
          koreanTip: "4계절 언급 → 여름/겨울 한 줄 → 가을 최애 이유 + 내 취미 연결!",
          fillers: ["Definitely,", "During fall,"]
        },
        im3_ih: {
          text: "Well, Korea is famous for having four distinct seasons. Summers can get pretty scorching and humid, and winters are freezing cold. That's why my absolute favorite season is autumn. The temperature is just right—not too hot and not too cold—and the colorful autumn leaves look breathtaking. Whenever autumn arrives, I try to spend more time outdoors and {{hobbyVerb}} as much as possible.",
          koreanTranslation: "음, 한국은 사계절이 뚜렷하기로 유명해요. 여름은 무척 찌는 듯이 덥고 습하고, 겨울은 꽁꽁 얼 정도로 추워요. 그래서 제가 가장 좋아하는 계절은 단연 가을이에요. 너무 덥지도 춥지도 않게 기온이 딱 좋고, 알록달록한 단풍이 정말 숨 막히게 아름답거든요. 가을이 올 때마다 밖에서 시간을 더 많이 보내고 가능한 한 자주 {{hobbyVerbKo}}를 하려고 해요.",
          koreanTip: "scorching and humid, freezing cold, breathtaking 같은 형용사로 묘사 점수를 높이세요.",
          fillers: ["Well,", "That's why"]
        }
      }
    },
    {
      id: "q-unexp-weather-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 날씨/이상기후",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Have you ever experienced extreme weather or a sudden weather change recently? Tell me what happened and how you dealt with it.",
      koreanSummary: "최근에 이상기후나 갑작스러운 날씨 변화를 겪은 적이 있나요? 무슨 일이 있었고 어떻게 대처했는지 말해 주세요.",
      listenKeywords: ["extreme weather", "sudden", "dealt with"],
      tenseAlert: "과거 시제 필수! (hit, flooded, stayed inside, canceled)",
      panicEscape: "Last summer, there was a sudden heatwave and heavy rain in Seoul, so I stayed at {{livingHome}} and worked on my hobbies.",
      panicEscapeKo: "작년 여름 서울에 갑작스러운 폭염과 폭우가 있어서 {{livingHomeKo}}에 머물며 취미 생활을 했어요.",
      storyRecyclingTip: "최신 트렌드 기출! 폭염(heatwave)이나 기습 폭우(heavy downpour) 때문에 실내 카페나 집콕으로 바꾼 경험을 말하세요.",
      keyVocab: [
        { word: "extreme weather", pron: "익스트림 웨더", meaning: "이상기후, 극단적 날씨" },
        { word: "heatwave", pron: "히트웨이브", meaning: "폭염" },
        { word: "heavy downpour", pron: "헤비 다운포어", meaning: "기습 폭우" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, last summer Korea experienced crazy extreme weather. It was super hot because of a heatwave, and then suddenly a heavy downpour hit my city! On my way back to {{livingHome}} from {{statusPlace}}, I got completely wet even though I had an umbrella. As soon as I got home, I took a warm shower, turned on the air conditioner, and rested safely inside.",
          koreanTranslation: "네, 작년 여름 한국에 엄청난 이상기후가 있었어요. 폭염 때문에 너무 더웠는데 갑자기 도시에 폭우가 쏟아졌거든요! {{statusPlaceKo}}에서 {{livingHomeKo}}으로 돌아오는 길에 우산이 있었는데도 홀딱 젖었어요. 집에 오자마자 따뜻한 물로 샤워하고 에어컨을 켠 뒤 집 안에서 안전하게 쉬었어요.",
          koreanTip: "폭염+갑작스러운 폭우 → 비에 젖음 → 집에서 안전하게 휴식 순서입니다.",
          fillers: ["Yes,", "As soon as"]
        },
        im3_ih: {
          text: "Actually, just last summer I experienced a shocking weather event. Out of nowhere, a sudden heavy downpour hit Seoul right during evening rush hour, and some streets even flooded. I was stuck at {{statusPlace}} for an extra hour waiting for the rain to slow down. Eventually, I took the subway back to {{livingHome}} safely. It really made me realize how unpredictable extreme weather has become!",
          koreanTranslation: "사실 바로 작년 여름에 충격적인 날씨를 겪었어요. 퇴근 시간대에 갑자기 서울에 기습 폭우가 쏟아져서 일부 도로가 잠기기까지 했어요. 비가 잦아들기를 기다리느라 {{statusPlaceKo}}에 한 시간이나 더 갇혀 있었어요. 결국 지하철을 타고 {{livingHomeKo}}으로 무사히 돌아왔죠. 이상기후가 얼마나 예측 불가능해졌는지 실감했어요!",
          koreanTip: "rush hour, flooded, unpredictable 표현이 최신 기출 트렌드에 딱 맞습니다.",
          fillers: ["Actually,", "Eventually,"]
        }
      }
    },
    {
      id: "q-unexp-weather-3",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 날씨/이상기후",
      questionOrderHint: "돌발 콤보",
      questionType: "comparison",
      questionTypeLabel: "과거 vs 현재 비교",
      evaQuestion: "How has the weather in your country changed compared to when you were a child? What differences do you notice?",
      koreanSummary: "어렸을 때와 비교했을 때 한국의 날씨가 어떻게 변했나요? 어떤 차이가 느껴지나요?",
      listenKeywords: ["weather", "changed", "child"],
      tenseAlert: "과거(used to) vs 현재(nowadays) 이상기후 비교",
      panicEscape: "When I was young, spring and fall used to be long and mild, but nowadays summers are much hotter and longer.",
      panicEscapeKo: "제가 어렸을 때는 봄과 가을이 길고 온화했지만, 요즘은 여름이 훨씬 더 덥고 길어졌어요.",
      storyRecyclingTip: "봄/가을 실종 + 여름 폭염/기습 폭우 증가 = 모든 한국인이 공감하는 100% 만능 답변입니다.",
      keyVocab: [
        { word: "climate change", pron: "클라이밋 체인지", meaning: "기후 변화" },
        { word: "get shorter", pron: "겟 쇼터", meaning: "더 짧아지다" },
        { word: "unpredictable", pron: "언프리딕터블", meaning: "예측할 수 없는" }
      ],
      universalPattern: {
        im2: {
          text: "The weather in Korea has changed a lot since I was a child. Back then, spring and fall used to last for a long time, and the weather was mild. Nowadays, spring and fall feel very short, while summer has become extremely hot and long. Also, it rains heavily all at once because of climate change.",
          koreanTranslation: "어렸을 때와 비교하면 한국 날씨가 많이 변했어요. 그때는 봄과 가을이 오래 지속되고 날씨가 온화하곤 했어요. 하지만 요즘은 봄과 가을이 아주 짧게 느껴지고 여름은 극도로 덥고 길어졌어요. 또 기후 변화 때문에 비가 한꺼번에 많이 쏟아져요.",
          koreanTip: "예전(긴 봄·가을) vs 요즘(짧은 봄·가을 + 긴 폭염 여름) 대비가 가장 명확합니다.",
          fillers: ["Back then,", "Nowadays,"]
        },
        im3_ih: {
          text: "Honestly, the climate shift is super noticeable compared to my childhood. Ten years ago, we used to enjoy long, pleasant springs and autumns. Nowadays, however, those mild seasons seem to disappear in just a few weeks, and we jump straight into scorching summers or freezing winters. Plus, sudden heavy rainstorms have become much more frequent and unpredictable due to climate change.",
          koreanTranslation: "솔직히 어릴 때와 비교하면 기후 변화가 엄청나게 뚜렷해요. 10년 전에는 길고 쾌적한 봄과 가을을 즐기곤 했거든요. 하지만 요즘은 그 온화한 계절들이 몇 주 만에 사라지는 것 같고, 바로 찌는 듯한 여름이나 혹독한 겨울로 넘어가요. 게다가 기후 변화로 인해 갑작스러운 폭우가 훨씬 더 잦고 예측하기 어려워졌어요.",
          koreanTip: "climate shift, noticeable, jump straight into 표현을 활용하세요.",
          fillers: ["Honestly,", "Nowadays, however,"]
        }
      }
    },

    // (3) 지형/자연 (2문항)
    {
      id: "q-unexp-geo-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 지형/자연",
      questionOrderHint: "돌발 콤보",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "Please describe the geography of your country. Are there mountains, rivers, or oceans?",
      koreanSummary: "한국의 지형에 대해 묘사해 주세요. 산이나 강, 바다가 있나요?",
      listenKeywords: ["geography", "mountains", "rivers"],
      tenseAlert: "현재 시제 (한국은 산이 70%, 삼면이 바다, 한강)",
      panicEscape: "Korea has many mountains and is surrounded by the sea on three sides. Near {{livingHome}}, there is a nice river and a park.",
      panicEscapeKo: "한국은 산이 많고 삼면이 바다로 둘러싸여 있어요. {{livingHomeKo}} 근처에는 산책하기 좋은 강과 공원이 있어요.",
      storyRecyclingTip: "지형 문제가 나오면 '산 70% + 삼면이 바다 + 한강 산책'으로 공원 스토리와 연결하세요.",
      keyVocab: [
        { word: "peninsula", pron: "페닌슐라", meaning: "반도" },
        { word: "surrounded by", pron: "서라운디드 바이", meaning: "~로 둘러싸인" },
        { word: "mountainous", pron: "마운티너스", meaning: "산이 많은" }
      ],
      universalPattern: {
        im2: {
          text: "Korea is a small peninsula surrounded by the ocean on three sides. Also, about 70 percent of the country is covered with mountains! Near {{livingHome}}, there is a nice river and a green park. On weekends, many people go hiking in the mountains or walk along the river. I also like to go there and {{hobbyVerb}}.",
          koreanTranslation: "한국은 삼면이 바다로 둘러싸인 작은 반도예요. 또한 국토의 약 70%가 산으로 덮여 있어요! {{livingHomeKo}} 근처에는 멋진 강과 푸른 공원이 있어요. 주말에는 많은 사람들이 산에 등산을 가거나 강변을 따라 걸어요. 저도 거기에 가서 {{hobbyVerbKo}}를 좋아해요.",
          koreanTip: "peninsula(반도), three sides(삼면), 70% mountains 3개 키워드만 알면 지형 돌발은 끝입니다.",
          fillers: ["Also,", "On weekends,"]
        },
        im3_ih: {
          text: "To describe Korea's geography simply, it's a peninsula surrounded by the sea on three sides, and roughly 70 percent of the land is mountainous. Even in big cities like Seoul, you can easily see mountains and the wide Han River running through the center. Near {{livingHome}}, there are lovely walking trails along the river, so I often go there to get some fresh air and {{hobbyVerb}}.",
          koreanTranslation: "한국의 지형을 간단히 설명하자면, 삼면이 바다로 둘러싸인 반도이고 땅의 약 70%가 산지예요. 서울 같은 대도시에서도 산과 한가운데를 가로지르는 넓은 한강을 쉽게 볼 수 있어요. {{livingHomeKo}} 근처에는 강을 따라 예쁜 산책로가 있어서, 맑은 공기를 마시고 {{hobbyVerbKo}}를 하러 자주 가요.",
          koreanTip: "mountainous, running through the center, walking trails 어휘로 자연스럽게 묘사하세요.",
          fillers: ["To describe it simply,", "Even in big cities,"]
        }
      }
    },
    {
      id: "q-unexp-geo-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 지형/자연",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a memorable place in nature you visited in your country, such as a mountain, river, or island. What did you do there?",
      koreanSummary: "한국에서 방문했던 산, 강, 섬 같은 기억에 남는 자연 명소에 대해 말해 주세요. 그곳에서 무엇을 했나요?",
      listenKeywords: ["nature", "visited", "mountain or island"],
      tenseAlert: "과거 시제 필수! (visited, hiked, saw, felt)",
      panicEscape: "Last autumn, I visited Namsan Mountain in Seoul. I walked up the trail, saw the colorful leaves, and enjoyed the city view.",
      panicEscapeKo: "작년 가을에 서울 남산에 갔어요. 산책로를 따라 올라가면서 알록달록한 단풍과 멋진 도시 전망을 즐겼어요.",
      storyRecyclingTip: "거창한 등산 대신 '남산/제주도/한강 공원' 중 하나를 골라 산책+풍경 감상으로 풀면 쉽습니다.",
      keyVocab: [
        { word: "panoramic view", pron: "패너래믹 뷰", meaning: "탁 트인 전경" },
        { word: "fresh air", pron: "프레시 에어", meaning: "신선한 공기" },
        { word: "peaceful", pron: "피스풀", meaning: "평화로운" }
      ],
      universalPattern: {
        im2: {
          text: "Last autumn, I visited Jeju Island with my close friend. It is a famous volcanic island in southern Korea. We walked along a coastal trail, breathed fresh ocean air, and saw green hills and blue water everywhere. In the evening, we watched a gorgeous sunset over the sea. It was so peaceful and unforgettable!",
          koreanTranslation: "작년 가을에 친한 친구와 제주도에 갔어요. 한국 남쪽에 있는 유명한 화산섬이에요. 해안 산책로를 따라 걸으며 신선한 바닷공기를 마시고, 사방의 푸른 언덕과 파란 바다를 보았어요. 저녁에는 바다 너머로 지는 멋진 노을을 감상했어요. 정말 평화롭고 잊을 수 없었어요!",
          koreanTip: "제주도(화산섬) → 해안 산책로 → 신선한 공기 → 바다 노을 순서로 말하세요.",
          fillers: ["Last autumn,", "In the evening,"]
        },
        im3_ih: {
          text: "One natural spot I'll never forget is Jeju Island, which I visited last fall. Known for its unique volcanic landscapes, it has both beautiful mountains and crystal-clear beaches. My friend and I hiked up a small volcanic hill called Oreum, and the panoramic view from the top literally took my breath away. Spending time in untouched nature helped me completely recharge from {{statusRole}}.",
          koreanTranslation: "제가 절대 잊지 못할 자연 명소는 작년 가을에 다녀온 제주도예요. 독특한 화산 지형으로 유명한데 아름다운 산과 수정처럼 맑은 바다가 모두 있어요. 친구와 오름이라는 작은 화산 언덕에 올라갔는데 정상에서 본 탁 트인 전경이 정말 숨이 멎을 듯 멋졌어요. 손대지 않은 자연 속에서 시간을 보내며 {{statusRoleKo}}의 피로를 완전히 풀 수 있었어요.",
          koreanTip: "volcanic landscapes, panoramic view, took my breath away 표현이 IH 수준입니다.",
          fillers: ["One natural spot", "Literally,"]
        }
      }
    },

    // (4) 교통 (2문항)
    {
      id: "q-unexp-trans-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 교통",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "How do you usually get around? Tell me about the public transportation system in your city.",
      koreanSummary: "평소 이동 수단과 도시의 대중교통 시스템에 대해 말해 주세요.",
      listenKeywords: ["get around", "public transportation"],
      tenseAlert: "현재 시제 (지하철/버스 장점: 빠르고 저렴하고 깨끗)",
      panicEscape: "I usually take the subway or bus. Public transportation in Korea is super fast, clean, and convenient.",
      panicEscapeKo: "저는 보통 지하철이나 버스를 타요. 한국의 대중교통은 정말 빠르고, 깨끗하고, 편리해요.",
      storyRecyclingTip: "지하철 타면서 '음악 듣기 / 넷플릭스 보기'를 한다고 말하면 취미와 100% 연결됩니다.",
      keyVocab: [
        { word: "public transportation", pron: "퍼블릭 트랜스포테이션", meaning: "대중교통" },
        { word: "transfer system", pron: "트랜스퍼 시스템", meaning: "환승 제도" },
        { word: "punctual", pron: "펑추얼", meaning: "시간을 정확히 지키는" }
      ],
      universalPattern: {
        im2: {
          text: "I usually use public transportation, especially the subway and buses, when I go to {{statusPlace}}. The system in my city is very clean, fast, and cheap. Plus, there is a convenient transfer system, so I can switch from the bus to the subway easily. While riding the subway, I usually listen to music or watch videos on my phone.",
          koreanTranslation: "저는 {{statusPlaceKo}}에 갈 때 보통 대중교통, 특히 지하철과 버스를 이용해요. 저희 도시의 교통 시스템은 매우 깨끗하고 빠르고 저렴해요. 게다가 편리한 환승 제도가 있어서 버스에서 지하철로 쉽게 갈아탈 수 있어요. 지하철을 타는 동안에는 보통 음악을 듣거나 휴대폰으로 영상을 봐요.",
          koreanTip: "clean, fast, cheap + transfer system(환승 시스템)만 언급하면 완벽합니다.",
          fillers: ["Usually,", "Plus,"]
        },
        im3_ih: {
          text: "Normally, I rely on public transportation to get around, mostly taking the subway. Honestly, Korea's transit system is world-class—it's punctual, spotless, and super affordable with a transit card. The best part is that buses and subways are well-connected, so I don't have to worry about traffic jams. During my commute to {{statusPlace}}, I usually pass the time by listening to my favorite music.",
          koreanTranslation: "보통 이동할 때 대중교통에 의존하는데 주로 지하철을 타요. 솔직히 한국의 대중교통 시스템은 세계 최고 수준이에요. 정시에 오고, 티끌 없이 깨끗하며, 교통카드를 쓰면 가격도 엄청 저렴해요. 가장 좋은 점은 버스와 지하철이 잘 연결되어 있어 교통 체증을 걱정할 필요가 없다는 거예요. {{statusPlaceKo}}에 오가는 길에는 보통 좋아하는 음악을 들으며 시간을 보내요.",
          koreanTip: "rely on, punctual, spotless, traffic jams 같은 어휘를 활용하세요.",
          fillers: ["Normally,", "Honestly,", "The best part is"]
        }
      }
    },
    {
      id: "q-unexp-trans-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 교통",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a memorable or frustrating experience you had while using public transportation. What happened?",
      koreanSummary: "대중교통을 이용하면서 겪었던 기억에 남거나 당황스러웠던 경험에 대해 말해 주세요.",
      listenKeywords: ["memorable", "public transportation", "what happened"],
      tenseAlert: "과거 시제 필수! (fell asleep, missed my stop, took)",
      panicEscape: "Once I fell asleep on the subway and missed my stop, so I had to cross over and take the train back.",
      panicEscapeKo: "한번은 지하철에서 잠이 들어서 내릴 역을 지나쳤는데, 건너편으로 가서 반대 방향 열차를 타고 돌아와야 했어요.",
      storyRecyclingTip: "지하철에서 졸다가 역 지나친 경험은 누구나 쉽게 과거 시제로 말할 수 있습니다.",
      keyVocab: [
        { word: "fall asleep", pron: "폴 어슬립", meaning: "잠들다" },
        { word: "miss my stop", pron: "미스 마이 스탑", meaning: "내릴 정거장/역을 놓치다" },
        { word: "opposite direction", pron: "오퍼짓 디렉션", meaning: "반대 방향" }
      ],
      universalPattern: {
        im2: {
          text: "A couple of months ago, I was super tired after {{statusRole}} and took the subway back to {{livingHome}}. Because I was listening to calm music, I accidentally fell asleep! When I woke up, I realized I had missed my stop by four stations. I quickly got off, crossed to the opposite platform, and took the train back. Now I always set a vibration alarm on my phone!",
          koreanTranslation: "두어 달 전에 {{statusRoleKo}} 후에 너무 피곤해서 {{livingHomeKo}}으로 가는 지하철을 탔어요. 잔잔한 음악을 듣다 보니 실수로 잠이 들어버렸어요! 눈을 떠보니 내릴 역을 네 정거장이나 지나쳤더라고요. 얼른 내려서 반대편 승강장으로 건너가 돌아오는 열차를 탔어요. 이제는 항상 휴대폰에 진동 알람을 맞춰 둬요!",
          koreanTip: "피곤해서 탑승 → 음악 듣다 잠듦 → 4정거장 지나침 → 반대편 열차 탑승 순서입니다.",
          fillers: ["A couple of months ago,", "When I woke up,"]
        },
        im3_ih: {
          text: "I actually had an embarrassing moment on the subway last winter. After an exhausting day of {{statusRole}}, I got on the train and dozed off while wearing my noise-canceling earphones. Before I knew it, I had passed my stop by five stations! I panicked for a second, hopped off at the next station, and caught a train going in the opposite direction. Thankfully, I still made it back to {{livingHome}} safely.",
          koreanTranslation: "사실 지난겨울 지하철에서 민망한 일이 있었어요. {{statusRoleKo}}로 지친 하루를 보내고 열차에 탔는데 노이즈 캔슬링 이어폰을 낀 채 깜빡 잠이 들었거든요. 정신을 차려보니 내릴 역을 다섯 정거장이나 지나쳤더라고요! 잠시 당황했지만 다음 역에서 얼른 내려 반대 방향 열차를 탔어요. 다행히 {{livingHomeKo}}에 무사히 돌아왔어요.",
          koreanTip: "dozed off(깜빡 잠들다), hopped off(폴짝 내리다) 표현이 생생합니다.",
          fillers: ["Actually,", "Before I knew it,"]
        }
      }
    },

    // (5) 은행·모바일뱅킹 (3문항)
    {
      id: "q-unexp-bank-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 은행/모바일뱅킹",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "How often do you go to the bank, and what do you usually do there? Do you prefer visiting a bank or using mobile banking?",
      koreanSummary: "은행에 얼마나 자주 가고 무엇을 하나요? 직접 방문과 모바일 뱅킹 중 무엇을 선호하나요?",
      listenKeywords: ["bank", "how often", "mobile banking"],
      tenseAlert: "현재 시제 (모바일 뱅킹 선호 + 가끔 카드 재발급 시 방문)",
      panicEscape: "Nowadays, I rarely visit a bank in person because mobile banking apps are so convenient. I only go when I need a new card.",
      panicEscapeKo: "요즘은 모바일 뱅킹 앱이 너무 편리해서 은행에 직접 가는 일이 거의 없어요. 새 카드가 필요할 때만 가요.",
      storyRecyclingTip: "은행/인터넷/가전제품 모두 '스마트폰 앱으로 다 해결해서 편하다'는 논리로 통일할 수 있습니다.",
      keyVocab: [
        { word: "in person", pron: "인 퍼슨", meaning: "직접, 대면으로" },
        { word: "transfer money", pron: "트랜스퍼 머니", meaning: "돈을 송금하다" },
        { word: "check my balance", pron: "체크 마이 밸런스", meaning: "잔액을 확인하다" }
      ],
      universalPattern: {
        im2: {
          text: "Nowadays, I hardly ever go to the bank in person. Instead, I use a mobile banking app on my smartphone to transfer money and check my balance. It's super fast and available 24 hours a day. I only visit a real bank maybe once a year when I need to replace my credit card or get an official document.",
          koreanTranslation: "요즘은 은행에 직접 가는 일이 거의 없어요. 대신 스마트폰의 모바일 뱅킹 앱을 사용해서 돈을 송금하고 잔액을 확인해요. 엄청나게 빠르고 하루 24시간 언제든 이용할 수 있어요. 실제 은행에는 신용카드를 재발급받거나 공식 서류가 필요할 때 일 년에 한 번 정도만 방문해요.",
          koreanTip: "hardly ever(거의 안 간다), transfer money(송금), 24 hours a day 표현을 쓰세요.",
          fillers: ["Nowadays,", "Instead,"]
        },
        im3_ih: {
          text: "To be honest, I rarely step foot inside a physical bank anymore. Thanks to mobile banking apps, I can handle almost everything—like transferring money, paying bills, and checking my account—in just a few seconds on my phone. The only time I actually visit a branch is when I have to renew an expired card or handle complex paperwork. Otherwise, online banking saves me so much waiting time!",
          koreanTranslation: "솔직히 이제는 실제 은행 지점에 발을 들여놓는 일이 거의 없어요. 모바일 뱅킹 앱 덕분에 송금이나 공과금 납부, 계좌 조회 같은 거의 모든 일을 휴대폰으로 몇 초 만에 처리할 수 있거든요. 실제로 지점에 가는 유일한 때는 만료된 카드를 갱신하거나 복잡한 서류 업무를 처리해야 할 때뿐이에요. 그 외에는 온라인 뱅킹이 대기 시간을 정말 많이 아껴 줍니다!",
          koreanTip: "step foot inside, handle almost everything, renew an expired card 표현이 매우 자연스럽습니다.",
          fillers: ["To be honest,", "Thanks to", "Otherwise,"]
        }
      }
    },
    {
      id: "q-unexp-bank-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 은행/모바일뱅킹",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about the last time you visited a bank or had an issue with a banking app. What happened and how was it resolved?",
      koreanSummary: "가장 최근에 은행을 방문했거나 뱅킹 앱에서 문제를 겪었던 경험에 대해 말해 주세요.",
      listenKeywords: ["last time", "bank", "issue"],
      tenseAlert: "과거 시제 필수! (visited, lost, reissued, helped)",
      panicEscape: "Last month, I lost my debit card, so I visited a bank near {{livingHome}}. The staff helped me get a new one in 15 minutes.",
      panicEscapeKo: "지난달에 체크카드를 잃어버려서 {{livingHomeKo}} 근처 은행에 갔어요. 직원분이 15분 만에 새 카드를 발급해 주셨어요.",
      storyRecyclingTip: "카드 분실 후 은행 방문 재발급 경험은 가장 간단하고 현실적인 과거 스토리입니다.",
      keyVocab: [
        { word: "debit card", pron: "데빗 카드", meaning: "체크카드" },
        { word: "reissue", pron: "리이슈", meaning: "재발급하다" },
        { word: "ID card", pron: "아이디 카드", meaning: "신분증" }
      ],
      universalPattern: {
        im2: {
          text: "Last month, I lost my debit card on the street, so I had to visit a bank near {{livingHome}}. First, I used my banking app to lock the lost card immediately. The next morning, I took my ID card and went to the bank branch. The teller was very kind and reissued a new card for me in just 15 minutes. I was really relieved!",
          koreanTranslation: "지난달에 길에서 체크카드를 잃어버려서 {{livingHomeKo}} 근처 은행에 가야 했어요. 먼저 뱅킹 앱을 사용해서 분실된 카드를 즉시 정지시켰어요. 다음 날 아침 신분증을 챙겨 은행 지점에 갔어요. 창구 직원이 정말 친절하게 딱 15분 만에 새 카드를 재발급해 주셨어요. 정말 안심이 되었어요!",
          koreanTip: "카드 분실 → 앱으로 정지 → 신분증 챙겨 방문 → 15분 만에 재발급 순서입니다.",
          fillers: ["Last month,", "First,"]
        },
        im3_ih: {
          text: "Actually, I had to visit a bank branch a few weeks ago when my mobile banking app locked up after I typed the wrong password three times! Since I couldn't transfer money, I rushed to the nearest branch during lunch with my ID. Thankfully, the bank teller verified my identity and reset my security settings in under ten minutes. It reminded me to save my passwords more carefully!",
          koreanTranslation: "사실 몇 주 전에 비밀번호를 세 번 잘못 입력해서 모바일 뱅킹 앱이 잠기는 바람에 은행 지점에 가야 했어요! 송금을 할 수가 없어서 점심시간에 신분증을 챙겨 가장 가까운 지점으로 달려갔어요. 다행히 은행 직원이 신분 확인을 하고 10분도 안 되어 보안 설정을 초기화해 주셨어요. 비밀번호를 더 잘 관리해야겠다고 다짐했어요!",
          koreanTip: "locked up, verified my identity, security settings 표현이 핀테크 트렌드에 잘 맞습니다.",
          fillers: ["Actually,", "Thankfully,"]
        }
      }
    },
    {
      id: "q-unexp-bank-3",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 은행/모바일뱅킹",
      questionOrderHint: "돌발 콤보",
      questionType: "comparison",
      questionTypeLabel: "과거 vs 현재 비교",
      evaQuestion: "How has the way people do banking or pay for things changed compared to the past?",
      koreanSummary: "과거와 비교했을 때 사람들이 은행 업무를 보거나 결제하는 방식이 어떻게 변했나요?",
      listenKeywords: ["banking", "pay for things", "changed"],
      tenseAlert: "과거(used to carry cash/bankbooks) vs 현재(mobile pay/apps)",
      panicEscape: "In the past, people used to carry cash and wait in line at banks, but nowadays everyone uses mobile pay and banking apps.",
      panicEscapeKo: "과거에는 사람들이 현금을 들고 다니고 은행에서 줄을 서곤 했지만, 요즘은 모두가 모바일 페이와 뱅킹 앱을 써요.",
      storyRecyclingTip: "현금+종이통장(과거) vs 삼성페이/애플페이/모바일뱅킹(현재) 대비로 깔끔하게 정리하세요.",
      keyVocab: [
        { word: "wait in line", pron: "웨잇 인 라인", meaning: "줄을 서서 기다리다" },
        { word: "cashless", pron: "캐시리스", meaning: "현금 없는" },
        { word: "fintech", pron: "핀테크", meaning: "핀테크(금융+기술)" }
      ],
      universalPattern: {
        im2: {
          text: "Banking and payment have changed completely over the last 10 years. In the past, people used to carry cash and paper bankbooks, and wait in long lines at the bank. Nowadays, Korea is almost a cashless society! We pay with mobile pay on our smartphones and transfer money in two seconds. It is super fast and convenient.",
          koreanTranslation: "은행 업무와 결제 방식이 지난 10년간 완전히 변했어요. 과거에는 사람들이 현금과 종이 통장을 들고 다니고 은행에서 긴 줄을 서곤 했어요. 요즘 한국은 거의 현금 없는 사회예요! 우리는 스마트폰의 모바일 페이로 결제하고 2초 만에 송금을 해요. 엄청나게 빠르고 편리해요.",
          koreanTip: "cash+paper bankbooks(과거) vs cashless+mobile pay(현재) 구도입니다.",
          fillers: ["In the past,", "Nowadays,"]
        },
        im3_ih: {
          text: "There's been a massive revolution in banking and payments. Back in the day, people used to carry thick wallets full of cash and spend half their lunch break waiting at bank branches. Today, thanks to fintech apps like KakaoPay and Samsung Pay, most Koreans barely touch physical cash. You can split a restaurant bill or manage savings with just a tap on your phone. It's truly transformed our daily convenience.",
          koreanTranslation: "금융과 결제 분야에 거대한 혁명이 일어났어요. 예전에는 사람들이 현금이 가득 든 두꺼운 지갑을 들고 다니고 점심시간의 절반을 은행 지점에서 기다리며 보내곤 했어요. 오늘날에는 카카오페이나 삼성페이 같은 핀테크 앱 덕분에 대부분의 한국인이 실물 현금을 거의 만지지 않아요. 휴대폰 터치 한 번으로 식당 계산을 나누거나 저축을 관리할 수 있죠. 일상의 편리함을 정말 바꿔 놓았어요.",
          koreanTip: "cashless, split a restaurant bill, fintech apps 표현을 활용하세요.",
          fillers: ["Back in the day,", "Today, thanks to"]
        }
      }
    },

    // (6) 호텔 (2문항)
    {
      id: "q-unexp-hotel-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 호텔",
      questionOrderHint: "돌발 콤보",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "Let's talk about hotels. Describe a nice hotel you stayed at recently. What did the room and facilities look like?",
      koreanSummary: "호텔에 대해 이야기해 봅시다. 최근에 묵었던 좋은 호텔을 묘사하고 방과 시설이 어땠는지 말해 주세요.",
      listenKeywords: ["hotels", "describe", "facilities"],
      tenseAlert: "과거/현재 혼합 (부산 호텔 묘사)",
      panicEscape: "Last summer, I stayed at a nice hotel in Busan. The room was clean with a great ocean view, and the breakfast was delicious.",
      panicEscapeKo: "작년 여름에 부산의 좋은 호텔에 묵었어요. 방이 깨끗하고 바다 전망이 멋졌으며 조식도 맛있었어요.",
      storyRecyclingTip: "국내여행(부산) 스토리와 100% 합쳐서 사용하세요!",
      keyVocab: [
        { word: "check in", pron: "체크 인", meaning: "체크인(투숙 수속)하다" },
        { word: "spotless", pron: "스팟리스", meaning: "티끌 하나 없이 깨끗한" },
        { word: "worth every penny", pron: "워스 에브리 페니", meaning: "돈이 아깝지 않은, 제값을 하는" }
      ],
      universalPattern: {
        im2: {
          text: "Last summer, I stayed at a clean, modern hotel in Busan with my friend. When we checked in, the staff were very friendly. Our room was on the 10th floor, so we had a fantastic ocean view. The bed was super soft, and the breakfast buffet was delicious. We had a very comfortable stay there!",
          koreanTranslation: "작년 여름에 친구와 부산에 있는 깨끗하고 현대적인 호텔에 묵었어요. 체크인할 때 직원분들이 정말 친절했어요. 저희 방은 10층이라서 환상적인 오션뷰를 볼 수 있었어요. 침대도 엄청 푹신했고 조식 뷔페도 맛있었어요. 거기서 아주 편하게 쉬다 왔어요!",
          koreanTip: "부산 여행과 연결해서 체크인 → 10층 오션뷰 → 푹신한 침대 → 조식 뷔페 순서로 말하세요.",
          fillers: ["Last summer,", "When we checked in,"]
        },
        im3_ih: {
          text: "Speaking of hotels, I stayed at a wonderful boutique hotel during my trip to Busan last year. The lobby looked super stylish, and the front desk staff welcomed us warmly. The highlight was definitely our room—it was spotless and had huge windows overlooking the ocean. We also enjoyed the rooftop lounge at night and a fresh breakfast buffet the next morning. Overall, it was worth every penny!",
          koreanTranslation: "호텔 이야기가 나와서 말인데, 작년 부산 여행 중에 정말 멋진 부티크 호텔에 묵었어요. 로비도 엄청 세련됐고 프런트 직원분들도 따뜻하게 맞이해 주셨어요. 가장 좋았던 건 단연 저희 방이었는데, 티끌 없이 깨끗하고 바다를 내려다보는 큰 창문이 있었거든요. 밤에는 루프탑 라운지를 즐겼고 다음 날 아침에는 신선한 조식 뷔페도 먹었어요. 전반적으로 돈이 전혀 아깝지 않은 곳이었어요!",
          koreanTip: "overlooking the ocean, rooftop lounge, worth every penny 표현을 넣으면 생생합니다.",
          fillers: ["Speaking of hotels,", "Overall,"]
        }
      }
    },
    {
      id: "q-unexp-hotel-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 호텔",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Have you ever experienced a problem or special event while staying at a hotel? Tell me what happened.",
      koreanSummary: "호텔에 머무는 동안 문제나 특별한 일을 겪은 적이 있나요? 무슨 일이 있었는지 말해 주세요.",
      listenKeywords: ["problem", "staying at a hotel", "what happened"],
      tenseAlert: "과거 시제 필수! (noisy, called, changed, upgraded)",
      panicEscape: "Yes, once the air conditioner in my hotel room was noisy, so I called the front desk and they moved me to a quieter room.",
      panicEscapeKo: "네, 한 번은 호텔 방 에어컨 소리가 시끄러워서 프런트에 전화했더니 더 조용한 방으로 바꿔 주셨어요.",
      storyRecyclingTip: "롤플레이 Q13(호텔 방 문제)과 동일한 구조로 외워두면 1석 2조입니다.",
      keyVocab: [
        { word: "front desk", pron: "프런트 데스크", meaning: "호텔 안내 데스크" },
        { word: "noisy", pron: "노이지", meaning: "시끄러운" },
        { word: "upgrade", pron: "업그레이드", meaning: "등급을 올려주다" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, last summer I had a small problem at a hotel in Busan. When I entered my room, the air conditioner was making a loud noise, so I couldn't rest. I called the front desk politely and explained the problem. A staff member came to check it, apologized, and moved us to a quieter room on a higher floor. I was very satisfied with their quick service!",
          koreanTranslation: "네, 작년 여름 부산의 한 호텔에서 작은 문제가 있었어요. 방에 들어갔는데 에어컨에서 큰 소음이 나서 쉴 수가 없었어요. 프런트 데스크에 정중하게 전화해서 문제를 설명했어요. 직원분이 와서 확인하고 사과한 뒤, 더 높은 층의 조용한 방으로 옮겨 주셨어요. 빠른 서비스에 정말 만족했어요!",
          koreanTip: "에어컨 소음 → 프런트 전화 → 사과 및 조용한 고층 방 이동 순서입니다.",
          fillers: ["Yes,", "After that,"]
        },
        im3_ih: {
          text: "Actually, I had a memorable hotel experience during a trip last year. Right after checking in, I noticed my room faced a noisy construction site outside. Since I wanted to relax, I politely asked the front desk if another room was available. The manager apologized sincerely and upgraded me to a quiet ocean-view room at no extra charge! Their hospitality turned a minor annoyance into a great memory.",
          koreanTranslation: "사실 작년 여행 중에 기억에 남는 호텔 경험이 있어요. 체크인하자마자 제 방 창밖으로 시끄러운 공사 현장이 보인다는 걸 알게 되었어요. 편히 쉬고 싶어서 프런트에 다른 방이 있는지 정중하게 여쭤보았어요. 매니저가 진심으로 사과하면서 추가 비용 없이 조용한 오션뷰 방으로 업그레이드해 주셨어요! 친절한 응대 덕분에 사소한 불편함이 좋은 추억으로 바뀌었어요.",
          koreanTip: "at no extra charge, hospitality 표현이 IH에 딱 좋습니다.",
          fillers: ["Actually,", "Since I wanted to"]
        }
      }
    },

    // (7) 약국/병원 (2문항)
    {
      id: "q-unexp-clinic-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 약국/병원",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Have you ever been sick and had to visit a doctor or a pharmacy? Tell me what happened and how you recovered.",
      koreanSummary: "아파서 병원이나 약국에 갔던 경험에 대해 말해 주세요. 무슨 일이 있었고 어떻게 나았나요?",
      listenKeywords: ["sick", "doctor", "pharmacy"],
      tenseAlert: "과거 시제 필수! (caught a cold, had a fever, took medicine)",
      panicEscape: "Last winter, I caught a bad cold and had a fever. I went to a nearby clinic, got some medicine at the pharmacy, and rested at home.",
      panicEscapeKo: "지난겨울에 심한 감기에 걸려서 열이 났어요. 근처 병원에 가서 약국에서 약을 타고 집에서 쉬었어요.",
      storyRecyclingTip: "감기 몸살(caught a bad cold) → 동네 내과(clinic) → 약국(pharmacy) → 푹 쉬고 회복 4단계만 기억하세요.",
      keyVocab: [
        { word: "sore throat", pron: "소어 쓰로트", meaning: "목이 아픔, 인후통" },
        { word: "prescription", pron: "프리스크립션", meaning: "처방전" },
        { word: "pharmacy", pron: "파머시", meaning: "약국" },
        { word: "come down with", pron: "컴 다운 위드", meaning: "(병에) 걸리다" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, last winter I caught a really bad cold. I had a sore throat and a high fever, so I couldn't focus on {{statusRole}}. The next morning, I went to a clinic near {{livingHome}}. The doctor checked my throat and gave me a prescription. Then I went to a pharmacy, bought the medicine, and slept all day. Thankfully, I felt much better after two days.",
          koreanTranslation: "네, 지난겨울에 정말 심한 감기에 걸렸어요. 목도 아프고 고열이 나서 {{statusRoleKo}}에 집중할 수가 없었어요. 다음 날 아침 {{livingHomeKo}} 근처 병원에 갔어요. 의사 선생님이 목을 진찰하고 처방전을 주셨어요. 그다음 약국에 가서 약을 사고 하루 종일 잤어요. 다행히 이틀 뒤에 몸이 훨씬 나아졌어요.",
          koreanTip: "sore throat(목 아픔), high fever(고열), prescription(처방전) 3단어만 챙기세요.",
          fillers: ["Yes,", "Thankfully,"]
        },
        im3_ih: {
          text: "Actually, I had a rough time last winter when I came down with a terrible cold. I had a high fever and a nonstop cough, which made it impossible for me to keep up with {{statusRole}}. So I visited a local clinic, waited for about twenty minutes, and got a prescription from the doctor. Right after picking up my medicine at the pharmacy next door, I went straight back to {{livingHome}} and got plenty of rest. That taught me to take better care of my health!",
          koreanTranslation: "사실 지난겨울에 지독한 감기에 걸려서 고생했어요. 열도 높고 기침이 멈추지 않아서 {{statusRoleKo}}를 도저히 해낼 수가 없었거든요. 그래서 동네 병원에 가서 20분쯤 기다린 끝에 의사 선생님께 처방전을 받았어요. 바로 옆 약국에서 약을 받아 오자마자 {{livingHomeKo}}으로 곧장 돌아가 푹 쉬었어요. 그 일로 건강 관리를 더 잘해야겠다고 깨달았어요!",
          koreanTip: "came down with(병에 걸리다), nonstop cough, picking up my medicine 표현을 익혀두세요.",
          fillers: ["Actually,", "Right after"]
        }
      }
    },
    {
      id: "q-unexp-clinic-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 약국/병원",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴/대처",
      evaQuestion: "What do you usually do to stay healthy or prevent getting sick? Do you take vitamins or exercise regularly?",
      koreanSummary: "건강을 유지하거나 병에 걸리지 않기 위해 평소 무엇을 하나요? 영양제를 먹거나 규칙적으로 운동하나요?",
      listenKeywords: ["stay healthy", "prevent", "vitamins or exercise"],
      tenseAlert: "현재 시제 (물 많이 마시기 + 비타민 + 공원 걷기)",
      panicEscape: "To stay healthy, I drink lots of water, take multivitamins every morning, and walk in the park three times a week.",
      panicEscapeKo: "건강을 유지하기 위해 저는 물을 많이 마시고, 매일 아침 종합비타민을 먹고, 일주일에 세 번 공원을 걸어요.",
      storyRecyclingTip: "건강 관리 루틴은 '비타민 + 물 마시기 + 공원 걷기'로 공원/운동 스토리와 연결하세요.",
      keyVocab: [
        { word: "stay healthy", pron: "스테이 헬시", meaning: "건강을 유지하다" },
        { word: "multivitamin", pron: "멀티비타민", meaning: "종합비타민" },
        { word: "immune system", pron: "이뮨 시스템", meaning: "면역 체계" }
      ],
      universalPattern: {
        im2: {
          text: "To stay healthy, I try to keep a few simple habits every day. First, I drink plenty of warm water and take multivitamins every morning. Second, I try to walk in the park near {{livingHome}} at least three times a week. Also, I try to get seven hours of sleep so I don't get tired during {{statusRole}}.",
          koreanTranslation: "건강을 유지하기 위해 매일 몇 가지 간단한 습관을 지키려고 해요. 첫째, 매일 아침 따뜻한 물을 충분히 마시고 종합비타민을 챙겨 먹어요. 둘째, {{livingHomeKo}} 근처 공원에서 일주일에 최소 세 번은 걸으려고 해요. 또 {{statusRoleKo}} 중에 피곤하지 않도록 7시간은 자려고 노력해요.",
          koreanTip: "물+비타민 → 공원 걷기 → 7시간 수면 3가지로 깔끔하게 말하세요.",
          fillers: ["First,", "Second,", "Also,"]
        },
        im3_ih: {
          text: "Since I have a busy schedule with {{statusRole}}, I make a conscious effort to take care of my health. Every morning, I take vitamin C and probiotics to boost my immune system. Whenever I have time in the evening, I go for a brisk walk at the park to stay active. On top of that, I try not to skip meals and get enough sleep on weekends.",
          koreanTranslation: "{{statusRoleKo}} 일정이 바쁘기 때문에 의식적으로 건강을 챙기려고 노력해요. 매일 아침 면역력을 높이기 위해 비타민 C와 유산균을 먹어요. 저녁에 시간이 날 때마다 활동량을 유지하려고 공원에서 빠르게 걷기를 해요. 게다가 식사를 거르지 않고 주말에는 충분한 수면을 취하려고 해요.",
          koreanTip: "boost my immune system, conscious effort 표현을 활용하세요.",
          fillers: ["Every morning,", "On top of that,"]
        }
      }
    },

    // (8) 가전제품 (2문항)
    {
      id: "q-unexp-tech-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 가전제품",
      questionOrderHint: "돌발 콤보",
      questionType: "description",
      questionTypeLabel: "묘사",
      evaQuestion: "Tell me about a piece of technology or home appliance you use every day. What is it, and why is it important to you?",
      koreanSummary: "매일 사용하는 전자기기나 가전제품에 대해 묘사하고, 왜 중요한지 말해 주세요.",
      listenKeywords: ["technology", "appliance", "every day"],
      tenseAlert: "현재 시제 (스마트폰 고정 추천!)",
      panicEscape: "The device I use every day is definitely my smartphone. I use it for music, messaging, banking, and studying.",
      panicEscapeKo: "제가 매일 사용하는 기기는 단연 스마트폰이에요. 음악, 메시지, 뱅킹, 공부할 때 다 써요.",
      storyRecyclingTip: "가전제품/테크놀로지 질문은 무조건 '스마트폰(Smartphone)'으로 고정하세요.",
      keyVocab: [
        { word: "cannot live without", pron: "캔낫 리브 위다웃", meaning: "~없이는 살 수 없다" },
        { word: "essential", pron: "이센셜", meaning: "필수적인" },
        { word: "sleek", pron: "슬릭", meaning: "세련된, 매끈한" }
      ],
      universalPattern: {
        im2: {
          text: "The piece of technology I cannot live without is my smartphone. It's slim, light, and easy to carry anywhere. I use it for everything every single day. For example, I check the weather, use mobile banking, chat with friends, and {{hobbyVerb}}. Honestly, if I lose my phone, I won't know what to do!",
          koreanTranslation: "제가 하루도 없이 못 사는 전자기기는 스마트폰이에요. 얇고 가벼워서 어디든 들고 다니기 쉬워요. 매일 모든 일에 스마트폰을 써요. 예를 들어 날씨를 확인하고, 모바일 뱅킹을 쓰고, 친구들과 채팅하고, {{hobbyVerbKo}}도 해요. 솔직히 휴대폰을 잃어버리면 뭘 해야 할지 모를 거예요!",
          koreanTip: "스마트폰 하나로 날씨, 뱅킹, 채팅, 취미까지 다 연결할 수 있습니다.",
          fillers: ["For example,", "Honestly,"]
        },
        im3_ih: {
          text: "Without a doubt, the most essential device in my daily life is my smartphone. It's sleek, lightweight, and basically acts as my personal assistant. From the moment I wake up to my alarm until I go to sleep, I rely on it for work, communication, navigation, and entertainment. In particular, I love using it to {{hobbyVerb}} during my free time. I honestly can't imagine my life without it!",
          koreanTranslation: "의심할 여지 없이 제 일상에서 가장 필수적인 기기는 스마트폰이에요. 매끈하고 가벼우며 사실상 제 개인 비서 역할을 해요. 알람을 듣고 깨어나는 순간부터 잠들 때까지 일, 소통, 길 찾기, 엔터테인먼트 등 모든 걸 스마트폰에 의존해요. 특히 여가 시간에 스마트폰으로 {{hobbyVerbKo}}를 정말 좋아해요. 솔직히 이것 없는 삶은 상상이 안 돼요!",
          koreanTip: "acts as my personal assistant, sleek, lightweight 묘사 표현이 좋습니다.",
          fillers: ["Without a doubt,", "In particular,"]
        }
      }
    },
    {
      id: "q-unexp-tech-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 가전제품",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Have you ever had a problem with your smartphone or another electronic appliance? Tell me what happened and how you fixed it.",
      koreanSummary: "스마트폰이나 전자기기에 문제가 생겼던 적이 있나요? 무슨 일이었고 어떻게 해결했나요?",
      listenKeywords: ["problem", "smartphone", "fixed"],
      tenseAlert: "과거 시제 필수! (dropped, cracked, visited, repaired)",
      panicEscape: "Yes, last year my smartphone broke and the screen cracked, so I visited a service center to get it fixed.",
      panicEscapeKo: "네, 작년에 스마트폰을 떨어뜨려서 화면이 깨졌는데, 서비스 센터에 가서 수리받았어요.",
      storyRecyclingTip: "집 고장 스토리와 똑같은 구조(고장 → 당황 → 서비스센터 방문 → 수리 완료)로 말하세요.",
      keyVocab: [
        { word: "crack", pron: "크랙", meaning: "금이 가다, 깨지다" },
        { word: "service center", pron: "서비스 센터", meaning: "수리 센터" },
        { word: "back up", pron: "백 업", meaning: "(데이터를) 백업하다" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, last year I accidentally dropped my smartphone on the street, and the screen cracked completely. I couldn't see anything on the display, so I panicked! The next day, I went to an official service center near {{statusPlace}}. Thankfully, the technician replaced the screen in just one hour. Since then, I always use a thick protective case!",
          koreanTranslation: "네, 작년에 실수로 길에서 스마트폰을 떨어뜨렸는데 화면이 완전히 깨져버렸어요. 화면이 아무것도 안 보여서 정말 당황했어요! 다음 날 {{statusPlaceKo}} 근처 공식 서비스 센터에 갔어요. 다행히 기사님이 딱 한 시간 만에 액정을 교체해 주셨어요. 그 뒤로는 항상 두꺼운 보호 케이스를 써요!",
          koreanTip: "떨어뜨림 → 액정 깨짐 → 서비스센터 수리 → 두꺼운 케이스 사용 순서입니다.",
          fillers: ["Yes,", "Thankfully,"]
        },
        im3_ih: {
          text: "Oh, I'll never forget when my smartphone suddenly died right before an important day last year. I tried charging it for hours, but the screen stayed completely black. Feeling stressed, I rushed to a repair center first thing the next morning. Luckily, it was just a battery issue, so they swapped it out in 40 minutes. That experience taught me to always back up my important files!",
          koreanTranslation: "아, 작년에 중요한 날을 바로 앞두고 스마트폰이 갑자기 꺼져버렸던 걸 절대 못 잊어요. 몇 시간 동안 충전을 해봤지만 화면이 계속 새까맣기만 했어요. 스트레스를 잔뜩 받아서 다음 날 아침 일찍 수리 센터로 달려갔어요. 다행히 단순 배터리 문제여서 40분 만에 교체해 주셨어요. 그 경험 덕분에 중요한 파일은 항상 백업해 두는 습관이 생겼어요!",
          koreanTip: "stayed completely black, swapped it out, back up my files 표현이 아주 좋습니다.",
          fillers: ["Oh,", "Luckily,"]
        }
      }
    },

    // (9) 명절 (2문항)
    {
      id: "q-unexp-holiday-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 명절",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "Tell me about a major holiday in your country. What do people usually do, and what special foods do you eat?",
      koreanSummary: "한국의 대표적인 명절에 대해 설명하고, 보통 무엇을 하며 어떤 음식을 먹는지 말해 주세요.",
      listenKeywords: ["holiday", "usually do", "foods"],
      tenseAlert: "현재 시제 (추석/설날 중 1개만 고정: Chuseok)",
      panicEscape: "One of the biggest holidays in Korea is Chuseok. Families gather together, eat traditional food like songpyeon, and catch up.",
      panicEscapeKo: "한국에서 가장 큰 명절 중 하나는 추석이에요. 가족들이 모여서 송편 같은 전통 음식을 먹고 근황을 나눠요.",
      storyRecyclingTip: "명절은 '추석(Chuseok)' 하나로 고정! 음식은 songpyeon(송편) 또는 jeon(전)만 말해도 충분합니다.",
      keyVocab: [
        { word: "gather together", pron: "개더 투게더", meaning: "함께 모이다" },
        { word: "harvest festival", pron: "하비스트 페스티벌", meaning: "추수 감사제, 수확 축제" },
        { word: "heartwarming", pron: "하트워밍", meaning: "마음이 따뜻해지는" }
      ],
      universalPattern: {
        im2: {
          text: "One of the biggest holidays in Korea is Chuseok, which is similar to Thanksgiving. During this holiday, family members gather together and have a big meal. We eat traditional foods like songpyeon, which is a sweet rice cake, and Korean pancakes called jeon. After eating, we watch TV, talk, and spend relaxing time together.",
          koreanTranslation: "한국에서 가장 큰 명절 중 하나는 추석인데, 미국의 추수감사절과 비슷해요. 이 명절 동안 가족들이 함께 모여서 푸짐한 식사를 해요. 달콤한 떡인 송편이나 한국식 부침개인 전 같은 전통 음식을 먹어요. 식사 후에는 TV를 보고 이야기하며 다 함께 편안한 시간을 보내요.",
          koreanTip: "similar to Thanksgiving(추수감사절과 비슷), sweet rice cake(송편) 설명만 외우면 깔끔합니다.",
          fillers: ["During this holiday,", "After eating,"]
        },
        im3_ih: {
          text: "In Korea, one of the most important traditional holidays is Chuseok, our harvest festival in the fall. Usually, people travel back to their hometowns to visit relatives and pay respect to their ancestors. My favorite part is definitely the food—we make savory pancakes called jeon and sweet rice cakes called songpyeon. Even though traffic can be crazy, it's a heartwarming time to catch up with family and take a break from {{statusRole}}.",
          koreanTranslation: "한국에서 가장 중요한 전통 명절 중 하나는 가을의 수확 축제인 추석이에요. 보통 사람들은 친척들을 만나고 조상님께 차례를 지내기 위해 고향에 내려가요. 제가 가장 좋아하는 부분은 단연 음식인데, 고소한 전과 달콤한 송편을 만들어 먹거든요. 교통 체증이 심하긴 하지만 가족들과 안부를 나누고 {{statusRoleKo}}에서 잠시 벗어나 쉴 수 있는 따뜻한 시간이에요.",
          koreanTip: "harvest festival, pay respect to ancestors, heartwarming time 표현이 고득점 포인트입니다.",
          fillers: ["Usually,", "Even though"]
        }
      }
    },
    {
      id: "q-unexp-holiday-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 명절",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about how you spent the most recent national holiday. What did you do and how did you feel?",
      koreanSummary: "가장 최근의 명절이나 공휴일을 어떻게 보냈는지 말해 주세요. 무엇을 했고 기분이 어땠나요?",
      listenKeywords: ["recent", "holiday", "what did you do"],
      tenseAlert: "과거 시제 필수! (visited, ate, talked, rested)",
      panicEscape: "During the last Chuseok holiday, I visited my relatives, ate delicious jeon and galbi, and rested well.",
      panicEscapeKo: "지난 추석 연휴에 친척 집에 가서 맛있는 전과 갈비를 먹고 푹 쉬었어요.",
      storyRecyclingTip: "최근 명절 경험은 '친척 모임 + 맛있는 음식 + 푹 쉬기'로 간단히 마무리하세요.",
      keyVocab: [
        { word: "relative", pron: "렐러티브", meaning: "친척" },
        { word: "board game", pron: "보드 게임", meaning: "보드게임" },
        { word: "stuffed", pron: "스터프드", meaning: "배가 부른" }
      ],
      universalPattern: {
        im2: {
          text: "During the last Chuseok holiday, I spent wonderful time with my family. We cooked delicious Korean food together, such as galbi and jeon, and ate until we were completely stuffed! In the evening, we played fun board games and watched a funny movie on TV. It was a great break from {{statusRole}}, and I felt very happy.",
          koreanTranslation: "지난 추석 연휴 동안 가족과 멋진 시간을 보냈어요. 갈비와 전 같은 맛있는 한국 음식을 같이 만들어서 배가 터질 때까지 먹었어요! 저녁에는 재미있는 보드게임을 하고 TV로 웃긴 영화를 봤어요. {{statusRoleKo}}에서 벗어난 훌륭한 휴식이었고 정말 행복했어요.",
          koreanTip: "가족과 요리(갈비/전) → 배부르게 식사 → 보드게임+영화 순서입니다.",
          fillers: ["During the last holiday,", "In the evening,"]
        },
        im3_ih: {
          text: "Just a few months ago, I spent the Chuseok holiday visiting my grandparents' house with my parents. Because everyone was busy with {{statusRole}}, it had been a while since we all got together. We helped prepare traditional dishes, caught up on family news, and laughed a lot. Afterward, I came back to {{livingHome}} feeling warm-hearted and refreshed.",
          koreanTranslation: "불과 몇 달 전 추석 연휴에 부모님과 함께 조부모님 댁에 다녀왔어요. 다들 {{statusRoleKo}} 때문에 바빠서 온 가족이 모인 게 꽤 오랜만이었거든요. 전통 음식을 함께 준비하고 가족 소식을 나누며 많이 웃었어요. 그 뒤에 마음이 따뜻해지고 기분도 상쾌해져서 {{livingHomeKo}}으로 돌아왔어요.",
          koreanTip: "warm-hearted, caught up on family news 표현을 활용하세요.",
          fillers: ["Just a few months ago,", "Afterward,"]
        }
      }
    },

    // (10) 집안일 (2문항)
    {
      id: "q-unexp-chore-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 집안일",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "Let's talk about household chores. What chores do you usually do at home, and how do you feel about doing them?",
      koreanSummary: "집안일에 대해 이야기해 봅시다. 집에서 주로 어떤 집안일을 하고, 기분은 어떤가요?",
      listenKeywords: ["chores", "at home", "feel about"],
      tenseAlert: "현재 시제 (청소기/설거지/빨래 + 음악 들으며 하기)",
      panicEscape: "At {{livingHome}}, I usually do the dishes and vacuum the floor. I listen to upbeat music while cleaning so it's not boring.",
      panicEscapeKo: "{{livingHomeKo}}에서 저는 보통 설거지를 하고 바닥 청소기를 돌려요. 청소할 때 신나는 음악을 들어서 지루하지 않아요.",
      storyRecyclingTip: "집안일 할 때 '음악을 틀어놓고 한다'고 말하면 취미(음악) 스토리로 연결됩니다!",
      keyVocab: [
        { word: "chores", pron: "초어즈", meaning: "집안일, 허드렛일" },
        { word: "vacuum the floor", pron: "배큠 더 플로어", meaning: "바닥을 진공청소기로 청소하다" },
        { word: "do the laundry", pron: "두 더 론드리", meaning: "빨래하다" }
      ],
      universalPattern: {
        im2: {
          text: "At {{livingHome}}, I do basic chores like washing the dishes, vacuuming the floor, and doing the laundry. Usually, I clean my room on Saturday mornings. To be honest, doing chores can be a little tiring, so I always turn on some upbeat music while cleaning. That makes it much more fun and helps me finish faster!",
          koreanTranslation: "{{livingHomeKo}}에서 저는 설거지, 바닥 청소기 돌리기, 빨래 같은 기본적인 집안일을 해요. 보통 토요일 아침에 방을 청소해요. 솔직히 집안일이 좀 피곤할 수 있어서, 청소할 때는 항상 신나는 음악을 틀어 놓아요. 그러면 훨씬 더 재밌고 빨리 끝낼 수 있거든요!",
          koreanTip: "dishes, vacuuming, laundry 3가지 + 음악 틀어놓고 하면 덜 지루하다는 마무리가 국룰입니다.",
          fillers: ["Usually,", "To be honest,"]
        },
        im3_ih: {
          text: "Since I'm {{livingDesc}}, I handle daily chores like doing the dishes, taking out the trash, and doing laundry. On weekends, I usually spend an hour vacuuming and organizing {{livingHome}}. Honestly, chores aren't my favorite thing to do, but I turn on my favorite playlist while I clean, which makes the time fly. Plus, coming home to a spotless room always puts me in a great mood!",
          koreanTranslation: "저는 {{livingDescKo}} 때문에 설거지, 쓰레기 버리기, 빨래 같은 매일 하는 집안일을 직접 처리해요. 주말에는 보통 한 시간 정도 청소기를 돌리고 {{livingHomeKo}}을 정리해요. 솔직히 집안일을 아주 좋아하는 건 아니지만 청소하면서 좋아하는 플레이리스트를 틀어두면 시간이 금방 가요. 게다가 깨끗하게 정돈된 방에 돌아오면 항상 기분이 좋아져요!",
          koreanTip: "makes the time fly, spotless room, puts me in a great mood 표현을 활용해 보세요.",
          fillers: ["Honestly,", "Plus,"]
        }
      }
    },
    {
      id: "q-unexp-chore-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 집안일",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about the last time you did a big cleaning or organized your home. What did you do?",
      koreanSummary: "가장 최근에 대청소를 하거나 집을 정리했던 경험에 대해 말해 주세요. 무엇을 했나요?",
      listenKeywords: ["big cleaning", "organized", "home"],
      tenseAlert: "과거 시제 필수! (cleaned, threw away, organized, felt)",
      panicEscape: "Last weekend, I did a big cleaning at {{livingHome}}. I threw away old clothes, organized my desk, and felt so proud.",
      panicEscapeKo: "지난 주말에 {{livingHomeKo}}에서 대청소를 했어요. 안 입는 옷을 버리고 책상을 정리했는데 정말 뿌듯했어요.",
      storyRecyclingTip: "계절이 바뀔 때 옷장 정리 + 책상 정리한 경험으로 과거 동사만 챙기세요.",
      keyVocab: [
        { word: "declutter", pron: "디클러터", meaning: "잡동사니를 치우다, 정리하다" },
        { word: "donate", pron: "도네이트", meaning: "기부하다" },
        { word: "proud", pron: "프라우드", meaning: "뿌듯한, 자랑스러운" }
      ],
      universalPattern: {
        im2: {
          text: "Last weekend, I did a big spring cleaning at {{livingHome}}. My closet and desk were getting very messy, so I spent three hours cleaning everything. First, I threw away old receipts and clothes I don't wear anymore. Then, I wiped the dust off my furniture and vacuumed the floor. When I finished, {{livingHome}} looked brand new, and I felt so proud!",
          koreanTranslation: "지난 주말에 {{livingHomeKo}}에서 봄맞이 대청소를 했어요. 옷장과 책상이 너무 어질러져서 세 시간 동안 싹 치웠어요. 먼저 오래된 영수증과 더 이상 안 입는 옷을 버렸어요. 그런 다음 가구 먼지를 닦고 바닥 청소기를 돌렸어요. 다 끝내고 나니 {{livingHomeKo}}이 새집 같아 보였고 정말 뿌듯했어요!",
          koreanTip: "안 입는 옷 버리기 → 먼지 닦기+청소기 → 새집 같아짐+뿌듯함 순서입니다.",
          fillers: ["Last weekend,", "First,", "Then,"]
        },
        im3_ih: {
          text: "Just a couple of weeks ago, I decided to do a major declutter of {{livingHome}}. I had piled up too many unused items over the past few months because of busy {{statusRole}}. I sorted through my closet, donated clothes in good condition, and neatly organized my desk. Once the whole space was spotless, I rewarded myself with iced coffee and {{hobbyPhrase}}!",
          koreanTranslation: "딱 몇 주 전에 {{livingHomeKo}}을 대대적으로 정리하기로 마음먹었어요. 바쁜 {{statusRoleKo}} 때문에 지난 몇 달간 안 쓰는 물건들을 너무 많이 쌓아두었거든요. 옷장을 싹 정리해서 상태가 좋은 옷들은 기부하고, 책상도 깔끔하게 정돈했어요. 집 전체가 티끌 없이 깨끗해지자 아이스 커피와 {{hobbyPhraseKo}}으로 나 자신에게 상을 주었어요!",
          koreanTip: "declutter, sorted through, rewarded myself 표현이 매우 자연스럽습니다.",
          fillers: ["Just a couple of weeks ago,", "Once"]
        }
      }
    },

    // (11) 음식/맛집·배달 (2문항)
    {
      id: "q-unexp-food-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 음식/배달",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "Let's talk about food and dining out. What kind of food do you like, and do you prefer eating at restaurants or ordering delivery?",
      koreanSummary: "음식과 외식에 대해 이야기해 봅시다. 어떤 음식을 좋아하고, 식당 식사와 배달 음식 중 무엇을 선호하나요?",
      listenKeywords: ["food", "restaurants", "ordering delivery"],
      tenseAlert: "현재 시제 (배달 앱 편리함 + 주말 맛집 방문)",
      panicEscape: "I love Korean food like kimchi stew and fried chicken. On weekdays I often order delivery, and on weekends I visit good restaurants.",
      panicEscapeKo: "저는 김치찌개나 치킨 같은 한식을 좋아해요. 평일에는 자주 배달을 시켜 먹고 주말에는 맛집에 가요.",
      storyRecyclingTip: "최신 트렌드 '배달 앱(delivery apps)' + 주말 맛집(여행·맛집 취미와 연결) 콤보로 말하세요.",
      keyVocab: [
        { word: "delivery app", pron: "딜리버리 앱", meaning: "배달 앱" },
        { word: "eat out", pron: "잇 아웃", meaning: "외식하다" },
        { word: "crave", pron: "크레이브", meaning: "몹시 먹고 싶어 하다" }
      ],
      universalPattern: {
        im2: {
          text: "I really love eating Korean food, especially fried chicken and spicy tteokbokki! On busy weekdays after {{statusRole}}, I prefer ordering food through a delivery app because it arrives at {{livingHome}} in 30 minutes and I don't have to wash dishes. However, on weekends, I like to eat out at popular restaurants with my friends.",
          koreanTranslation: "저는 한국 음식, 특히 치킨이랑 매콤한 떡볶이를 정말 좋아해요! {{statusRoleKo}}로 바쁜 평일에는 배달 앱으로 음식을 시켜 먹는 걸 선호해요. 30분 만에 {{livingHomeKo}}으로 도착하고 설거지를 안 해도 되니까요. 하지만 주말에는 친구들과 인기 있는 맛집에서 외식하는 걸 좋아해요.",
          koreanTip: "평일(배달 앱: 빠르고 설거지 없음) vs 주말(친구와 맛집 외식) 구도입니다.",
          fillers: ["On busy weekdays,", "However, on weekends,"]
        },
        im3_ih: {
          text: "To be honest, I'm a big foodie, and my favorite cuisine is Korean comfort food like kimchi stew and Korean BBQ. During the workweek, I rely heavily on food delivery apps because they're super fast and convenient when I'm tired. On weekends, though, I love exploring trendy restaurants with friends whenever we crave something special.",
          koreanTranslation: "솔직히 저는 엄청난 미식가인데, 가장 좋아하는 음식은 김치찌개나 삼겹살 같은 한국식 소울 푸드예요. 주중에는 피곤할 때 빠르고 편리해서 배달 앱에 많이 의존해요. 하지만 주말에 특별한 게 먹고 싶을 때는 친구들과 트렌디한 맛집을 탐방하는 걸 좋아해요.",
          koreanTip: "foodie, comfort food, rely heavily on 표현이 IH에 딱 맞습니다.",
          fillers: ["To be honest,", "On weekends, though,"]
        }
      }
    },
    {
      id: "q-unexp-food-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 음식/배달",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Tell me about a memorable meal you had at a restaurant recently. Where did you go and what did you eat?",
      koreanSummary: "최근에 식당에서 먹었던 기억에 남는 식사에 대해 말해 주세요. 어디에 갔고 무엇을 먹었나요?",
      listenKeywords: ["memorable meal", "restaurant", "what did you eat"],
      tenseAlert: "과거 시제 필수! (waited, ordered, tasted, took photos)",
      panicEscape: "Last weekend, I visited a famous pasta restaurant with my friend. The food tasted amazing and the atmosphere was great.",
      panicEscapeKo: "지난 주말에 친구와 유명한 파스타 맛집에 갔어요. 음식이 정말 맛있었고 분위기도 끝내줬어요.",
      storyRecyclingTip: "유명 맛집 웨이팅 → 파스타/스테이크/해산물 → 인생 맛집 등극 스토리입니다.",
      keyVocab: [
        { word: "wait in line", pron: "웨잇 인 라인", meaning: "줄 서서 기다리다" },
        { word: "mouth-watering", pron: "마우스 워터링", meaning: "군침이 도는" },
        { word: "ambiance", pron: "앰비언스", meaning: "(식당 등의) 분위기" }
      ],
      universalPattern: {
        im2: {
          text: "Last Saturday, I went to a popular Italian restaurant with my best friend. We had to wait in line for 20 minutes because it was so famous. When we got a table, we ordered cream pasta and wood-fired pizza. The food looked pretty and tasted delicious! We took lots of photos and had a wonderful dinner.",
          koreanTranslation: "지난 토요일에 가장 친한 친구와 인기 있는 이탈리안 레스토랑에 갔어요. 워낙 유명한 곳이라 20분 동안 줄을 서서 기다려야 했어요. 자리에 앉자마자 크림 파스타와 화덕 피자를 주문했어요. 음식 비주얼도 예쁘고 맛도 끝내줬어요! 사진도 많이 찍고 멋진 저녁을 먹었어요.",
          koreanTip: "맛집 20분 웨이팅 → 파스타·피자 주문 → 사진+맛있게 식사 순서입니다.",
          fillers: ["Last Saturday,", "When we got a table,"]
        },
        im3_ih: {
          text: "Oh, I recently had an unforgettable meal at a trendy restaurant I found on social media. My friend and I waited about 30 minutes to get in, but it was totally worth the wait. The ambiance was warm and cozy, and the pasta was mouth-watering. We finished every single bite and already promised to go back next month!",
          koreanTranslation: "아, 최근에 SNS에서 찾은 트렌디한 식당에서 잊을 수 없는 식사를 했어요. 친구랑 들어가려고 30분 정도 기다렸는데 기다릴 가치가 충분했어요. 분위기가 따뜻하고 아늑했으며 파스타는 정말 군침 도는 맛이었어요. 한 입도 남김없이 다 먹었고 다음 달에 또 가기로 약속했어요!",
          koreanTip: "worth the wait, ambiance, mouth-watering 표현을 활용하세요.",
          fillers: ["Oh,", "Totally worth the wait,"]
        }
      }
    },

    // (12) 인터넷·SNS·AI (3문항)
    {
      id: "q-unexp-internet-1",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 인터넷/SNS/AI",
      questionOrderHint: "돌발 콤보",
      questionType: "routine",
      questionTypeLabel: "루틴",
      evaQuestion: "How do you use the Internet in your daily life? What websites or apps do you visit most often?",
      koreanSummary: "일상에서 인터넷을 어떻게 사용하나요? 가장 자주 쓰는 웹사이트나 앱은 무엇인가요?",
      listenKeywords: ["Internet", "daily life", "apps"],
      tenseAlert: "현재 시제 (유튜브/검색/배달/쇼핑 앱)",
      panicEscape: "I use the Internet all day for searching information, watching YouTube, and shopping online. It makes my life super convenient.",
      panicEscapeKo: "저는 정보를 검색하고, 유튜브를 보고, 온라인 쇼핑을 하느라 하루 종일 인터넷을 써요. 삶이 정말 편리해졌어요.",
      storyRecyclingTip: "인터넷 질문에서도 유튜브/넷플릭스/음악 앱으로 취미 스토리를 재활용하세요.",
      keyVocab: [
        { word: "inconvenient", pron: "인컨비니언트", meaning: "불편한" },
        { word: "go-to app", pron: "고우 투 앱", meaning: "가장 자주 찾는(애용하는) 앱" },
        { word: "indispensable", pron: "인디스펜서블", meaning: "없어서는 안 될, 필수적인" }
      ],
      universalPattern: {
        im2: {
          text: "I use the Internet every single day on my phone and laptop. The apps I use the most are YouTube, KakaoTalk, and shopping apps. In the morning, I check the news and weather online. At night, I like to watch funny videos or {{hobbyVerb}}. Without the Internet, my daily life would be very inconvenient!",
          koreanTranslation: "저는 매일 휴대폰과 노트북으로 인터넷을 사용해요. 가장 많이 쓰는 앱은 유튜브, 카카오톡, 그리고 쇼핑 앱이에요. 아침에는 온라인으로 뉴스와 날씨를 확인해요. 밤에는 웃긴 영상을 보거나 {{hobbyVerbKo}}를 좋아해요. 인터넷이 없다면 제 일상은 정말 불편할 거예요!",
          koreanTip: "아침(뉴스/날씨) → 낮(메신저/검색) → 밤(유튜브/취미) 시간대별로 나누면 말하기 쉽습니다.",
          fillers: ["In the morning,", "At night,"]
        },
        im3_ih: {
          text: "Honestly, I'm connected to the Internet almost all day long. For {{statusRole}}, I constantly use search engines and email. Outside of that, my go-to apps are YouTube and streaming platforms where I can {{hobbyVerb}}. I also rely on food delivery and shopping apps because they save me so much time. The Internet has truly become an indispensable part of my routine.",
          koreanTranslation: "솔직히 저는 거의 하루 종일 인터넷에 연결되어 있어요. {{statusRoleKo}} 때문에 검색 엔진과 이메일을 끊임없이 사용해요. 그 외에 제가 가장 애용하는 앱은 유튜브와 {{hobbyVerbKo}}를 할 수 있는 스트리밍 플랫폼이에요. 시간을 정말 많이 아껴주기 때문에 음식 배달 앱과 쇼핑 앱에도 많이 의존해요. 인터넷은 정말 제 일상의 필수적인 부분이 되었어요.",
          koreanTip: "my go-to apps, indispensable part of my routine 같은 어휘가 IH에 잘 어울립니다.",
          fillers: ["Honestly,", "Outside of that,"]
        }
      }
    },
    {
      id: "q-unexp-internet-2",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 인터넷/SNS/AI",
      questionOrderHint: "돌발 콤보",
      questionType: "description",
      questionTypeLabel: "최신 트렌드",
      evaQuestion: "Nowadays, many people use social media and AI tools like ChatGPT. How do you use social media or AI in your daily life?",
      koreanSummary: "요즘 많은 사람들이 SNS와 ChatGPT 같은 AI 도구를 사용합니다. 일상에서 SNS나 AI를 어떻게 활용하나요?",
      listenKeywords: ["social media", "AI", "daily life"],
      tenseAlert: "현재 시제 (인스타그램으로 맛집/여행 검색 + AI로 요약/영어 공부)",
      panicEscape: "I use Instagram to find nice cafes, and I use AI tools like ChatGPT to summarize articles and practice English!",
      panicEscapeKo: "저는 예쁜 카페를 찾을 때 인스타그램을 쓰고, 글을 요약하거나 영어 연습을 할 때 ChatGPT 같은 AI 도구를 써요!",
      storyRecyclingTip: "2024~2026 최신 트렌드! SNS(맛집/정보 검색) + AI(번역/요약/공부 도우미) 조합이 가장 자연스럽습니다.",
      keyVocab: [
        { word: "AI assistant", pron: "에이아이 어시스턴트", meaning: "AI 비서" },
        { word: "summarize", pron: "서머라이즈", meaning: "요약하다" },
        { word: "browse", pron: "브라우즈", meaning: "둘러보다, 검색하다" }
      ],
      universalPattern: {
        im2: {
          text: "I use both social media and AI tools almost every day. On Instagram and YouTube, I browse trendy cafes, delicious restaurants, and travel tips. Also, I often use AI apps like ChatGPT for {{statusRole}}. For example, I ask AI to summarize long articles, translate English sentences, or give me quick ideas. It saves me a lot of time!",
          koreanTranslation: "저는 SNS와 AI 도구를 거의 매일 사용해요. 인스타그램과 유튜브에서는 트렌디한 카페, 맛집, 여행 팁을 둘러보아요. 또 {{statusRoleKo}}을 할 때 ChatGPT 같은 AI 앱을 자주 써요. 예를 들어 AI에게 긴 글을 요약해 달라고 하거나, 영어 문장을 번역하고, 빠른 아이디어를 달라고 해요. 시간을 정말 많이 아껴 줘요!",
          koreanTip: "SNS(카페/맛집/여행 팁) + AI(요약/번역/아이디어) 2가지로 나누어 말하세요.",
          fillers: ["Also,", "For example,"]
        },
        im3_ih: {
          text: "To be honest, social media and AI tools have become essential helpers in my routine. I mainly use Instagram to discover hidden local restaurants and keep up with friends' updates. Meanwhile, I use AI assistants like ChatGPT almost like a smart tutor during {{statusRole}}—helping me brainstorm ideas, proofread emails, and even practice English speaking! As long as we double-check the facts, AI is super helpful.",
          koreanTranslation: "솔직히 SNS와 AI 도구는 제 일상에서 필수적인 조력자가 되었어요. 주로 인스타그램은 숨은 동네 맛집을 찾고 친구들의 근황을 확인하는 데 써요. 한편 ChatGPT 같은 AI 비서는 {{statusRoleKo}} 중에 똑똑한 튜터처럼 활용하는데, 아이디어를 브레인스토밍하고 이메일을 교정하며 심지어 영어 말하기 연습까지 도와줘요! 사실 여부만 재확인한다면 AI는 정말 유용해요.",
          koreanTip: "brainstorm ideas, proofread, double-check the facts 표현이 최신 트렌드 고득점 포인트입니다.",
          fillers: ["To be honest,", "Meanwhile,"]
        }
      }
    },
    {
      id: "q-unexp-internet-3",
      category: "unexpected",
      isRecommendedSurvey: false,
      topic: "돌발: 인터넷/SNS/AI",
      questionOrderHint: "돌발 콤보",
      questionType: "past",
      questionTypeLabel: "과거경험",
      evaQuestion: "Have you ever experienced an Internet outage or a problem with your computer or phone? Tell me what happened.",
      koreanSummary: "인터넷이 끊기거나 컴퓨터/휴대폰에 문제가 생겼던 적이 있나요? 무슨 일이 있었는지 말해 주세요.",
      listenKeywords: ["Internet", "problem", "what happened"],
      tenseAlert: "과거 시제 필수! (disconnected, panicked, restarted, fixed)",
      panicEscape: "Last month, the Wi-Fi at {{livingHome}} suddenly stopped working, so I restarted the router and waited for it to reconnect.",
      panicEscapeKo: "지난달에 {{livingHomeKo}}의 와이파이가 갑자기 끊겨서 공유기를 재부팅하고 다시 연결될 때까지 기다렸어요.",
      storyRecyclingTip: "와이파이 끊김 → 당황 → 공유기 재부팅(restart the router) → 해결 순서로 쉽게 말하세요.",
      keyVocab: [
        { word: "outage", pron: "아우티지", meaning: "중단, 불통(정전/인터넷 끊김)" },
        { word: "router", pron: "라우터", meaning: "와이파이 공유기" },
        { word: "reconnect", pron: "리커넥트", meaning: "다시 연결하다" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, last month the Wi-Fi at {{livingHome}} suddenly stopped working in the evening. I was in the middle of {{hobbyPhrase}}, so I was really frustrated! At first, I used my smartphone's mobile data. Then I unplugged the Wi-Fi router, waited 30 seconds, and plugged it back in. Thankfully, the Internet reconnected right away!",
          koreanTranslation: "네, 지난달 저녁에 {{livingHomeKo}}의 와이파이가 갑자기 작동을 멈췄어요. 한창 {{hobbyPhraseKo}}을 하던 중이라 정말 답답했어요! 처음엔 스마트폰 데이터를 썼어요. 그러다 와이파이 공유기 플러그를 뽑고 30초 기다렸다가 다시 꽂았어요. 다행히 인터넷이 금방 다시 연결되었어요!",
          koreanTip: "와이파이 끊김 → 데이터 사용 → 공유기 껐다 켜기 → 해결 순서입니다.",
          fillers: ["Yes,", "At first,", "Thankfully,"]
        },
        im3_ih: {
          text: "Actually, I had a frustrating Internet outage at {{livingHome}} a few weeks ago. Right when I needed to finish something important for {{statusRole}}, the Wi-Fi signal suddenly dropped. I panicked for a minute, switched to my phone's hotspot, and called the Internet service center. They helped me reset the router remotely, and everything went back to normal within 20 minutes. That really showed me how dependent we are on the Internet!",
          koreanTranslation: "사실 몇 주 전에 {{livingHomeKo}}에서 답답한 인터넷 불통을 겪었어요. {{statusRoleKo}} 때문에 중요한 걸 마쳐야 하는 바로 그 순간에 와이파이 신호가 갑자기 끊겼거든요. 잠시 당황했지만 휴대폰 핫스팟으로 전환하고 인터넷 고객센터에 전화했어요. 상담원이 원격으로 공유기 재설정을 도와주셔서 20분 만에 모든 게 정상으로 돌아왔어요. 우리가 인터넷에 얼마나 의존하는지 실감했어요!",
          koreanTip: "hotspot, remotely, went back to normal 표현이 자연스럽습니다.",
          fillers: ["Actually,", "Within 20 minutes,"]
        }
      }
    },

    // ================= 4. 롤플레이 11-12-13 (4세트 = 12문항) =================
    // 세트 1: 가구/물건 구매 + 파손
    {
      id: "q-rp-1-11",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 1: 가구/물건 구매",
      questionOrderHint: "Q11",
      questionType: "roleplay_ask",
      questionTypeLabel: "질문하기 (3~4개)",
      evaQuestion: "I'd like to give you a situation and ask you to act it out. You want to buy a new desk or chair for your home. Call a furniture store and ask three or four questions about the item, price, and delivery.",
      koreanSummary: "[상황극] 집에 둘 새 책상이나 의자를 사려고 합니다. 가구점에 전화해 제품, 가격, 배송 등에 대해 3~4가지 질문하세요.",
      listenKeywords: ["buy a new desk", "furniture store", "three or four questions"],
      tenseAlert: "의문문 어순! (Do you have ~? / How much ~? / Is delivery free?)",
      panicEscape: "Hello, I'd like to buy a desk for {{livingHome}}. Do you have white wooden desks in stock? How much is it, and is delivery free?",
      panicEscapeKo: "안녕하세요, {{livingHomeKo}}에 둘 책상을 사고 싶어요. 화이트 원목 책상 재고가 있나요? 얼마인가요, 그리고 배송은 무료인가요?",
      storyRecyclingTip: "물건 구매 Q11 만능 4질문: ① 재고 있나요? ② 얼마인가요? ③ 배송 무료인가요 / 얼마나 걸리나요? ④ 보증/교환 되나요?",
      keyVocab: [
        { word: "in stock", pron: "인 스탁", meaning: "재고가 있는" },
        { word: "delivery fee", pron: "딜리버리 피", meaning: "배송비" },
        { word: "warranty", pron: "워런티", meaning: "품질 보증(기간)" }
      ],
      universalPattern: {
        im2: {
          text: "Hello! I'm calling because I want to buy a new desk for {{livingHome}}. Could I ask you three or four questions? First, do you have modern white desks in stock right now? Second, how much is it? Third, how long does delivery take, and is there a delivery fee? Finally, if I don't like it, can I return or exchange it? Thank you!",
          koreanTranslation: "안녕하세요! {{livingHomeKo}}에 둘 새 책상을 사고 싶어서 전화했어요. 서너 가지 질문 좀 드려도 될까요? 첫째, 지금 모던한 화이트 책상 재고가 있나요? 둘째, 가격이 얼마인가요? 셋째, 배송은 얼마나 걸리고 배송비가 있나요? 마지막으로 마음에 안 들면 반품이나 교환이 가능한가요? 감사합니다!",
          koreanTip: "First, Second, Third, Finally 4가지 의문문을 또박또박 던지세요.",
          fillers: ["Hello!", "First,", "Finally,"]
        },
        im3_ih: {
          text: "Hi there! I saw a study desk on your website and I'm interested in buying it for {{livingHome}}. Could I ask a few quick questions before placing an order? First of all, is the white model currently in stock? Also, what's the total price including assembly and delivery? How many days does shipping usually take, and do you offer a one-year warranty? Thanks so much!",
          koreanTranslation: "안녕하세요! 웹사이트에서 공부용 책상을 봤는데 {{livingHomeKo}}에 두려고 구매를 고민 중이에요. 주문하기 전에 간단히 몇 가지만 여쭤봐도 될까요? 우선 화이트 모델 재고가 현재 있나요? 또 조립과 배송을 포함한 총 가격이 얼마인가요? 배송은 보통 며칠 걸리고 1년 무상 보증도 제공되나요? 정말 감사합니다!",
          koreanTip: "placing an order, assembly and delivery, warranty 표현이 아주 자연스럽습니다.",
          fillers: ["Hi there!", "First of all,", "Also,"]
        }
      }
    },
    {
      id: "q-rp-1-12",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 1: 가구/물건 구매",
      questionOrderHint: "Q12",
      questionType: "roleplay_solve",
      questionTypeLabel: "문제해결 + 대안 2개",
      evaQuestion: "Oh, no. There is a problem with the desk you bought. When it arrived at your home, you noticed a big scratch and a broken leg. Call the store to explain the problem and offer two or three solutions.",
      koreanSummary: "[상황극] 주문한 책상이 집에 도착했는데 큰 흠집이 있고 다리가 부러져 있습니다. 가게에 전화해 상황을 설명하고 2~3가지 해결책을 제시하세요.",
      listenKeywords: ["problem", "scratch", "broken", "solutions"],
      tenseAlert: "현재/요청 표현 (It arrived damaged / Can you exchange ~ or give a refund?)",
      panicEscape: "Hello, I received my desk today, but it has a big scratch and a broken leg. Could you exchange it for a new one, or give me a full refund?",
      panicEscapeKo: "안녕하세요, 오늘 책상을 받았는데 큰 흠집이 있고 다리가 부러져 있어요. 새 제품으로 교환해 주시거나 전액 환불해 주실 수 있나요?",
      storyRecyclingTip: "물건 파손 Q12 만능 대안 2~3개: ① 새 제품 교환 ② 전액 환불 ③ 수리 기사 방문/부분 할인",
      keyVocab: [
        { word: "damaged", pron: "대미지드", meaning: "손상된, 파손된" },
        { word: "exchange", pron: "익스체인지", meaning: "교환하다" },
        { word: "full refund", pron: "풀 리펀드", meaning: "전액 환불" }
      ],
      universalPattern: {
        im2: {
          text: "Hello, I bought a desk from your store and it just arrived at {{livingHome}} today. However, there is a big problem! When I opened the box, I saw a huge scratch on the top and one leg was broken. I'm really disappointed. I'd like to ask for two solutions: first, could you pick this up and send me a brand new desk? Or second, if it's out of stock, could you please give me a full refund? Please let me know!",
          koreanTranslation: "안녕하세요, 귀사 매장에서 책상을 샀는데 오늘 막 {{livingHomeKo}}에 도착했어요. 그런데 큰 문제가 있어요! 상자를 열어보니 상판에 큰 흠집이 있고 다리 하나가 부러져 있었어요. 정말 실망스럽네요. 두 가지 해결책을 요청드리고 싶어요: 첫째, 이 제품을 수거해 가시고 새 책상으로 보내주실 수 있나요? 아니면 둘째, 재고가 없다면 전액 환불해 주실 수 있을까요? 연락 부탁드립니다!",
          koreanTip: "문제 설명(scratch + broken leg) → 대안 1(새 제품 교환) → 대안 2(전액 환불) 순서입니다.",
          fillers: ["Hello,", "However,"]
        },
        im3_ih: {
          text: "Hi, I'm calling about a desk I ordered from your store, which was just delivered to {{livingHome}}. Unfortunately, it arrived damaged—there's a deep scratch on the surface and one of the legs is cracked. Since I need a desk right away for {{statusRole}}, I'd like to suggest a couple of options. First, can you send a replacement desk as soon as possible? Otherwise, I'd like a full refund, or at least a partial discount if you can send someone to repair it. Which solution works best?",
          koreanTranslation: "안녕하세요, 귀사에서 주문한 책상이 방금 {{livingHomeKo}}으로 배송되었는데 그 건으로 전화드렸어요. 안타깝게도 파손된 채 도착했네요—상판에 깊은 흠집이 있고 다리 중 하나에 금이 갔어요. {{statusRoleKo}} 때문에 책상이 당장 필요해서 몇 가지 해결책을 제안하고 싶어요. 첫째, 가능한 한 빨리 교환품을 보내주실 수 있나요? 그게 안 된다면 전액 환불을 받거나, 수리 기사를 보내주신다면 최소한 부분 할인이라도 받고 싶어요. 어떤 방법이 가장 좋을까요?",
          koreanTip: "replacement, partial discount 표현이 IH 감점 없는 깔끔한 해결을 보여줍니다.",
          fillers: ["Unfortunately,", "Otherwise,"]
        }
      }
    },
    {
      id: "q-rp-1-13",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 1: 가구/물건 구매",
      questionOrderHint: "Q13",
      questionType: "roleplay_past",
      questionTypeLabel: "관련 과거경험",
      evaQuestion: "Have you ever bought something online or at a store that turned out to be broken or defective? Tell me what happened and how you solved it.",
      koreanSummary: "과거에 온라인이나 매장에서 산 물건이 고장 나거나 불량이었던 적이 있나요? 무슨 일이었고 어떻게 해결했는지 말해 주세요.",
      listenKeywords: ["broken", "defective", "solved it"],
      tenseAlert: "과거 시제 필수! (ordered, noticed, took a photo, exchanged)",
      panicEscape: "Yes, last year I bought wireless earphones online, and one side didn't work. I contacted customer service and got a free replacement.",
      panicEscapeKo: "네, 작년에 온라인으로 무선 이어폰을 샀는데 한쪽이 안 들렸어요. 고객센터에 연락해서 무료로 새 제품으로 교환받았어요.",
      storyRecyclingTip: "온라인 쇼핑 불량 → 사진/영상 찍음 → 고객센터 문의 → 무료 교환 완료 4단계입니다.",
      keyVocab: [
        { word: "defective", pron: "디펙티브", meaning: "결함이 있는, 불량의" },
        { word: "customer service", pron: "커스터머 서비스", meaning: "고객센터" },
        { word: "replacement", pron: "리플레이스먼트", meaning: "교환품, 대체품" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, I had a similar experience last year when I bought wireless earphones online. When the package arrived at {{livingHome}}, I tried them on, but the left earphone didn't turn on at all! I was upset, so I took a short video and contacted customer service right away. Thankfully, they apologized and sent me a brand new pair for free two days later.",
          koreanTranslation: "네, 작년에 온라인으로 무선 이어폰을 샀을 때 비슷한 경험을 했어요. 택배가 {{livingHomeKo}}에 도착해서 써봤는데 왼쪽 이어폰이 아예 켜지지 않는 거예요! 속상해서 짧은 영상을 찍어 바로 고객센터에 연락했어요. 다행히 사과하면서 이틀 뒤에 무료로 새 제품을 보내주었어요.",
          koreanTip: "불량 발견 → 영상 촬영+고객센터 연락 → 무료 새 제품 수령 순서입니다.",
          fillers: ["Yes,", "Thankfully,"]
        },
        im3_ih: {
          text: "Actually, something very similar happened to me about six months ago. I ordered a Bluetooth speaker online, and when it arrived, it wouldn't charge at all. At first, I was pretty annoyed, so I immediately took photos of the defective item and submitted a return request on the app. The seller responded quickly, picked up the broken one the next day, and shipped a working replacement right away.",
          koreanTranslation: "사실 약 6개월 전에 아주 비슷한 일이 있었어요. 온라인으로 블루투스 스피커를 주문했는데 도착해 보니 충전이 전혀 안 되는 거예요. 처음엔 꽤 짜증이 나서 즉시 불량 제품 사진을 찍고 앱에서 반품 요청을 넣었어요. 판매자가 빠르게 응답해 다음 날 고장 난 제품을 수거해 가고 바로 정상 작동하는 교환품을 보내주었어요.",
          koreanTip: "submitted a return request, defective item 표현을 쓰세요.",
          fillers: ["Actually,", "At first,"]
        }
      }
    },

    // 세트 2: 친구 초대 + 약속 변경
    {
      id: "q-rp-2-11",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 2: 친구 초대/약속",
      questionOrderHint: "Q11",
      questionType: "roleplay_ask",
      questionTypeLabel: "질문하기 (3~4개)",
      evaQuestion: "You want to invite your friend to your home for dinner this weekend. Call your friend and ask three or four questions about their schedule, food preferences, and what to do.",
      koreanSummary: "[상황극] 이번 주말 친구를 집으로 초대해 저녁을 먹으려 합니다. 친구에게 전화해 일정, 음식 취향, 할 일 등에 대해 3~4가지 질문하세요.",
      listenKeywords: ["invite your friend", "dinner", "three or four questions"],
      tenseAlert: "의문문 어순! (Are you free ~? / What kind of food ~? / What time ~?)",
      panicEscape: "Hey! Are you free this Saturday evening? Do you want to come over to {{livingHome}} for dinner? What food do you want to eat?",
      panicEscapeKo: "야, 이번 토요일 저녁에 시간 돼? {{livingHomeKo}}에 저녁 먹으러 놀러 올래? 무슨 음식 먹고 싶어?",
      storyRecyclingTip: "친구 초대 Q11: ① 토요일 시간 되니? ② 몇 시가 좋니? ③ 치킨/파스타 중 뭐 먹고 싶니? ④ 알레르기 있니?",
      keyVocab: [
        { word: "come over", pron: "컴 오버", meaning: "(집에) 놀러 오다" },
        { word: "allergy", pron: "알러지", meaning: "알레르기" },
        { word: "hang out", pron: "행 아웃", meaning: "어울려 놀다" }
      ],
      universalPattern: {
        im2: {
          text: "Hey, it's me! I want to invite you to {{livingHome}} for dinner this weekend. Can I ask you a few questions? First, are you free this Saturday evening? Second, what time is best for you to come over? Third, do you prefer pizza or Korean fried chicken for dinner? Finally, do you want to watch a fun movie together after eating? Call me back!",
          koreanTranslation: "야, 나야! 이번 주말에 {{livingHomeKo}}에 저녁 먹으러 초대하고 싶어. 몇 가지 물어봐도 될까? 첫째, 이번 주 토요일 저녁에 시간 돼? 둘째, 몇 시에 놀러 오는 게 제일 좋아? 셋째, 저녁으로 피자랑 치킨 중에 뭐가 더 좋아? 마지막으로 밥 먹고 같이 재밌는 영화 한 편 볼래? 다시 전화해!",
          koreanTip: "토요일 시간 → 몇 시 → 피자/치킨 선택 → 영화 보기 4가지 질문입니다.",
          fillers: ["Hey, it's me!", "Finally,"]
        },
        im3_ih: {
          text: "Hey! How's it going? I'm thinking of hosting a small dinner at {{livingHome}} this weekend and wanted to invite you. First, are you available this Saturday around 6 p.m.? Also, what kind of food are you craving—should we order in Korean food or cook pasta? Do you have any food allergies I should know about? Lastly, should we play board games or watch Netflix afterward? Let me know!",
          koreanTranslation: "야, 잘 지내? 이번 주말에 {{livingHomeKo}}에서 소소하게 저녁 모임을 하려고 하는데 너를 초대하고 싶어서. 우선 이번 주 토요일 오후 6시쯤 시간 괜찮아? 또 어떤 음식이 당겨—한식을 시켜 먹을까, 아니면 파스타를 만들어 먹을까? 내가 알아둬야 할 음식 알레르기 있어? 마지막으로 식사 후에 보드게임을 할까, 넷플릭스를 볼까? 알려줘!",
          koreanTip: "hosting a small dinner, craving, allergies 표현이 매우 자연스럽습니다.",
          fillers: ["Hey! How's it going?", "Lastly,"]
        }
      }
    },
    {
      id: "q-rp-2-12",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 2: 친구 초대/약속",
      questionOrderHint: "Q12",
      questionType: "roleplay_solve",
      questionTypeLabel: "문제해결 + 대안 2개",
      evaQuestion: "Oh, no. Something unexpected came up, and you cannot host your friend at your home this weekend. Call your friend to explain the situation and offer two or three alternatives.",
      koreanSummary: "[상황극] 갑작스러운 일이 생겨 이번 주말 친구를 집에 초대할 수 없게 되었습니다. 친구에게 상황을 설명하고 2~3가지 대안을 제시하세요.",
      listenKeywords: ["unexpected came up", "cannot host", "alternatives"],
      tenseAlert: "사과 + 이유 + 대안 2개 (밖에서 만나기 / 다음 주로 미루기)",
      panicEscape: "I'm so sorry, something urgent came up at {{livingHome}}. How about meeting at a nice restaurant instead, or moving our dinner to next Saturday?",
      panicEscapeKo: "정말 미안해, {{livingHomeKo}}에 급한 일이 생겼어. 대신 밖의 맛집에서 만나거나 다음 주 토요일로 미루는 건 어때?",
      storyRecyclingTip: "집 초대 취소 이유: '집 수도/보일러 수리' 또는 '가족 행사' + 대안(식당에서 만나기 / 다음 주)",
      keyVocab: [
        { word: "urgent", pron: "어전트", meaning: "긴급한, 급한" },
        { word: "reschedule", pron: "리스케줄", meaning: "일정을 다시 잡다" },
        { word: "treat you", pron: "트릿 유", meaning: "내가 한턱내다" }
      ],
      universalPattern: {
        im2: {
          text: "Hey, I'm so sorry! Something urgent just came up, and I can't invite you to {{livingHome}} this Saturday because my sink needs urgent repair! I feel terrible about canceling. How about these two options: first, we can still meet this Saturday and eat dinner at a nice restaurant instead—I'll treat you! Or second, we can reschedule our home dinner to next Saturday. Which one do you prefer?",
          koreanTranslation: "야, 정말 미안해! 갑자기 급한 일이 생겨서 이번 주 토요일에 {{livingHomeKo}}에 너를 초대할 수가 없게 됐어. 싱크대를 급하게 수리해야 하거든! 취소하게 돼서 너무 미안해. 이 두 가지 방법 중 어떤 게 나을까: 첫째, 이번 주 토요일에 그냥 만나서 대신 좋은 식당에서 저녁 먹는 거야—내가 살게! 아니면 둘째, 집들이 저녁을 다음 주 토요일로 미룰 수도 있어. 어느 게 더 좋아?",
          koreanTip: "싱크대 수리 때문이라고 둘러대고 → 식당에서 만나기(내가 삼) / 다음 주로 미루기 2개 제시!",
          fillers: ["Hey, I'm so sorry!", "I feel terrible about canceling."]
        },
        im3_ih: {
          text: "Hey, I'm calling with some bad news about our plans this Saturday. Unfortunately, a sudden plumbing issue came up at {{livingHome}}, so I won't be able to host you this weekend. I'm really sorry for the last-minute change! To make up for it, I have two alternatives. First, why don't we meet at that trendy pasta place downtown instead—dinner is on me! Or if you'd still prefer a cozy night in, we could push it back to next Saturday. Let me know what works best!",
          koreanTranslation: "야, 이번 토요일 약속에 대해 안 좋은 소식이 있어서 전화했어. 안타깝게도 {{livingHomeKo}}에 갑작스러운 배관 문제가 생겨서 이번 주말엔 집으로 초대할 수가 없게 됐어. 막판에 변경해서 정말 미안해! 만회하려고 두 가지 대안을 생각해 봤어. 첫째, 대신 시내에 있는 그 트렌디한 파스타 맛집에서 만나는 건 어때—저녁은 내가 쏠게! 아니면 여전히 아늑한 홈파티가 좋다면 다음 주 토요일로 미루자. 너한테 편한 걸로 알려줘!",
          koreanTip: "last-minute change, make up for it, dinner is on me 표현이 IH 감점 없이 완벽합니다.",
          fillers: ["Unfortunately,", "To make up for it,"]
        }
      }
    },
    {
      id: "q-rp-2-13",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 2: 친구 초대/약속",
      questionOrderHint: "Q13",
      questionType: "roleplay_past",
      questionTypeLabel: "관련 과거경험",
      evaQuestion: "Have you ever had to cancel or change plans with a friend at the last minute? Tell me what happened.",
      koreanSummary: "과거에 친구와의 약속을 막판에 취소하거나 변경해야 했던 적이 있나요? 무슨 일이 있었는지 말해 주세요.",
      listenKeywords: ["cancel or change plans", "last minute", "what happened"],
      tenseAlert: "과거 시제 필수! (caught a cold, called, understood, met)",
      panicEscape: "Yes, last winter I caught a bad cold right before meeting my friend, so we moved our plans to the next weekend.",
      panicEscapeKo: "네, 지난겨울 친구를 만나기 직전에 심한 감기에 걸려서 약속을 다음 주말로 미룬 적이 있어요.",
      storyRecyclingTip: "돌발 '병원/감기' 스토리를 그대로 연결해 약속을 다음 주로 미루고 내가 커피를 샀다고 말하세요.",
      keyVocab: [
        { word: "last minute", pron: "라스트 미닛", meaning: "막판에, 직전에" },
        { word: "understanding", pron: "언더스탠딩", meaning: "이해심이 많은" },
        { word: "make up for", pron: "메이크 업 포", meaning: "~을 만회하다, 보상하다" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, last winter I had to cancel plans with my close friend at the last minute. On the morning we were supposed to meet, I woke up with a high fever and a bad sore throat. I called my friend right away and apologized. Thankfully, she was very understanding and told me to rest. The next weekend, I treated her to coffee to make up for it!",
          koreanTranslation: "네, 지난겨울에 친한 친구와의 약속을 막판에 취소해야 했던 적이 있어요. 만나기로 한 날 아침에 고열과 심한 목감기로 일어났거든요. 바로 친구에게 전화해서 사과했어요. 다행히 친구가 이해심이 많아서 푹 쉬라고 해 주었어요. 다음 주말에 미안한 마음을 담아 친구에게 커피를 샀어요!",
          koreanTip: "약속 당일 고열 → 즉시 전화 사과 → 친구의 이해 → 다음 주 커피 대접 순서입니다.",
          fillers: ["Yes,", "Thankfully,"]
        },
        im3_ih: {
          text: "Actually, that happened to me about six months ago. I was supposed to meet my friend for dinner, but suddenly I had an urgent issue with {{statusRole}} and couldn't leave on time. I felt terrible calling her just two hours before our plans, but she was super kind and understanding. We rescheduled for the following Friday, and I treated her to a delicious meal to make up for it.",
          koreanTranslation: "사실 약 6개월 전에 그런 일이 있었어요. 친구랑 저녁을 먹기로 했는데 갑자기 {{statusRoleKo}}에 급한 일이 생겨서 제시간에 나올 수가 없었거든요. 약속 두 시간 전에 전화하려니 너무 미안했지만, 친구가 정말 다정하게 이해해 주었어요. 다음 주 금요일로 다시 약속을 잡았고 미안해서 맛있는 식사를 대접했어요.",
          koreanTip: "was supposed to, rescheduled, make up for it 표현이 깔끔합니다.",
          fillers: ["Actually,", "Thankfully,"]
        }
      }
    },

    // 세트 3: 호텔 예약 + 방 문제
    {
      id: "q-rp-3-11",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 3: 호텔 예약",
      questionOrderHint: "Q11",
      questionType: "roleplay_ask",
      questionTypeLabel: "질문하기 (3~4개)",
      evaQuestion: "I'd like to give you a situation and ask you to act it out. You want to book a hotel room for a weekend trip. Call the hotel front desk and ask three or four questions about the room, price, and facilities.",
      koreanSummary: "[상황극] 주말 여행을 위해 호텔에 전화해 객실, 가격, 편의시설 등에 대해 3~4가지 질문하세요.",
      listenKeywords: ["book a hotel", "call", "three or four questions"],
      tenseAlert: "의문문 어순 주의! (Do you have ~? / How much is ~? / Is ~ included?)",
      panicEscape: "Hi, I'd like to book a room this weekend. Do you have any rooms available? How much is it per night? And is breakfast included?",
      panicEscapeKo: "안녕하세요, 이번 주말 방을 예약하고 싶어요. 빈방이 있나요? 하룻밤에 얼마인가요? 그리고 조식이 포함되어 있나요?",
      storyRecyclingTip: "Q11 만능 질문 4종: ① 빈방 있나요? ② 1박 얼마인가요? ③ 조식/주차 포함인가요? ④ 체크인 몇 시인가요?",
      keyVocab: [
        { word: "available", pron: "어베일러블", meaning: "이용 가능한, 빈방이 있는" },
        { word: "per night", pron: "퍼 나이트", meaning: "1박당" },
        { word: "included", pron: "인클루디드", meaning: "포함된" },
        { word: "early check-in", pron: "얼리 체크인", meaning: "조기 체크인" }
      ],
      universalPattern: {
        im2: {
          text: "Hello! I'm calling to book a room for this weekend. Could you help me with a few questions? First, do you have any double rooms available for this Saturday? Second, how much is the room per night? Third, is breakfast included in the price? Finally, what time is check-in and check-out? Thank you!",
          koreanTranslation: "안녕하세요! 이번 주말 객실을 예약하려고 전화했어요. 몇 가지 질문 좀 드려도 될까요? 첫째, 이번 주 토요일에 예약 가능한 더블룸이 있나요? 둘째, 1박 요금이 얼마인가요? 셋째, 가격에 조식이 포함되어 있나요? 마지막으로 체크인과 체크아웃 시간은 몇 시인가요? 감사합니다!",
          koreanTip: "First, Second, Third, Finally를 붙여서 4개 질문을 또박또박 의문문으로 말하세요.",
          fillers: ["Hello!", "First,", "Finally,"]
        },
        im3_ih: {
          text: "Hi there! I'm planning a weekend trip and I'd like to book a room at your hotel. Could I ask you a few quick questions before making a reservation? First of all, do you have any ocean-view rooms available this Saturday? Also, what's the total rate per night, including taxes? Does that include breakfast and free parking? Lastly, is it possible to get an early check-in around 1 p.m.? Thanks so much!",
          koreanTranslation: "안녕하세요! 주말 여행을 계획 중이라 호텔 방을 예약하고 싶은데요. 예약하기 전에 간단히 몇 가지만 여쭤봐도 될까요? 우선 이번 토요일에 이용 가능한 오션뷰 객실이 있나요? 또 세금을 포함한 1박 총 요금이 얼마인가요? 거기에 조식과 무료 주차도 포함되나요? 마지막으로 오후 1시쯤 얼리 체크인이 가능할까요? 정말 감사합니다!",
          koreanTip: "Could I ask you a few quick questions~, total rate including taxes 등 정중한 전화 영어 톤을 살리세요.",
          fillers: ["Hi there!", "First of all,", "Lastly,"]
        }
      }
    },
    {
      id: "q-rp-3-12",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 3: 호텔 예약",
      questionOrderHint: "Q12",
      questionType: "roleplay_solve",
      questionTypeLabel: "문제해결 + 대안 2개",
      evaQuestion: "I'm sorry, there is a problem with your reservation. You booked a room for this weekend, but the hotel is completely full due to a system error. Explain the situation to your friend and offer two or three alternatives.",
      koreanSummary: "[상황극] 시스템 오류로 호텔 방이 꽉 찼습니다. 친구에게 상황을 설명하고 대안 2~3가지를 제시하세요.",
      listenKeywords: ["problem", "completely full", "alternatives"],
      tenseAlert: "현재/미래 제안 (Why don't we ~? / How about ~?)",
      panicEscape: "Hey! Bad news—the hotel is full because of a system error. How about booking another hotel nearby, or changing our trip to next weekend?",
      panicEscapeKo: "야, 안 좋은 소식이 있어. 시스템 오류 때문에 호텔이 꽉 찼대. 근처 다른 호텔을 예약하거나, 다음 주말로 여행을 미루는 건 어때?",
      storyRecyclingTip: "Q12 만능 대안 2개 공식: ① 근처 다른 곳 찾기 (How about ~?) ② 다음 주로 일정 미루기 (Or we could ~)",
      keyVocab: [
        { word: "system error", pron: "시스템 에러", meaning: "시스템 오류" },
        { word: "sold out", pron: "솔드 아웃", meaning: "매진된, 만실인" },
        { word: "alternative", pron: "얼터너티브", meaning: "대안, 선택지" },
        { word: "push ~ back", pron: "푸시 백", meaning: "(일정을) 뒤로 미루다" }
      ],
      universalPattern: {
        im2: {
          text: "Hey, it's me! I have bad news about our trip this weekend. I just called the hotel, and they said our room was canceled because of a system error! Now the hotel is completely full. I'm really sorry! How about this: first, we can look for another hotel nearby right now. Or second, we can change our trip to next weekend instead. Which option do you prefer? Call me back!",
          koreanTranslation: "야, 나야! 이번 주말 여행에 안 좋은 소식이 있어. 방금 호텔에 전화했는데 시스템 오류로 우리 방이 취소됐대! 지금 호텔이 완전히 꽉 찼어. 정말 미안해! 이건 어때: 첫째, 지금 당장 근처의 다른 호텔을 찾아볼 수 있어. 아니면 둘째, 대신 다음 주말로 여행을 바꿀 수도 있어. 어떤 게 더 좋아? 다시 전화해 줘!",
          koreanTip: "사과 + 문제 설명(system error, full) + 대안 1(다른 호텔) + 대안 2(다음 주 변경) + 선택 묻기!",
          fillers: ["Hey, it's me!", "I'm really sorry!"]
        },
        im3_ih: {
          text: "Hey! I'm calling because something unexpected came up with our hotel reservation. The hotel just told me there was a booking system error, and they're completely sold out this weekend! I feel terrible about this, so I thought of two alternatives. First, why don't we book a nice Airbnb nearby instead? Second, if you're okay with it, we could push the trip back to next weekend when the hotel has rooms. Let me know which one works better for you!",
          koreanTranslation: "야! 호텔 예약에 예상치 못한 문제가 생겨서 전화했어. 호텔 측에서 예약 시스템 오류가 있었고 이번 주말엔 방이 완전히 매진됐다고 방금 알려왔어! 정말 미안해서 두 가지 대안을 생각해 봤어. 첫째, 대신 근처에 괜찮은 에어비앤비를 예약하는 건 어때? 둘째, 네가 괜찮다면 호텔에 빈방이 있는 다음 주말로 여행을 미룰 수도 있어. 너한테 어느 쪽이 더 나은지 알려줘!",
          koreanTip: "something unexpected came up, alternatives, push the trip back 표현이 IM3~IH의 핵심입니다.",
          fillers: ["Hey!", "I feel terrible about this,"]
        }
      }
    },
    {
      id: "q-rp-3-13",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 3: 호텔 예약",
      questionOrderHint: "Q13",
      questionType: "roleplay_past",
      questionTypeLabel: "관련 과거경험",
      evaQuestion: "Have you ever experienced a similar problem while traveling or making a reservation? Tell me what happened and how you solved it.",
      koreanSummary: "여행이나 예약 중 비슷한 문제를 겪었던 적이 있나요? 무슨 일이었고 어떻게 해결했는지 말해 주세요.",
      listenKeywords: ["similar problem", "reservation", "solved it"],
      tenseAlert: "과거 시제 필수! (booked, arrived, offered, upgraded)",
      panicEscape: "Yes, last year my hotel reservation had a mistake, so I talked to the manager and they gave me a different room.",
      panicEscapeKo: "네, 작년에 호텔 예약에 실수가 있어서 매니저와 이야기했더니 다른 방을 주셨어요.",
      storyRecyclingTip: "예약 문제 해결 경험은 '매니저에게 침착하게 설명해서 다른 방/업그레이드를 받았다'로 통일하세요.",
      keyVocab: [
        { word: "confirmation", pron: "컨퍼메이션", meaning: "예약 확인(서)" },
        { word: "double-check", pron: "더블 체크", meaning: "재확인하다" },
        { word: "mix-up", pron: "믹스 업", meaning: "착오, 혼선" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, I had a similar problem last year when I traveled to Busan. When I arrived at the hotel, my reservation wasn't in their computer! I was really surprised and worried. I showed my confirmation email to the staff, and they apologized. Fortunately, they found one empty room and gave it to me. After that, I always double-check my reservations before leaving!",
          koreanTranslation: "네, 작년에 부산 여행 갔을 때 비슷한 문제를 겪었어요. 호텔에 도착했는데 제 예약이 컴퓨터에 없는 거예요! 정말 놀라고 걱정됐어요. 직원에게 예약 확인 이메일을 보여주자 사과했어요. 다행히 빈방 하나를 찾아서 제게 주었어요. 그 뒤로는 출발하기 전에 항상 예약을 두 번씩 확인해요!",
          koreanTip: "예약 누락 → 확인 이메일 제시 → 빈방 제공 → 교훈(double-check) 순서로 말하세요.",
          fillers: ["Yes,", "Fortunately,"]
        },
        im3_ih: {
          text: "Actually, a very similar thing happened to me about a year ago on a trip to Busan. When I got to the hotel, the front desk couldn't find my booking under my name. At first, I was totally stressed out, but I stayed calm and showed them my mobile confirmation receipt. The manager sincerely apologized for the mix-up and even upgraded me to a nicer room for free! Ever since then, I always call a day ahead to confirm.",
          koreanTranslation: "사실 약 1년 전 부산 여행에서 아주 비슷한 일이 있었어요. 호텔에 도착했는데 프런트에서 제 이름으로 된 예약을 못 찾는 거예요. 처음엔 정말 스트레스를 받았지만 침착하게 모바일 예약 확인증을 보여줬어요. 매니저가 착오에 대해 진심으로 사과하면서 심지어 무료로 더 좋은 방으로 업그레이드까지 해 주었어요! 그 이후로는 항상 하루 전에 전화해서 확인해요.",
          koreanTip: "mix-up(착오), upgraded for free, ever since then 표현을 넣으면 아주 자연스러운 과거 경험이 됩니다.",
          fillers: ["Actually,", "At first,", "Ever since then,"]
        }
      }
    },

    // 세트 4: 콘서트/영화 티켓 예매 + 일정 변경
    {
      id: "q-rp-4-11",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 4: 티켓 예매/약속",
      questionOrderHint: "Q11",
      questionType: "roleplay_ask",
      questionTypeLabel: "질문하기 (3~4개)",
      evaQuestion: "You want to see a movie or concert with your friend this weekend. Leave a voice message asking three or four questions about when, where, and what to see.",
      koreanSummary: "[상황극] 이번 주말 친구와 영화/공연을 보러 가려 합니다. 시간, 장소, 볼 작품 등에 대해 3~4가지 질문하는 음성 메시지를 남기세요.",
      listenKeywords: ["movie or concert", "friend", "three or four questions"],
      tenseAlert: "의문문 어순! (Are you free ~? / Which movie ~? / Where should we ~?)",
      panicEscape: "Hey! Are you free this Saturday? What movie do you want to watch? What time works for you, and where should we meet?",
      panicEscapeKo: "야, 이번 토요일에 시간 돼? 무슨 영화 보고 싶어? 몇 시가 괜찮고, 어디서 만날까?",
      storyRecyclingTip: "언제(When), 무엇(What), 몇 시(What time), 어디(Where) 4W 질문만 던지면 끝입니다.",
      keyVocab: [
        { word: "available", pron: "어베일러블", meaning: "시간이 되는, 가능한" },
        { word: "catch a movie", pron: "캐치 어 무비", meaning: "영화를 보러 가다" },
        { word: "work best", pron: "워크 베스트", meaning: "가장 잘 맞다, 가장 좋다" }
      ],
      universalPattern: {
        im2: {
          text: "Hey, it's me! Are you free this Saturday afternoon? I really want to watch a movie with you. First, which movie do you want to see? Second, what time is good for you? Third, which theater should we go to? And finally, do you want to eat dinner together after the movie? Call me back!",
          koreanTranslation: "야, 나야! 이번 주 토요일 오후에 시간 돼? 너랑 영화 정말 보고 싶어. 첫째, 무슨 영화 보고 싶어? 둘째, 몇 시가 괜찮아? 셋째, 어느 영화관으로 갈까? 마지막으로 영화 보고 같이 저녁도 먹을래? 다시 전화해!",
          koreanTip: "친구에게 말하듯 편한 톤으로 4가지 의문문을 깔끔하게 던지세요.",
          fillers: ["Hey, it's me!", "And finally,"]
        },
        im3_ih: {
          text: "Hey! How's it going? I'm thinking about catching a movie this weekend and wanted to see if you'd like to join me. First, are you available this Saturday afternoon? Also, is there a specific movie you've been wanting to watch? What time works best for your schedule, and should we meet at the theater near the station? Let me know what you think!",
          koreanTranslation: "야, 잘 지내? 이번 주말에 영화 보러 갈까 생각 중인데 같이 갈 수 있는지 물어보려고. 우선 이번 주 토요일 오후에 시간 괜찮아? 또 특별히 보고 싶었던 영화가 있어? 네 일정상 몇 시가 가장 좋고, 역 근처 영화관에서 만나는 게 어떨까? 네 생각 알려줘!",
          koreanTip: "available, works best for your schedule 표현이 자연스러운 회화감을 줍니다.",
          fillers: ["Hey! How's it going?", "Also,"]
        }
      }
    },
    {
      id: "q-rp-4-12",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 4: 티켓 예매/약속",
      questionOrderHint: "Q12",
      questionType: "roleplay_solve",
      questionTypeLabel: "문제해결 + 대안 2개",
      evaQuestion: "You bought tickets for a movie or concert, but you accidentally bought them for the wrong date. Call your friend to explain the mistake and suggest two alternatives.",
      koreanSummary: "[상황극] 티켓 날짜를 잘못 예매했습니다. 친구에게 실수를 설명하고 대안 2가지를 제안하세요.",
      listenKeywords: ["tickets", "wrong date", "two alternatives"],
      tenseAlert: "현재/미래 제안 (I made a mistake / How about ~? / Or we could ~)",
      panicEscape: "I'm so sorry! I bought the movie tickets for the wrong date. How about buying new tickets for tonight, or just going to a nice cafe instead?",
      panicEscapeKo: "정말 미안해! 영화 표를 잘못된 날짜로 샀어. 오늘 밤 표를 새로 사거나, 대신 좋은 카페에 가는 건 어때?",
      storyRecyclingTip: "대안 2개: ① 환불하고 오늘 표 다시 사기 ② 영화 대신 카페/맛집 가기!",
      keyVocab: [
        { word: "accidentally", pron: "액시덴털리", meaning: "실수로, 우연히" },
        { word: "get a refund", pron: "겟 어 리펀드", meaning: "환불받다" },
        { word: "instead", pron: "인스테드", meaning: "대신에" }
      ],
      universalPattern: {
        im2: {
          text: "Hey, I'm so sorry! I made a big mistake with our movie tickets. I accidentally bought them for next Saturday instead of today! I feel so bad. How about these two options: first, I can cancel them and buy new tickets for a later show tonight. Or second, we can just skip the movie and {{hobbyVerb}} together instead. Tell me which one you like better!",
          koreanTranslation: "야, 정말 미안해! 영화 표 예매를 크게 실수했어. 오늘이 아니라 실수로 다음 주 토요일 걸로 사버렸지 뭐야! 너무 미안해. 이 두 가지 방법 중 어떤 게 나을까: 첫째, 표를 취소하고 오늘 저녁 늦은 시간 표를 새로 살 수 있어. 아니면 둘째, 영화는 건너뛰고 대신 같이 {{hobbyVerbKo}}를 할 수도 있어. 네가 더 좋은 걸로 말해 줘!",
          koreanTip: "실수 인정(accidentally bought for next Saturday) → 대안 1(오늘 늦은 시간) → 대안 2(취미 활동으로 대체)!",
          fillers: ["Hey, I'm so sorry!", "I feel so bad."]
        },
        im3_ih: {
          text: "Hey, don't be mad, okay? I just realized I made a silly mistake—I accidentally booked our tickets for next week instead of today! I'm really sorry about the mix-up. To fix this, I have two ideas. First, I can try to get a refund right now and grab seats for an evening show today. Otherwise, if good seats are sold out, why don't we {{hobbyVerb}} and grab dinner instead? Let me know what works for you!",
          koreanTranslation: "야, 화내지 마, 알겠지? 방금 알았는데 내가 바보 같은 실수를 했어—오늘이 아니라 다음 주 걸로 티켓을 예매했지 뭐야! 착오가 생겨서 정말 미안해. 해결책으로 두 가지 생각이 있어. 첫째, 지금 당장 환불받고 오늘 저녁 상영 좌석을 잡아볼게. 그게 아니라 좋은 자리가 매진됐으면, 대신 {{hobbyVerbKo}}를 하고 저녁 먹는 건 어때? 너한테 편한 걸로 알려줘!",
          koreanTip: "don't be mad, get a refund, grab seats 표현을 쓰면 실제 원어민 전화처럼 들립니다.",
          fillers: ["Hey, don't be mad,", "Otherwise,"]
        }
      }
    },
    {
      id: "q-rp-4-13",
      category: "roleplay",
      isRecommendedSurvey: false,
      topic: "롤플레이 4: 티켓 예매/약속",
      questionOrderHint: "Q13",
      questionType: "roleplay_past",
      questionTypeLabel: "관련 과거경험",
      evaQuestion: "Have you ever made a mistake with tickets or arrived late for a show? Tell me what happened.",
      koreanSummary: "과거에 티켓 예매 실수를 하거나 공연/영화에 늦었던 적이 있나요? 무슨 일이 있었는지 말해 주세요.",
      listenKeywords: ["mistake", "late", "show"],
      tenseAlert: "과거 시제 필수! (stuck in traffic, missed, arrived)",
      panicEscape: "Yes, once I got stuck in traffic and arrived 15 minutes late to a movie, so I missed the beginning.",
      panicEscapeKo: "네, 한 번은 교통 체증에 갇혀서 영화에 15분 늦어 앞부분을 놓친 적이 있어요.",
      storyRecyclingTip: "교통 체증 때문에 15분 늦었지만 다행히 재밌게 봤다는 단순한 과거 스토리로 충분합니다.",
      keyVocab: [
        { word: "stuck in traffic", pron: "스턱 인 트래픽", meaning: "교통 체증에 갇히다" },
        { word: "miss the beginning", pron: "미스 더 비기닝", meaning: "앞부분을 놓치다" },
        { word: "treat ~ to", pron: "트릿 ~ 투", meaning: "~에게 (밥/커피를) 사주다" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, about six months ago, I was late for a movie with my friend. I took a bus, but there was heavy traffic because of rain. So I arrived at the theater 15 minutes late and missed the beginning of the movie. I felt very sorry to my friend, so I bought popcorn and drinks for him. After that, I always take the subway when I have an appointment!",
          koreanTranslation: "네, 약 6개월 전에 친구와 영화 보러 가다가 늦은 적이 있어요. 버스를 탔는데 비 때문에 차가 엄청 막혔거든요. 그래서 영화관에 15분 늦게 도착해 영화 앞부분을 놓쳤어요. 친구에게 너무 미안해서 팝콘이랑 음료를 사주었어요. 그 뒤로는 약속이 있을 때 항상 지하철을 타요!",
          koreanTip: "버스 교통체증 → 15분 지각 → 미안해서 팝콘 사줌 → 교훈(지하철 타기) 순서입니다.",
          fillers: ["Yes,", "After that,"]
        },
        im3_ih: {
          text: "Oh, I definitely remember a time like that! Last year, I was supposed to meet my friend for a movie, but I got stuck in terrible traffic on the way there. By the time I ran into the theater, the movie had already started 10 minutes earlier. I felt awful about keeping my friend waiting, so I treated her to dinner afterward. Ever since that day, I always leave 30 minutes early!",
          koreanTranslation: "아, 그런 적이 분명히 기억나요! 작년에 친구랑 영화를 보러 만나기로 했는데, 가는 길에 끔찍한 교통 체증에 갇혔어요. 영화관에 뛰어 들어갔을 때는 영화가 이미 10분 전에 시작했더라고요. 친구를 기다리게 해서 너무 미안한 마음에 끝나고 저녁을 샀어요. 그날 이후로는 항상 30분 일찍 출발해요!",
          koreanTip: "was supposed to, got stuck in terrible traffic, treated her to dinner 표현이 IH 수준입니다.",
          fillers: ["Oh, I definitely remember", "Ever since that day,"]
        }
      }
    },

    // ================= 5. 고급 Q14-15 최신 트렌드 (4세트 = 8문항) =================
    // 세트 1: 인터넷·SNS·AI 세대차이 & 가짜뉴스/개인정보 이슈
    {
      id: "q-adv-14-1",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 1: SNS·AI 세대차이",
      questionOrderHint: "Q14",
      questionType: "comparison",
      questionTypeLabel: "과거 vs 현재 비교",
      evaQuestion: "How has the way people use the Internet, social media, and AI changed compared to 10 years ago, and is there a difference between generations?",
      koreanSummary: "10년 전과 비교해 인터넷, SNS, AI 사용 방식이 어떻게 변했고, 세대 간 차이가 있나요?",
      listenKeywords: ["Internet", "AI", "10 years ago", "generations"],
      tenseAlert: "과거(used to) vs 현재(nowadays) + 세대 차이",
      panicEscape: "Ten years ago, people used computers for simple searches, but nowadays young people use smartphones and AI tools every day.",
      panicEscapeKo: "10년 전에는 사람들이 단순 검색에 컴퓨터를 썼지만, 요즘 젊은 세대는 매일 스마트폰과 AI 도구를 사용해요.",
      storyRecyclingTip: "Q14 만능 공식: '과거(PC 검색/직접 만남) vs 현재(스마트폰·AI 일상화) + 세대 차이'",
      keyVocab: [
        { word: "generation gap", pron: "제너레이션 갭", meaning: "세대 차이" },
        { word: "algorithm", pron: "알고리즘", meaning: "알고리즘" },
        { word: "adapt to", pron: "어댑트 투", meaning: "~에 적응하다" }
      ],
      universalPattern: {
        im2: {
          text: "A lot has changed compared to 10 years ago. Back then, people used to search for information on desktop computers and spend more time outdoors. Nowadays, almost everyone uses smartphones, social media, and even AI tools like ChatGPT! Also, there is a clear generation gap: younger people adapt to new apps very quickly, while older generations sometimes find them confusing.",
          koreanTranslation: "10년 전과 비교해 많은 것이 변했어요. 그때는 사람들이 데스크톱 컴퓨터로 정보를 검색하고 야외에서 더 많은 시간을 보내곤 했어요. 요즘은 거의 모두가 스마트폰과 SNS, 심지어 ChatGPT 같은 AI 도구까지 써요! 또 뚜렷한 세대 차이도 있는데, 젊은 세대는 새로운 앱에 아주 빨리 적응하는 반면 어르신들은 가끔 헷갈려 하시곤 해요.",
          koreanTip: "과거(데스크톱 검색) vs 현재(스마트폰+AI) + 세대별 적응 속도 차이 순서입니다.",
          fillers: ["Back then,", "Nowadays,"]
        },
        im3_ih: {
          text: "That's a great question. Ten years ago, people used to use the Internet mainly for basic web browsing or reading news on a PC. Nowadays, algorithms on social media and AI assistants dominate how we consume information and even {{hobbyVerb}}. There's definitely a generation gap, too—younger people rely heavily on short-form videos and AI, whereas older generations still prefer traditional media and face-to-face communication.",
          koreanTranslation: "정말 좋은 질문이네요. 10년 전에는 사람들이 주로 PC로 간단한 웹 서핑을 하거나 뉴스를 읽는 데 인터넷을 썼어요. 요즘은 SNS 알고리즘과 AI 비서가 우리가 정보를 소비하고 심지어 {{hobbyVerbKo}}를 하는 방식까지 주도해요. 세대 차이도 분명히 있어서, 젊은 층은 숏폼 영상과 AI에 크게 의존하는 반면 기성세대는 여전히 전통 미디어와 대면 소통을 선호해요.",
          koreanTip: "algorithms, short-form videos, traditional media 어휘가 최신 트렌드 고득점을 만듭니다.",
          fillers: ["That's a great question.", "Nowadays,"]
        }
      }
    },
    {
      id: "q-adv-15-1",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 1: 가짜뉴스/개인정보",
      questionOrderHint: "Q15",
      questionType: "comparison",
      questionTypeLabel: "사회/기술 이슈",
      evaQuestion: "With the growth of social media and AI, what are the biggest concerns today, such as fake news or privacy issues? What do you think we should do?",
      koreanSummary: "SNS와 AI의 성장과 함께 가짜뉴스나 개인정보 유출 같은 가장 큰 우려 사항은 무엇이며, 어떻게 대처해야 할까요?",
      listenKeywords: ["concerns", "fake news", "privacy"],
      tenseAlert: "현재 시제 (문제점 지적 + 해결책: 팩트 체크 & 보안 주의)",
      panicEscape: "I think fake news and privacy leaks are big problems today. We should double-check information from trusted sources and protect our personal data.",
      panicEscapeKo: "저는 가짜뉴스와 개인정보 유출이 오늘날 큰 문제라고 생각해요. 신뢰할 수 있는 출처에서 정보를 재확인하고 개인 데이터를 보호해야 해요.",
      storyRecyclingTip: "이슈 질문은 '문제점(가짜뉴스·개인정보) → 해결책(신뢰 출처 확인·비밀번호/보안 관리)' 2단 구조로 말하세요.",
      keyVocab: [
        { word: "fake news", pron: "페이크 뉴스", meaning: "가짜뉴스" },
        { word: "privacy issue", pron: "프라이버시 이슈", meaning: "개인정보 문제" },
        { word: "trusted source", pron: "트러스티드 소스", meaning: "신뢰할 수 있는 출처" }
      ],
      universalPattern: {
        im2: {
          text: "I think fake news and privacy leaks are very serious problems today. Because anyone can post content or make realistic images using AI, false information spreads super fast on social media. Also, personal data can be stolen easily. To solve this, we shouldn't believe everything we see online—we must check trusted news sources and use strong passwords.",
          koreanTranslation: "저는 가짜뉴스와 개인정보 유출이 오늘날 매우 심각한 문제라고 생각해요. 누구나 콘텐츠를 올리거나 AI로 진짜 같은 이미지를 만들 수 있기 때문에 SNS에서 거짓 정보가 엄청 빠르게 퍼져요. 또 개인 데이터도 쉽게 도난당할 수 있어요. 이를 해결하려면 온라인에서 보는 걸 다 믿지 말고 신뢰할 수 있는 뉴스 출처를 확인하며 강력한 비밀번호를 써야 해요.",
          koreanTip: "문제(AI 가짜뉴스 확산 + 개인정보 도용) → 해결책(신뢰 출처 확인 + 강한 비밀번호) 구조입니다.",
          fillers: ["I think", "To solve this,"]
        },
        im3_ih: {
          text: "To be honest, misinformation and data privacy are two of the biggest challenges of the AI era. With deepfakes and AI-generated posts flooding social media, it's getting harder to tell what's real. On top of that, people often overshare personal details online without realizing the risks. Ultimately, governments need stricter regulations, and individuals must stay critical by verifying information through trusted sources.",
          koreanTranslation: "솔직히 허위 정보와 데이터 프라이버시는 AI 시대의 가장 큰 두 가지 과제예요. 딥페이크와 AI가 만든 게시물이 SNS에 넘쳐나면서 무엇이 진짜인지 구별하기가 점점 어려워지고 있어요. 게다가 사람들은 위험을 깨닫지 못한 채 온라인에 개인 정보를 과도하게 공유하곤 하죠. 결국 정부는 더 엄격한 규제를 마련해야 하고, 개인들도 신뢰할 수 있는 출처를 통해 정보를 검증하며 비판적 시각을 유지해야 해요.",
          koreanTip: "misinformation, deepfakes, stricter regulations 표현이 IH 논리력을 극대화합니다.",
          fillers: ["To be honest,", "On top of that,", "Ultimately,"]
        }
      }
    },

    // 세트 2: 이상기후 변화 & 환경 대응
    {
      id: "q-adv-14-2",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 2: 이상기후 변화",
      questionOrderHint: "Q14",
      questionType: "comparison",
      questionTypeLabel: "과거 vs 현재 비교",
      evaQuestion: "How has the climate or weather pattern changed over the years, and how does it affect people's daily lives today?",
      koreanSummary: "세월이 흐르면서 기후나 날씨 패턴이 어떻게 변했고, 오늘날 사람들의 일상에 어떤 영향을 미치나요?",
      listenKeywords: ["climate", "changed", "affect"],
      tenseAlert: "과거(used to) vs 현재(nowadays) + 일상 영향(에어컨/실내활동)",
      panicEscape: "In the past, seasons were predictable, but nowadays extreme heatwaves and heavy rain force people to stay indoors more often.",
      panicEscapeKo: "과거에는 계절이 예측 가능했지만, 요즘은 극심한 폭염과 폭우 때문에 사람들이 실내에 더 자주 머물게 돼요.",
      storyRecyclingTip: "돌발 '날씨/이상기후' 3번 질문과 동일한 논리 + 일상 영향(실내 카페/전기요금 증가)을 덧붙이세요.",
      keyVocab: [
        { word: "weather pattern", pron: "웨더 패턴", meaning: "날씨 패턴" },
        { word: "force ~ to", pron: "포스 ~ 투", meaning: "~하게 만들다(강요하다)" },
        { word: "utility bill", pron: "유틸리티 빌", meaning: "공과금(전기/수도세)" }
      ],
      universalPattern: {
        im2: {
          text: "Weather patterns have changed dramatically compared to the past. Years ago, four seasons were very clear and predictable. Nowadays, extreme heatwaves and sudden heavy rain happen much more often. This affects our daily lives a lot: people stay indoors more, spend more money on air conditioning bills, and even food prices go up because of bad weather.",
          koreanTranslation: "과거와 비교해 날씨 패턴이 극적으로 변했어요. 몇 년 전에는 사계절이 아주 뚜렷하고 예측 가능했어요. 하지만 요즘은 극심한 폭염과 갑작스러운 폭우가 훨씬 더 자주 발생해요. 이것은 우리 일상에 큰 영향을 미치는데, 사람들이 실내에 더 많이 머물고 냉방비에 돈을 더 쓰며 궂은 날씨 때문에 식료품 가격까지 올라가요.",
          koreanTip: "사계절 예측 가능(과거) vs 폭염/폭우(현재) → 일상 영향(실내생활+냉방비+물가) 순서입니다.",
          fillers: ["Years ago,", "Nowadays,"]
        },
        im3_ih: {
          text: "There's no doubt that global warming has reshaped our weather patterns. Decades ago, Korea used to have mild, lengthy springs and autumns. Today, however, we experience prolonged heatwaves and unpredictable downpours. As a result, people are forced to adjust their routines—choosing indoor activities over outdoor ones, and worrying about rising electricity bills and agricultural prices.",
          koreanTranslation: "지구 온난화가 우리의 날씨 패턴을 바꾸어 놓았다는 건 의심의 여지가 없어요. 수십 년 전 한국은 온화하고 긴 봄과 가을을 누리곤 했어요. 하지만 오늘날에는 길어진 폭염과 예측 불가능한 폭우를 겪고 있죠. 그 결과 사람들은 야외 활동 대신 실내 활동을 선택하고 치솟는 전기 요금과 농산물 가격을 걱정하며 일상을 조정할 수밖에 없게 되었어요.",
          koreanTip: "prolonged heatwaves, adjust their routines, agricultural prices 표현이 매우 수준 높습니다.",
          fillers: ["There's no doubt that", "As a result,"]
        }
      }
    },
    {
      id: "q-adv-15-2",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 2: 환경 보호 대응",
      questionOrderHint: "Q15",
      questionType: "comparison",
      questionTypeLabel: "사회/환경 이슈",
      evaQuestion: "Are people more concerned about the environment and climate change today than in the past? What actions are individuals and companies taking?",
      koreanSummary: "오늘날 사람들이 과거보다 환경과 기후 변화에 더 관심이 많아졌나요? 개인과 기업은 어떤 행동을 하고 있나요?",
      listenKeywords: ["environment", "climate change", "actions"],
      tenseAlert: "현재 시제 (개인: 텀블러/분리수거, 기업: 친환경 포장/종이 빨대)",
      panicEscape: "Yes, people care much more today. Individuals use reusable tumblers, and companies are switching to eco-friendly packaging.",
      panicEscapeKo: "네, 오늘날 사람들이 훨씬 더 신경 써요. 개인들은 텀블러를 쓰고, 기업들은 친환경 포장으로 바꾸고 있어요.",
      storyRecyclingTip: "환경 이슈는 '개인 노력(텀블러/에코백) + 기업 노력(친환경 포장/종이 빨대)' 2가지로 나누어 말하세요.",
      keyVocab: [
        { word: "disposable", pron: "디스포저블", meaning: "일회용의" },
        { word: "reusable tumbler", pron: "리유저블 텀블러", meaning: "재사용 가능한 텀블러" },
        { word: "eco-friendly", pron: "이코 프렌들리", meaning: "친환경적인" }
      ],
      universalPattern: {
        im2: {
          text: "Yes, I think people care much more about the environment today than in the past. Years ago, people used to use plastic bags and disposable cups without thinking. Nowadays, many individuals carry reusable tumblers to cafes and strictly recycle at home. Also, companies are using eco-friendly packaging and paper straws. Even small habits are making a big difference.",
          koreanTranslation: "네, 저는 오늘날 사람들이 과거보다 환경에 훨씬 더 관심이 많다고 생각해요. 몇 년 전에는 사람들이 아무 생각 없이 비닐봉지와 일회용 컵을 쓰곤 했어요. 요즘은 많은 개인들이 카페에 다회용 텀블러를 가지고 다니고 집에서 철저히 분리수거를 해요. 또 기업들도 친환경 포장과 종이 빨대를 쓰고 있어요. 작은 습관들도 큰 변화를 만들고 있어요.",
          koreanTip: "개인(텀블러/분리수거) + 기업(친환경 포장/종이 빨대) 조합입니다.",
          fillers: ["Yes,", "Nowadays,"]
        },
        im3_ih: {
          text: "Definitely. Environmental awareness has grown dramatically over the past decade. People used to rely heavily on single-use plastics without giving it a second thought. Today, however, it's common to see individuals bringing reusable tumblers to cafes, using public transit, and strictly sorting their recycling. Many companies are also switching to eco-friendly packaging and electric delivery vehicles. While there's still a long way to go, these combined efforts are very encouraging.",
          koreanTranslation: "물론이에요. 지난 10년간 환경에 대한 인식이 극적으로 높아졌어요. 예전에는 사람들이 아무런 고민 없이 일회용 플라스틱에 크게 의존하곤 했어요. 하지만 오늘날에는 개인들이 카페에 텀블러를 가져오고, 대중교통을 이용하며, 철저히 분리수거하는 모습을 흔히 볼 수 있어요. 많은 기업들도 친환경 포장과 전기 배송 차량으로 전환하고 있죠. 아직 갈 길이 멀지만 이런 공동의 노력은 매우 고무적이에요.",
          koreanTip: "Environmental awareness, single-use plastics, encouraging 표현이 IH 점수를 보장합니다.",
          fillers: ["Definitely.", "Today, however,"]
        }
      }
    },

    // 세트 3: 모바일 뱅킹·핀테크 비교 & 보안 문제
    {
      id: "q-adv-14-3",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 3: 핀테크/결제 변화",
      questionOrderHint: "Q14",
      questionType: "comparison",
      questionTypeLabel: "과거 vs 현재 비교",
      evaQuestion: "Compare how people managed their money and shopped in the past with how they do it today using mobile banking and fintech.",
      koreanSummary: "과거에 사람들이 돈을 관리하고 쇼핑하던 방식과 오늘날 모바일 뱅킹·핀테크를 이용하는 방식을 비교해 주세요.",
      listenKeywords: ["compare", "managed their money", "fintech"],
      tenseAlert: "과거(used to carry cash/visit stores) vs 현재(mobile apps/one-click pay)",
      panicEscape: "In the past, people used to carry cash and visit banks or stores in person, but nowadays we do everything with one-click mobile apps.",
      panicEscapeKo: "과거에는 사람들이 현금을 들고 다니고 은행이나 매장에 직접 갔지만, 요즘은 원클릭 모바일 앱으로 모든 걸 해결해요.",
      storyRecyclingTip: "돌발 '은행 3번'과 연결해서 쇼핑(온라인 당일배송)까지 한 문장 더 붙이면 됩니다.",
      keyVocab: [
        { word: "one-click payment", pron: "원 클릭 페이먼트", meaning: "원클릭 간편결제" },
        { word: "overnight delivery", pron: "오버나이트 딜리버리", meaning: "새벽/익일 배송" },
        { word: "impulse buying", pron: "임펄스 바잉", meaning: "충동구매" }
      ],
      universalPattern: {
        im2: {
          text: "The way we manage money and shop has changed completely. In the past, people used to carry cash, go to banks in person, and shop at physical stores. Nowadays, thanks to mobile banking and fintech, we use smartphone apps for everything! We can send money in two seconds and buy groceries with overnight delivery. However, easy payment also causes impulse buying sometimes.",
          koreanTranslation: "우리가 돈을 관리하고 쇼핑하는 방식이 완전히 변했어요. 과거에는 사람들이 현금을 들고 다니고, 은행에 직접 가며, 오프라인 매장에서 쇼핑하곤 했어요. 요즘은 모바일 뱅킹과 핀테크 덕분에 모든 일에 스마트폰 앱을 써요! 2초 만에 송금하고 새벽 배송으로 식료품을 살 수 있죠. 하지만 간편 결제는 가끔 충동구매를 유발하기도 해요.",
          koreanTip: "과거(현금/직접방문) vs 현재(간편결제/새벽배송) + 단점(충동구매) 1줄 추가!",
          fillers: ["In the past,", "Nowadays,"]
        },
        im3_ih: {
          text: "Comparing the past to today, financial habits have undergone a total transformation. Years ago, people used to rely on cash, paper receipts, and long trips to bank branches or department stores. Nowadays, fintech apps allow us to track expenses, invest, and make one-click payments from {{livingHome}}. While it's amazingly convenient, spending money feels less 'real' digitally, which can easily lead to impulse buying.",
          koreanTranslation: "과거와 오늘날을 비교하면 금융 습관이 완전히 탈바꿈했어요. 몇 년 전에는 사람들이 현금과 종이 영수증에 의존하고 은행 지점이나 백화점에 직접 가곤 했어요. 요즘은 핀테크 앱 덕분에 {{livingHomeKo}}에서 지출을 관리하고, 투자하고, 원클릭 결제를 할 수 있죠. 놀라울 만큼 편리하지만 디지털로 돈을 쓰면 체감이 덜해서 충동구매로 이어지기 쉬워요.",
          koreanTip: "undergone a total transformation, impulse buying 표현이 IH 논리력을 빛내줍니다.",
          fillers: ["Comparing the past to today,", "While it's amazingly convenient,"]
        }
      }
    },
    {
      id: "q-adv-15-3",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 3: 핀테크 보안 이슈",
      questionOrderHint: "Q15",
      questionType: "comparison",
      questionTypeLabel: "사회/기술 이슈",
      evaQuestion: "While mobile banking and online shopping are very convenient, what are the potential risks or security issues, and how can we stay safe?",
      koreanSummary: "모바일 뱅킹과 온라인 쇼핑이 매우 편리하지만, 잠재적인 위험이나 보안 문제는 무엇이며 어떻게 안전을 지킬 수 있을까요?",
      listenKeywords: ["risks", "security issues", "stay safe"],
      tenseAlert: "현재 시제 (피싱/스미싱 위험 + 예방법: 생체인증/의심 링크 클릭 금지)",
      panicEscape: "There are risks like phishing scams and hacking. To stay safe, we shouldn't click suspicious links and should use fingerprint security.",
      panicEscapeKo: "피싱 사기나 해킹 같은 위험이 있어요. 안전을 지키기 위해 의심스러운 링크를 누르지 말고 지문 인식 보안을 써야 해요.",
      storyRecyclingTip: "보안 이슈는 '피싱 문자/해킹 위험 → 2단계 인증(two-factor authentication) & 모르는 링크 클릭 금지'로 답하세요.",
      keyVocab: [
        { word: "phishing scam", pron: "피싱 스캠", meaning: "피싱 사기" },
        { word: "suspicious link", pron: "서스피셔스 링크", meaning: "의심스러운 링크" },
        { word: "biometric", pron: "바이오메트릭", meaning: "생체 인식의(지문/얼굴)" }
      ],
      universalPattern: {
        im2: {
          text: "Although mobile banking is super convenient, there are serious security risks like hacking and phishing scams. For example, scammers send fake text messages with dangerous links to steal money. To stay safe, we should never click suspicious links from unknown numbers. Also, we should always use fingerprint or face recognition on our banking apps.",
          koreanTranslation: "모바일 뱅킹이 엄청나게 편리하지만 해킹이나 피싱 사기 같은 심각한 보안 위험이 있어요. 예를 들어 사기꾼들이 돈을 훔치기 위해 위험한 링크가 담긴 가짜 문자 메시지를 보내요. 안전을 지키려면 모르는 번호로 온 의심스러운 링크는 절대 누르지 말아야 해요. 또 뱅킹 앱에서는 항상 지문이나 얼굴 인식을 사용해야 해요.",
          koreanTip: "위험(해킹+피싱 문자) → 예방법(의심 링크 클릭 금지 + 지문/얼굴 인식) 순서입니다.",
          fillers: ["Although", "For example,", "Also,"]
        },
        im3_ih: {
          text: "That's a crucial issue today. Despite the convenience of fintech, cybercrimes like phishing scams and identity theft are constantly evolving. Many people, especially seniors, can fall victim to fake text messages pretending to be from a bank. To stay protected, banks need stronger security systems, and users must enable two-factor authentication or biometric locks while never clicking unverified links.",
          koreanTranslation: "그건 오늘날 아주 중요한 문제예요. 핀테크의 편리함에도 불구하고 피싱 사기나 신원 도용 같은 사이버 범죄가 끊임없이 진화하고 있거든요. 많은 사람들, 특히 어르신들이 은행을 사칭한 가짜 문자 메시지의 피해자가 될 수 있어요. 안전을 지키기 위해 은행은 더 강력한 보안 시스템을 갖추어야 하고, 사용자들도 확인되지 않은 링크를 절대 누르지 않으면서 2단계 인증이나 생체 잠금을 활성화해야 해요.",
          koreanTip: "identity theft, two-factor authentication, biometric locks 표현이 매우 전문적입니다.",
          fillers: ["That's a crucial issue today.", "To stay protected,"]
        }
      }
    },

    // 세트 4: 재활용 트렌드 변화 & 사회적 과제
    {
      id: "q-adv-14-4",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 4: 재활용 트렌드 변화",
      questionOrderHint: "Q14",
      questionType: "comparison",
      questionTypeLabel: "과거 vs 현재 비교",
      evaQuestion: "How have people's attitudes toward recycling and waste reduction changed over the past decade?",
      koreanSummary: "지난 10년간 재활용과 쓰레기 줄이기에 대한 사람들의 태도가 어떻게 변했나요?",
      listenKeywords: ["attitudes", "recycling", "waste reduction", "decade"],
      tenseAlert: "과거(used to ignore) vs 현재(zero-waste, upcycling)",
      panicEscape: "Ten years ago, people didn't think much about waste, but nowadays many people practice zero-waste and upcycling.",
      panicEscapeKo: "10년 전에는 사람들이 쓰레기에 대해 깊이 생각하지 않았지만, 요즘은 많은 사람들이 제로 웨이스트와 업사이클링을 실천해요.",
      storyRecyclingTip: "과거(편의 위주/무관심) vs 현재(제로 웨이스트/리필 스테이션/업사이클링) 대비입니다.",
      keyVocab: [
        { word: "attitude", pron: "애티튜드", meaning: "태도, 마음가짐" },
        { word: "zero-waste", pron: "제로 웨이스트", meaning: "쓰레기 없애기(제로 웨이스트)" },
        { word: "upcycling", pron: "업사이클링", meaning: "새활용(재활용품으로 새 제품 만들기)" }
      ],
      universalPattern: {
        im2: {
          text: "People's attitudes toward recycling have changed a lot over the last 10 years. Back then, people used to care more about convenience and threw away lots of plastic. Nowadays, waste reduction has become a big trend! Many young people practice 'zero-waste' by using reusable bags and buying upcycled products made from recycled plastic.",
          koreanTranslation: "지난 10년간 재활용에 대한 사람들의 태도가 많이 변했어요. 그때는 사람들이 편리함을 더 중시해서 플라스틱을 많이 버리곤 했어요. 요즘은 쓰레기 줄이기가 큰 트렌드가 되었어요! 많은 젊은이들이 에코백을 쓰고 재활용 플라스틱으로 만든 업사이클링 제품을 구매하며 '제로 웨이스트'를 실천해요.",
          koreanTip: "과거(편리함 우선) vs 현재(제로 웨이스트 + 업사이클링 제품) 구조입니다.",
          fillers: ["Back then,", "Nowadays,"]
        },
        im3_ih: {
          text: "Over the past decade, there has been a major cultural shift in how people view waste. People used to treat recycling as just a boring chore, prioritizing convenience over sustainability. Today, however, eco-friendly lifestyles like zero-waste and upcycling are genuinely trendy. Consumers actively support brands that use recycled materials and even visit refill stations to cut down on packaging.",
          koreanTranslation: "지난 10년간 사람들이 쓰레기를 바라보는 시각에 큰 문화적 변화가 있었어요. 예전에는 지속 가능성보다 편리함을 우선시하며 재활용을 그저 귀찮은 집안일로 여기곤 했어요. 하지만 오늘날에는 제로 웨이스트나 업사이클링 같은 친환경 라이프스타일이 진정으로 트렌디해요. 소비자들은 재활용 소재를 쓰는 브랜드를 적극적으로 지지하고, 포장을 줄이기 위해 리필 스테이션을 찾기도 해요.",
          koreanTip: "sustainability, refill stations, cut down on packaging 표현을 활용하세요.",
          fillers: ["Over the past decade,", "Today, however,"]
        }
      }
    },
    {
      id: "q-adv-15-4",
      category: "advanced",
      isRecommendedSurvey: false,
      topic: "고급 4: 재활용 사회적 과제",
      questionOrderHint: "Q15",
      questionType: "comparison",
      questionTypeLabel: "사회/환경 이슈",
      evaQuestion: "Despite good recycling habits, what challenges still remain with plastic waste and delivery packaging, and how can society improve?",
      koreanSummary: "좋은 분리수거 습관에도 불구하고 플라스틱 쓰레기와 배달 포장재와 관련해 여전히 남아있는 과제는 무엇이며, 사회가 어떻게 개선할 수 있을까요?",
      listenKeywords: ["challenges", "plastic waste", "delivery packaging", "improve"],
      tenseAlert: "현재 시제 (배달 포장재 과다 문제 + 다회용기/정부·기업 협력)",
      panicEscape: "Delivery apps create too much plastic waste. To improve, restaurants should offer reusable container options and use less packaging.",
      panicEscapeKo: "배달 앱이 너무 많은 플라스틱 쓰레기를 만들어 내요. 개선하려면 식당들이 다회용기 옵션을 제공하고 포장을 줄여야 해요.",
      storyRecyclingTip: "배달 앱 플라스틱 과다 문제 → 해결책(다회용기 배달 + 불필요한 일회용 수저 거절 버튼)으로 현실감 있게 답하세요.",
      keyVocab: [
        { word: "excessive packaging", pron: "익세시브 패키징", meaning: "과대 포장" },
        { word: "reusable container", pron: "리유저블 컨테이너", meaning: "다회용기" },
        { word: "cutlery", pron: "커틀러리", meaning: "식기류(수저/포크)" }
      ],
      universalPattern: {
        im2: {
          text: "Even though people recycle well, excessive packaging from food delivery and online shopping is still a huge problem. Whenever we order food, we get so many plastic containers and bags. To improve this, delivery apps should encourage customers to click 'no disposable cutlery', and companies should use reusable containers or paper boxes instead of plastic.",
          koreanTranslation: "사람들이 분리수거를 잘하고 있지만 음식 배달과 온라인 쇼핑에서 나오는 과대 포장은 여전히 큰 문제예요. 음식을 주문할 때마다 플라스틱 용기와 봉투가 너무 많이 나오거든요. 이를 개선하려면 배달 앱이 고객에게 '일회용 수저 안 받기'를 누르도록 권장하고, 기업들은 플라스틱 대신 다회용기나 종이 상자를 써야 해요.",
          koreanTip: "문제(배달/택배 과대 포장) → 해결책(일회용 수저 거절 + 다회용기/종이상자) 순서입니다.",
          fillers: ["Even though", "To improve this,"]
        },
        im3_ih: {
          text: "That's a very real challenge in Korea right now. While citizens sort their trash diligently, the boom in food delivery and overnight shopping has created mountains of excessive plastic packaging. Moreover, dirty food containers are often hard to recycle properly. To move forward, we need stronger cooperation—apps should expand reusable container delivery systems, and companies must design simpler, biodegradable packaging.",
          koreanTranslation: "그건 지금 한국에서 매우 현실적인 과제예요. 시민들이 쓰레기를 성실하게 분리배출하고 있지만, 음식 배달과 새벽 배송의 호황으로 엄청난 양의 과대 플라스틱 포장이 생겨났거든요. 게다가 음식물이 묻은 용기는 제대로 재활용하기도 어려워요. 앞으로 나아가려면 더 강력한 협력이 필요한데, 앱들은 다회용기 배달 시스템을 확대하고 기업들은 더 단순하고 생분해되는 포장재를 설계해야 해요.",
          koreanTip: "excessive plastic packaging, biodegradable, cooperation 표현이 IH 최고점 답변을 만듭니다.",
          fillers: ["That's a very real challenge", "Moreover,"]
        }
      }
    }
  ],

  roadmap: [
    {
      day: 1,
      week: 1,
      title: "10분 출제유형 마스터 & 시험장 클릭 가이드 세팅",
      duration: "35분",
      goal: "추천 난이도 + 국룰 서베이 클릭법과 OPIc 15문항 구조를 파악하고 자기소개(Q1)를 완성한다.",
      tasks: [
        { id: "d1-t1", text: "상단 '내 상황 맞춤 설정'에서 신분·거주·취미·목표등급 선택하기" },
        { id: "d1-t2", text: "'10분 출제유형 마스터' 탭 정독 (추천 난이도 & 국룰 서베이 확인)" },
        { id: "d1-t3", text: "Q1 자기소개 만능 패턴 음성 듣고 3번 소리 내어 말하기" }
      ],
      recommendedQuestionIds: ["q-intro-1"]
    },
    {
      day: 2,
      week: 1,
      title: "추천 서베이 콤보 1: 집/거주지 & 집에서 보내는 휴가",
      duration: "40분",
      goal: "집 묘사·저녁 루틴·집콕 휴가 패턴을 현재 시제로 막힘없이 말한다.",
      tasks: [
        { id: "d2-t1", text: "질문 은행 '추천 서베이 필수' 필터에서 집/거주지 3문항 키워드 듣기" },
        { id: "d2-t2", text: "핵심 단어장 클릭해 발음 듣고 만능 패턴 5회 쉐도잉하기" },
        { id: "d2-t3", text: "집에서 보내는 휴가 3문항과 스토리 연결해 연습하기" }
      ],
      recommendedQuestionIds: ["q-survey-home-1", "q-survey-home-2", "q-survey-staycation-1"]
    },
    {
      day: 3,
      week: 1,
      title: "추천 서베이 콤보 2: 영화 보기 & 콘서트/공연",
      duration: "40분",
      goal: "영화·콘서트 묘사/루틴/과거경험을 하나의 만능 외출 스토리로 통일한다.",
      tasks: [
        { id: "d3-t1", text: "'영화 보기' 3문항 듣고 한글 해석과 비교하며 패턴 익히기" },
        { id: "d3-t2", text: "'콘서트/공연' 3문항 과거 시제 동사(sang, cheered, felt) 입에 붙이기" },
        { id: "d3-t3", text: "플래시카드 모드에서 영화/콘서트 암기 체크하기" }
      ],
      recommendedQuestionIds: ["q-survey-movie-1", "q-survey-movie-3", "q-survey-concert-3"]
    },
    {
      day: 4,
      week: 1,
      title: "추천 서베이 콤보 3: 공원/걷기 & 음악 감상",
      duration: "40분",
      goal: "어디에나 재활용 가능한 '공원 산책 + 음악 감상' 만능 스토리를 완성한다.",
      tasks: [
        { id: "d4-t1", text: "'공원/걷기' 3문항 키워드만 보고 듣기 연습" },
        { id: "d4-t2", text: "'음악 감상' 3문항 + 만능 필러(To be honest, Actually) 넣어 말하기" },
        { id: "d4-t3", text: "공원/음악 질문 6개 암기 완료 체크" }
      ],
      recommendedQuestionIds: ["q-survey-park-1", "q-survey-park-2", "q-survey-music-1", "q-survey-music-2"]
    },
    {
      day: 5,
      week: 1,
      title: "추천 서베이 콤보 4: 해변/하이킹 & 국내·해외 여행",
      duration: "40분",
      goal: "부산 해운대 여행 3콤보(장소 묘사·휴가 스타일·비 온 날 카페 경험)를 마스터한다.",
      tasks: [
        { id: "d5-t1", text: "'해변/하이킹' & '국내·해외 여행' 듣기 (0.75x → 1.0x 속도 훈련)" },
        { id: "d5-t2", text: "비 온 날 오션뷰 카페 피신 과거 경험 스토리 5회 반복" },
        { id: "d5-t3", text: "1주차 추천 서베이 24문항 전체 복습" }
      ],
      recommendedQuestionIds: ["q-survey-beach-1", "q-survey-trip-1", "q-survey-trip-3"]
    },
    {
      day: 6,
      week: 1,
      title: "돌발 Top 12 정복 (Part 1: 재활용·이상기후·지형·교통·은행·집안일)",
      duration: "45분",
      goal: "생활/환경/기후 트렌드 돌발 키워드를 듣고 만능 패턴으로 연결한다.",
      tasks: [
        { id: "d6-t1", text: "재활용·날씨/이상기후·지형 키워드 힌트만으로 질문 파악하기" },
        { id: "d6-t2", text: "교통·모바일뱅킹·집안일 스토리 재활용 팁 적용해 말하기" },
        { id: "d6-t3", text: "시뮬레이터 '돌발 랜덤 드릴' 1회 실행" }
      ],
      recommendedQuestionIds: ["q-unexp-recycle-1", "q-unexp-weather-2", "q-unexp-geo-1", "q-unexp-trans-1", "q-unexp-bank-1"]
    },
    {
      day: 7,
      week: 1,
      title: "돌발 Top 12 정복 (Part 2: 호텔·병원·가전·명절·맛집배달·SNS/AI)",
      duration: "45분",
      goal: "외출·배달·AI/SNS 최신 트렌드 돌발까지 완벽히 소화한다.",
      tasks: [
        { id: "d7-t1", text: "호텔·약국/병원·가전제품·명절·음식배달·인터넷/AI 문항 듣기" },
        { id: "d7-t2", text: "못 들었을 때 쓰는 'Panic Escape' 피벗 멘트 소리 내어 연습" },
        { id: "d7-t3", text: "돌발 랜덤 드릴 5문제 연속 테스트" }
      ],
      recommendedQuestionIds: ["q-unexp-hotel-1", "q-unexp-clinic-1", "q-unexp-tech-1", "q-unexp-food-1", "q-unexp-internet-2"]
    },
    {
      day: 8,
      week: 2,
      title: "롤플레이 Q11 집중: 의문문 3~4개 자동 발사",
      duration: "35분",
      goal: "질문하기(Q11) 4세트에서 어순 실수 없이 4가지 질문을 45초 안에 던진다.",
      tasks: [
        { id: "d8-t1", text: "롤플레이 1~4세트(물건구매·친구초대·호텔·티켓) Q11 패턴 비교 학습" },
        { id: "d8-t2", text: "'Do you have ~? / How much ~? / What time ~?' 입에 붙이기" },
        { id: "d8-t3", text: "시뮬레이터 '롤플레이 집중 드릴' Q11 연습" }
      ],
      recommendedQuestionIds: ["q-rp-1-11", "q-rp-2-11", "q-rp-3-11", "q-rp-4-11"]
    },
    {
      day: 9,
      week: 2,
      title: "롤플레이 Q12 집중: 문제 설명 + 대안 2개",
      duration: "40분",
      goal: "IM3/IH 핵심 관문인 Q12에서 사과+상황설명+대안 2가지를 빠뜨리지 않고 말한다.",
      tasks: [
        { id: "d9-t1", text: "Q12 만능 대안 공식(교환/환불, 다른 장소, 날짜 변경) 암기" },
        { id: "d9-t2", text: "롤플레이 1-12(물건 파손), 2-12(약속 변경), 3-12(호텔 만실) 연습" },
        { id: "d9-t3", text: "타이머 켜고 대안 2개 + 상대 의견 묻기까지 끊김 없이 말하기" }
      ],
      recommendedQuestionIds: ["q-rp-1-12", "q-rp-2-12", "q-rp-3-12", "q-rp-4-12"]
    },
    {
      day: 10,
      week: 2,
      title: "롤플레이 Q13 & 11-12-13 풀세트 연속 훈련",
      duration: "40분",
      goal: "Q11→Q12→Q13을 실제 시험처럼 4개 세트 연속으로 돌파한다.",
      tasks: [
        { id: "d10-t1", text: "Q13 관련 과거 경험 4문항 과거 시제 패턴 학습" },
        { id: "d10-t2", text: "시뮬레이터 '롤플레이 11-12-13 집중 드릴' 2세트 이상 완주" },
        { id: "d10-t3", text: "시제 전환(의문문→제안→과거시제) 자가 점검" }
      ],
      recommendedQuestionIds: ["q-rp-1-13", "q-rp-2-13", "q-rp-3-13", "q-rp-4-13"]
    },
    {
      day: 11,
      week: 2,
      title: "고급 Q14: 최신 트렌드 과거 vs 현재 비교 구문",
      duration: "35분",
      goal: "SNS/AI·이상기후·모바일뱅킹·재활용 변화 비교(Q14)를 'used to vs nowadays'로 정복한다.",
      tasks: [
        { id: "d11-t1", text: "Q14(SNS/AI 세대차이, 이상기후, 핀테크, 재활용 변화) 4문항 학습" },
        { id: "d11-t2", text: "used to 와 현재 시제 대비 강조해서 5회 말하기" },
        { id: "d11-t3", text: "플래시카드 모드로 Q14 핵심 연결어 암기" }
      ],
      recommendedQuestionIds: ["q-adv-14-1", "q-adv-14-2", "q-adv-14-3", "q-adv-14-4"]
    },
    {
      day: 12,
      week: 2,
      title: "고급 Q15: 사회·기술·환경 이슈 균형 답변",
      duration: "35분",
      goal: "가짜뉴스/개인정보, 기후대응, 핀테크 보안, 재활용 과제 등 Q15 이슈를 양면 균형 답변으로 완성한다.",
      tasks: [
        { id: "d12-t1", text: "Q15(SNS 개인정보, 환경대응, 핀테크 보안, 재활용 과제) 4문항 학습" },
        { id: "d12-t2", text: "실전 속도(1.0x)로 질문 듣고 키워드 3개만 잡아 답변 시작하기" },
        { id: "d12-t3", text: "Q14~Q15 고급 콤보 연속 말하기" }
      ],
      recommendedQuestionIds: ["q-adv-15-1", "q-adv-15-2", "q-adv-15-3", "q-adv-15-4"]
    },
    {
      day: 13,
      week: 2,
      title: "실전 15문항 모의고사 1차 (2회 듣기 제한)",
      duration: "45분",
      goal: "실제 OPIc과 동일한 2회 듣기 제한 모드로 Q1~Q15 완주 경험을 쌓는다.",
      tasks: [
        { id: "d13-t1", text: "시뮬레이터에서 '실전 15문항 모의고사 (표준 서베이형)' 2회 제한 모드로 응시" },
        { id: "d13-t2", text: "자기평가 루브릭(시제·필러·발화량) 체크 후 부족한 문항 확인" },
        { id: "d13-t3", text: "막혔던 문항 질문 은행에서 다시 듣고 패턴 보완" }
      ],
      recommendedQuestionIds: ["q-intro-1", "q-rp-3-12", "q-adv-14-1"]
    },
    {
      day: 14,
      week: 2,
      title: "최종 실전 모의고사 2차 & 시험 직전 10분 복습",
      duration: "45분",
      goal: "최신 트렌드 돌발 포함 모의고사를 최종 점검하고 시험장 직전 치트시트를 마무리한다.",
      tasks: [
        { id: "d14-t1", text: "시뮬레이터에서 '실전 15문항 모의고사 (최신 트렌드·돌발 강화형)' 응시" },
        { id: "d14-t2", text: "'10분 출제유형 마스터' 탭으로 추천 난이도 & 국룰 서베이 최종 점검" },
        { id: "d14-t3", text: "자신감 충전! 시험장에서도 키워드 2개만 잡으면 무조건 통과합니다." }
      ],
      recommendedQuestionIds: ["q-unexp-weather-2", "q-rp-4-12", "q-adv-15-2"]
    }
  ],

  mockExamBlueprints: [
    {
      id: "mock-standard-1",
      title: "실전 15문항 모의고사 (추천 서베이 표준형)",
      description: "Q1 자기소개 + 서베이 2콤보(집/영화) + 돌발 1콤보(재활용 3문항) + 롤플레이 3(호텔 11~13) + 고급 1(SNS/AI 14~15)",
      questionIds: [
        "q-intro-1",
        "q-survey-home-1", "q-survey-home-2", "q-survey-home-3",
        "q-survey-movie-1", "q-survey-movie-2", "q-survey-movie-3",
        "q-unexp-recycle-1", "q-unexp-recycle-2", "q-unexp-recycle-3",
        "q-rp-3-11", "q-rp-3-12", "q-rp-3-13",
        "q-adv-14-1", "q-adv-15-1"
      ]
    },
    {
      id: "mock-trend-2",
      title: "실전 15문항 모의고사 (최신 트렌드·돌발 강화형)",
      description: "Q1 자기소개 + 서베이 1콤보(공원) + 돌발 2콤보(날씨·이상기후 3문항 + 은행·핀테크 3문항) + 롤플레이 1(물건파손 11~13) + 고급 2(기후 14~15)",
      questionIds: [
        "q-intro-1",
        "q-survey-park-1", "q-survey-park-2", "q-survey-park-3",
        "q-unexp-weather-1", "q-unexp-weather-2", "q-unexp-weather-3",
        "q-unexp-bank-1", "q-unexp-bank-2", "q-unexp-bank-3",
        "q-rp-1-11", "q-rp-1-12", "q-rp-1-13",
        "q-adv-14-2", "q-adv-15-2"
      ]
    },
    {
      id: "mock-roleplay-3",
      title: "실전 15문항 모의고사 (여가·IT·약속 실전형)",
      description: "Q1 자기소개 + 서베이 2콤보(음악/집콕휴가) + 돌발 1콤보(인터넷·AI 3문항) + 롤플레이 4(티켓 11~13) + 고급 3(핀테크 14~15)",
      questionIds: [
        "q-intro-1",
        "q-survey-music-1", "q-survey-music-2", "q-survey-music-3",
        "q-survey-staycation-1", "q-survey-staycation-2", "q-survey-staycation-3",
        "q-unexp-internet-1", "q-unexp-internet-2", "q-unexp-internet-3",
        "q-rp-4-11", "q-rp-4-12", "q-rp-4-13",
        "q-adv-14-3", "q-adv-15-3"
      ]
    }
  ]
};
