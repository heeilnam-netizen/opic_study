# OPIc IM2~IH 2주 독학 & 듣기약자 생존 시스템 (`OPIC_SELF_STUDY`) 설계 명세서

## 1. 프로젝트 목표 및 대상 사용자
- **대상**: 영어 기초 및 **리스닝(듣기)이 특히 약한 한국인 학습자**
- **목표 등급**: **OPIc IM2 ~ IH (중급 ~ 중상급)**
- **핵심 전략**:
  1. **10분 전체 출제유형 완벽 파악**: 시험 시작 전 15문항 구조, 국룰 서베이 12개, 4대 질문유형, 듣기 키워드 캐칭, 패닉 탈출 멘트를 10분 만에 압축 학습.
  2. **내 상황 맞춤 만능 패턴 (Situation Customizer)**: 직장인/대학생/취준생, 자취/가족/기숙사, 핵심 취미 4종, 목표 등급(IM2/IM3/IH)에 따라 모든 영어 답변의 `{{slot}}`이 문법 오류 없이 즉시 치환됨.
  3. **듣기 약자 생존 시스템 (Listening-First)**: Ava 질문을 처음에는 텍스트 없이 음성으로만 듣고, `listenKeywords`(2~3개 핵심 단어) 힌트만으로 질문 의도를 파악한 뒤, 놓쳤을 때의 `panicEscape` 멘트까지 훈련.
  4. **2주(14일) 하루 30~45분 로드맵**: Day 1(10분 마스터)부터 Day 14(15문항 실전 모의고사)까지 단계별 체크리스트 제공.

---

## 2. 파일 구조 및 모듈 책임

| 파일 | 담당 | 역할 |
|---|---|---|
| `SPEC.md` | `@planner` | 아키텍처, UX 흐름, 2주 커리큘럼, `window.OPIC_DATA` 스키마 명세 |
| `js/opic-data.js` | `@planner` | `window.OPIC_DATA` 전역 데이터 (프로필 토큰, 10분 요약, 질문 은행, 2주 로드맵, 모의고사 블루프린트) |
| `index.html` | `@dev-1` | 반응형 모바일/PC 쉘, 탭 네비게이션, 상황 맞춤 바, 스크립트 로드 순서 관리 |
| `css/styles.css` | `@dev-1` | 모던 라이트/클린 UI, 모바일 반응형 카드/탭/배지/타이머 스타일 |
| `js/views-guide.js` | `@dev-1` | 10분 출제유형 마스터 탭, 만능 답변 패턴 & 질문 은행 탐색기, 2주 학습 로드맵 뷰 렌더링 |
| `js/speech-engine.js` | `@dev-2` | `window.speechSynthesis` 기반 `en-US` TTS 엔진, 속도 조절(`0.75x`/`1.0x`/`1.15x`), 실전 2회 듣기 제한 모드 |
| `js/views-practice.js` | `@dev-2` | 15문항 실전 모의고사, 롤플레이 11-12-13 집중 드릴, 돌발 랜덤 드릴, 암기 플래시카드 모드 |
| `js/app.js` | `@dev-2` | `localStorage` 상태 관리, `{{slot}}` 치환 유틸리티, 탭 라우팅, `@dev-1`과 `@dev-2` 공용 `window.OPIC_APP` API |

### 스크립트 로드 순서 (`index.html` 하단)
```html
<script src="js/opic-data.js"></script>
<script src="js/speech-engine.js"></script>
<script src="js/views-guide.js"></script>
<script src="js/views-practice.js"></script>
<script src="js/app.js"></script>
```

---

## 3. UX 흐름 및 화면 구성

### 상단 고정: 내 상황 맞춤 설정 바 (Situation Customizer)
- 4개 드롭다운/세그먼트 컨트롤:
  - **신분 (`status`)**: 직장인 (`worker`) / 대학생 (`student`) / 취준생 (`jobseeker`)
  - **거주 (`living`)**: 혼자 자취 (`alone`) / 가족과 거주 (`family`) / 기숙사 (`dorm`)
  - **핵심 취미 (`hobby`)**: 음악·카페 (`music_cafe`) / 영화·넷플릭스 (`movie_netflix`) / 공원·산책 (`park_walk`) / 여행·맛집 (`travel_food`)
  - **목표 등급 (`target`)**: `IM2` / `IM3` / `IH`
- 변경 시 즉시 `localStorage` 저장 및 현재 화면의 모든 만능 패턴을 재렌더링한다.

### 메인 4개 탭
1. **10분 출제유형 마스터 (`tab-cram`)**
   - 15문항 실전 흐름 타임라인 (Q1 ~ Q15)
   - 국룰 Background Survey 12개 추천 조합 & 함정 회피 이유
   - 4대 핵심 질문 유형 (묘사 / 루틴 / 과거경험 / 과거vs현재 비교)
   - 듣기 약자 키워드 캐칭 3원칙 + 패닉 탈출(Panic Escape) 치트시트
2. **만능 패턴 & 질문 은행 (`tab-bank`)**
   - 카테고리 필터: `전체`, `자기소개(Q1)`, `서베이`, `돌발 Top12`, `롤플레이(11-13)`, `고급(14-15)`
   - 검색 입력 + 주제별 필터
   - 각 질문 카드:
     - **듣기 버튼** (`window.OPIC_SPEECH.speak`) + 속도 선택
     - **키워드 힌트 토글** (기본: Eva 영어 질문 원문 숨김 → 1단계: `listenKeywords` 2~3개만 공개 → 2단계: 전체 스크립트 + 한국어 요약 공개)
     - **만능 패턴**: `IM2` vs `IM3/IH` 토글, `{{slot}}` 치환 완료된 텍스트 + 한국어 팁 + 필러 배지
     - **패닉 탈출 멘트** 접기/펼치기 + **스토리 재활용 팁**
     - **"암기 완료" 체크 버튼**
3. **실전 시뮬레이터 (`tab-practice`)**
   - **15문항 실전 모의고사**: Q1~Q15 실제 순서, 2회 듣기 제한 토글, 답변 타이머(권장 45~90초), 자기평가 루브릭(시제 정확성 / 만능패턴 연결 / 필러 사용 / 발화량)
   - **롤플레이 11-12-13 집중 드릴**: Q11(질문 3~4개) → Q12(문제+대안 2개) → Q13(과거경험) 연속 훈련
   - **돌발 콤보 랜덤 드릴**: Top 12 돌발 주제 중 랜덤 출제
   - **암기 플래시카드**: 음성 듣기 → 내 답변 말해보기 → 카드 뒤집어 만능 패턴 확인
4. **2주 학습 로드맵 (`tab-roadmap`)**
   - Day 1 ~ Day 14 카드 (1주차 기초/서베이/돌발, 2주차 롤플레이/고급/실전모의)
   - 일일 체크리스트 완료 시 진행률 바 업데이트, 추천 질문 바로가기 링크 제공

---

## 4. `window.OPIC_DATA` 정확한 데이터 스키마 (`js/opic-data.js`)

```javascript
window.OPIC_DATA = {
  // 1. 사용자 상황 맞춤 옵션 & 문법 안전 슬롯 토큰
  profileOptions: {
    status: [
      {
        id: "worker", // "worker" | "student" | "jobseeker"
        label: "직장인",
        tokens: {
          statusNoun: "an office worker",
          statusPlace: "my office",
          statusRoutine: "commute to work and handle daily tasks",
          statusRole: "working full-time at a company"
        }
      }
    ],
    living: [
      {
        id: "alone", // "alone" | "family" | "dorm"
        label: "혼자 자취",
        tokens: {
          livingDesc: "living alone in a studio apartment",
          livingWho: "by myself",
          livingHome: "my studio apartment",
          livingDetail: "It's a bit small, but it's super cozy and private."
        }
      }
    ],
    hobby: [
      {
        id: "music_cafe", // "music_cafe" | "movie_netflix" | "park_walk" | "travel_food"
        label: "음악·카페",
        tokens: {
          hobbyPhrase: "listening to music at cozy cafes",
          hobbyNoun: "music and cafes",
          hobbyVerb: "listen to music and relax at a cafe",
          hobbyPlace: "a quiet neighborhood cafe",
          hobbyPast: "went to a new cafe and listened to my favorite playlist"
        }
      }
    ],
    target: [
      { id: "IM2", label: "IM2 (중급)", patternLevel: "im2", minSeconds: 40 },
      { id: "IM3", label: "IM3 (중상급 시작)", patternLevel: "im3_ih", minSeconds: 60 },
      { id: "IH",  label: "IH (중상급 고득점)", patternLevel: "im3_ih", minSeconds: 75 }
    ]
  },

  // 2. 10분 출제유형 마스터 데이터
  crammer: {
    difficultyGuide: {
      recommendedLevel: "Level 5-5 (중상급 추천)",
      reason: "5-5를 선택해야 Q14~15 고급 비교·이슈 문항이 안정적으로 출제되어 IM3~IH를 노릴 수 있습니다. 3~4단계는 돌발이 쉬워 보이지만 발화량·어휘 한계로 IM2 이상 받기 어렵고, 6단계는 추상적 사회 이슈가 과도해집니다.",
      steps: [
        { step: "1차 선택 (시작 전)", choice: "5단계 선택", tip: "업무/일상에서 복잡한 상황도 설명 가능 수준" },
        { step: "2차 재조정 (Q7 이후)", choice: "비슷한 난이도 유지 (5단계)", tip: "체감상 어렵지 않다면 그대로 5단계 유지" }
      ]
    },
    examFlow: [
      { range: "Q1", title: "자기소개 (Self-Introduction)", role: "워밍업 (채점 비중 낮음)", tip: "준비한 4~5문장을 막힘없이 말해 자신감 확보" },
      { range: "Q2~Q4", title: "서베이 콤보 1", role: "묘사 → 루틴 → 과거경험", tip: "선택한 서베이 주제 출제. 시제 전환(현재→과거) 주의" },
      { range: "Q5~Q7", title: "서베이 콤보 2 (또는 돌발)", role: "묘사 → 루틴 → 과거/비교", tip: "만능 취미/장소 스토리 재활용" },
      { range: "Q8~Q10", title: "서베이 콤보 3 (또는 돌발)", role: "묘사 → 루틴 → 과거/비교", tip: "돌발 Top12 키워드만 잡아 핵심 스토리 연결" },
      { range: "Q11~Q13", title: "롤플레이 3종 세트", role: "Q11 질문하기 → Q12 문제+대안2개 → Q13 과거경험", tip: "IM3/IH 결정타! Q12에서 대안 2개 필수 제시" },
      { range: "Q14~Q15", title: "고급 콤보 (Advanced)", role: "과거 vs 현재 비교 / 사회·기술 변화", tip: "used to vs nowadays 구문으로 시제 대비" }
    ],
    surveyCombo: {
      title: "듣기 함정 최소화 '국룰' 서베이 12개 조합",
      reason: "서로 스토리를 돌려막기(재활용) 할 수 있고, 전문 용어가 적으며, 듣기 키워드가 명확한 항목만 골라 돌발 외 변수를 최소화합니다.",
      items: [
        { category: "직업/신분", choice: "일 경험 없음 (또는 학생/직장인 본인 맞춤)", why: "직장 업무 전문용어 질문을 피하려면 '일 경험 없음'이 국룰이나, 실제 직장인/학생 답변이 편하면 선택 가능" },
        { category: "거주지", choice: "개인 주택이나 아파트에 혼자/가족과 거주", why: "집/방 묘사, 집안일, 가전제품 돌발과 100% 스토리 연결" },
        { category: "여가 활동 (2개+)", choice: "영화 보기, 공연 보기, 콘서트 보기, 공원 가기", why: "장소 묘사 + 친구/혼자 루틴 + 주말 경험 스토리를 하나로 통일" },
        { category: "취미/관심사 (1개+)", choice: "음악 감상하기", why: "카페, 출퇴근, 산책, 스트레스 해소 모든 주제에 만능 연결" },
        { category: "운동 (1개+)", choice: "걷기 (조깅/산책)", why: "특별한 장비나 규칙 설명 없이 '공원 가기'와 동일 스토리 사용" },
        { category: "휴가/출장 (1개+)", choice: "집에서 보내는 휴가 + 국내 여행", why: "복잡한 해외 출입국/비행기 이슈 대신 친숙한 국내 맛집/호텔/카페 스토리 활용" }
      ]
    },
    questionTypes: [
      { id: "description", name: "1. 묘사 (Description)", tense: "현재 시제", structure: "전체 인상 → 위치/특징 2가지 → 나의 느낌", starter: "Well, let me tell you about..." },
      { id: "routine", name: "2. 습관·루틴 (Habit/Routine)", tense: "현재 시제", structure: "빈도(Usually) → 누구와/언제 → 하는 행동 2가지", starter: "Normally, whenever I have free time..." },
      { id: "past", name: "3. 과거 경험 (Past Experience)", tense: "과거 시제 필수!", structure: "언제/누구와 → 무슨 일(사건) → 느낀 점", starter: "Actually, I remember a memorable time when..." },
      { id: "comparison", name: "4. 비교·변화 (Comparison - IM3/IH)", tense: "과거(used to) vs 현재(nowadays)", structure: "예전 모습 → 바뀐 계기 → 현재 모습과 장단점", starter: "Back in the day, I used to..., but nowadays..." }
    ],
    listeningRules: [
      "질문을 100% 다 들으려 하지 마라. [의문사 + 핵심 명사 + 시제 단서] 3단어만 잡으면 성공!",
      "시제 단서: 'usually / typically' → 현재 루틴, 'last / memorable / first time' → 무조건 과거 시제!",
      "2회 듣기(Replay)를 아끼지 마라. 첫 번째는 주제 파악, 두 번째는 시제/세부 조건 확인용."
    ],
    panicEscapes: [
      { situation: "질문을 아예 놓쳤을 때 (화면 Replay 1회 활용)", english: "실제 OPIc Eva는 녹음 아바타라 말로 재질문해도 답하지 않습니다. 즉시 화면의 Replay(1회) 버튼을 누르세요.", korean: "Replay 버튼 1회 사용 후에도 못 들었으면 아래 피벗 멘트로 바로 넘어가세요." },
      { situation: "다시 들어도 세부 질문을 모를 때", english: "To be honest, I'm not 100% sure about the exact details, but talking about {{hobbyNoun}}, I'd like to share my experience.", korean: "핵심 키워드만 짚어 안전하게 내 만능 스토리로 착지" },
      { situation: "단어가 생각 안 나고 머리가 하얘질 때", english: "Well, how should I put this... Let me think for a second. Basically, what I mean is...", korean: "침묵(Silence)을 막아주는 자연스러운 시간 벌기 필러" }
    ]
  },

  // 3. 질문 은행 (모든 질문 포함)
  questions: [
    {
      id: "q-intro-1",
      category: "intro", // "intro" | "survey" | "unexpected" | "roleplay" | "advanced"
      isRecommendedSurvey: false, // 추천 서베이 12항목 직결 문항 여부
      topic: "자기소개",
      questionOrderHint: "Q1",
      questionType: "intro",
      questionTypeLabel: "자기소개",
      evaQuestion: "Let's start the interview now. Tell me a little bit about yourself.",
      koreanSummary: "인터뷰를 시작하겠습니다. 본인에 대해 간단히 소개해 주세요.",
      listenKeywords: ["start", "yourself"],
      tenseAlert: "현재 시제 (가벼운 워밍업)",
      panicEscape: "Hi Eva! I'm happy to talk with you today. I'm {{statusNoun}}, and I'm {{livingDesc}}.",
      panicEscapeKo: "안녕 Eva! 오늘 대화하게 되어 반가워요. 저는 {{statusNounKo}}이고, {{livingDescKo}}.",
      storyRecyclingTip: "Q1은 채점 비중이 낮습니다. 긴장 풀기용으로 신분 + 거주 + 취미 4문장만 자연스럽게 말하세요.",
      keyVocab: [
        { word: "introduce myself", pron: "인트로듀스 마이셀프", meaning: "자기소개를 하다" },
        { word: "unwind", pron: "언와인드", meaning: "긴장을 풀다, 휴식을 취하다" }
      ],
      universalPattern: {
        im2: {
          text: "Hi Eva, nice to meet you. I'm {{statusNoun}}, and right now I'm {{livingDesc}}. In my free time, I really enjoy {{hobbyPhrase}} because it helps me relax. I'm excited to talk with you today!",
          koreanTranslation: "안녕 Eva, 만나서 반가워요. 저는 {{statusNounKo}}이고, 지금 {{livingDescKo}}. 여가 시간에는 긴장을 푸는 데 도움이 되어서 {{hobbyPhraseKo}}을 정말 좋아해요. 오늘 함께 이야기하게 되어 신나요!",
          koreanTip: "신분, 거주 형태, 취미 3가지만 또박또박 말하고 마무리하세요.",
          fillers: ["Hi Eva,", "Right now,"]
        },
        im3_ih: {
          text: "Hi Eva, it's great to meet you today! To briefly introduce myself, I'm currently {{statusNoun}}, so I usually {{statusRoutine}}. Outside of that, I'm {{livingDesc}}. Whenever I need to unwind from a busy week, I love {{hobbyPhrase}}. I'm really looking forward to our conversation!",
          koreanTranslation: "안녕 Eva, 오늘 만나서 정말 반가워요! 간단히 제 소개를 하자면, 저는 현재 {{statusNounKo}}이라서 보통 {{statusRoutineKo}} 해요. 그 외에는 {{livingDescKo}}. 바쁜 한 주에서 벗어나 쉬고 싶을 때마다 {{hobbyPhraseKo}}을 즐겨요. 오늘 대화가 정말 기대됩니다!",
          koreanTip: "자연스러운 연결어(To briefly introduce myself, Whenever I need to unwind)를 넣어 유창성을 보여주세요.",
          fillers: ["To briefly introduce myself,", "Whenever I need to unwind,"]
        }
      }
    }
  ],

  // 4. 2주 학습 로드맵 (Day 1 ~ Day 14)
  roadmap: [
    {
      day: 1,
      week: 1,
      title: "10분 출제유형 마스터 & 내 상황 맞춤 세팅",
      duration: "35분",
      goal: "OPIc 15문항 구조와 국룰 서베이 12개를 이해하고 자기소개(Q1)를 완성한다.",
      tasks: [
        { id: "d1-t1", text: "상단 '내 상황 맞춤 설정'에서 신분/거주/취미/목표등급 선택하기" },
        { id: "d1-t2", text: "'10분 출제유형 마스터' 탭 정독 (15문항 흐름 + 듣기 키워드 3원칙)" },
        { id: "d1-t3", text: "Q1 자기소개 만능 패턴 3번 소리 내어 말하기" }
      ],
      recommendedQuestionIds: ["q-intro-1"]
    }
  ],

  // 5. 15문항 실전 모의고사 블루프린트
  mockExamBlueprints: [
    {
      id: "mock-standard-1",
      title: "실전 15문항 모의고사 (표준형)",
      description: "Q1 자기소개 + 서베이 2콤보 + 돌발 1콤보 + 롤플레이(11~13) + 고급(14~15)",
      questionIds: [
        "q-intro-1",
        "q-survey-home-1", "q-survey-home-2", "q-survey-home-3",
        "q-survey-hobby-1", "q-survey-hobby-2", "q-survey-hobby-3",
        "q-unexp-recycle-1", "q-unexp-weather-1", "q-unexp-trans-1",
        "q-rp-1-11", "q-rp-1-12", "q-rp-1-13",
        "q-adv-14-1", "q-adv-15-1"
      ]
    }
  ]
};
```

---

## 5. 공용 인터페이스 규약 (`@dev-1` ↔ `@dev-2`)

1. **`window.OPIC_APP` (정의: `js/app.js`)**:
   - `getProfile()`: 현재 `{ status, living, hobby, target }` 반환
   - `setProfile(partial)`: 프로필 업데이트, `localStorage` 저장, 활성 뷰 재렌더링 트리거
   - `resolvePattern(templateStr)`: `{{token}}`을 현재 프로필에 맞는 문자열로 치환 (누락된 토큰이 절대 남지 않도록 fallback 처리 필수)
   - `getProgress()`: `{ completedDays: number[], completedTasks: string[], masteredQuestionIds: string[], mockHistory: [] }`
   - `toggleTask(taskId)`, `toggleMastered(questionId)`, `saveMockResult(result)`
   - `switchTab(tabId, options?)`: 탭 전환 (`tab-cram`, `tab-bank`, `tab-practice`, `tab-roadmap`), 특정 질문 필터/포커스 이동 지원

2. **`window.OPIC_SPEECH` (정의: `js/speech-engine.js`)**:
   - `isSupported()`: boolean
   - `speak(text, opts)`: `{ rate: 0.75 | 1.0 | 1.15, onStart, onEnd, onError }`
   - `stop()`: 현재 재생 중단
   - `getVoicesStatus()`: 사용 가능한 영어 음성 상태 반환
