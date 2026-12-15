(function () {
  'use strict';

  var SURVEY_STORAGE_KEY = 'opic_self_study_survey_checks_v1';

  var state = {
    bankCategory: 'all',
    bankTopic: 'all',
    bankLimit: 10, // 한 번에 보여줄 카드 수 (스크롤이 너무 길어지지 않게)
    bankSig: '',
    bankSearch: '',
    bankOnlyUnmastered: false,
    bankSpeechRate: 1.0,
    bankDefaultMask: 'hidden', // 'hidden' | 'keywords' | 'full'
    bankShowTranslation: true,
    cardRevealStage: {}, // { [qId]: 'hidden' | 'keywords' | 'full' }
    cardPatternLevel: {}, // { [qId]: 'im2' | 'im3_ih' }
    cardShowTranslation: {}, // { [qId]: boolean }
    roadmapWeekFilter: 'all', // 'all' | '1' | '2'
    surveyChecks: loadSurveyChecks(),
    activeAudioId: null
  };

  function loadSurveyChecks() {
    try {
      var raw = localStorage.getItem(SURVEY_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveSurveyChecks() {
    try {
      localStorage.setItem(SURVEY_STORAGE_KEY, JSON.stringify(state.surveyChecks));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getApp() {
    return window.OPIC_APP || null;
  }

  function getData() {
    return window.OPIC_DATA || null;
  }

  function getSpeech() {
    return window.OPIC_SPEECH || null;
  }

  function resolveText(template) {
    var app = getApp();
    if (app && typeof app.resolvePattern === 'function') {
      return app.resolvePattern(template || '');
    }
    return template || '';
  }

  function resolveHtml(template) {
    var app = getApp();
    if (app && typeof app.resolvePatternHtml === 'function') {
      return app.resolvePatternHtml(template || '');
    }
    return escapeHtml(resolveText(template));
  }

  function getProgressSafe() {
    var app = getApp();
    if (app && typeof app.getProgress === 'function') {
      return app.getProgress();
    }
    return {
      completedDays: [],
      completedTasks: [],
      masteredQuestionIds: [],
      mockHistory: []
    };
  }

  function getProfileSafe() {
    var app = getApp();
    if (app && typeof app.getProfile === 'function') {
      return app.getProfile();
    }
    return {
      status: 'worker',
      living: 'alone',
      hobby: 'music_cafe',
      target: 'IM3'
    };
  }

  function getDefaultPatternLevel() {
    var profile = getProfileSafe();
    return profile.target === 'IM2' ? 'im2' : 'im3_ih';
  }

  function speakText(text, audioId) {
    var speech = getSpeech();
    if (!speech || typeof speech.speak !== 'function') {
      if (getApp() && typeof getApp().toast === 'function') {
        getApp().toast('음성 엔진을 불러오는 중입니다.');
      }
      return;
    }

    if (state.activeAudioId === audioId) {
      speech.stop();
      state.activeAudioId = null;
      updateAudioButtons();
      return;
    }

    state.activeAudioId = audioId;
    updateAudioButtons();

    speech.speak(text, {
      rate: state.bankSpeechRate,
      onEnd: function () {
        if (state.activeAudioId === audioId) {
          state.activeAudioId = null;
          updateAudioButtons();
        }
      },
      onError: function (_, errMsg) {
        state.activeAudioId = null;
        updateAudioButtons();
        if (getApp() && typeof getApp().toast === 'function') {
          getApp().toast(errMsg || '이 브라우저에서는 영어 음성 재생을 지원하지 않습니다.');
        }
      }
    });
  }

  function updateAudioButtons() {
    var buttons = document.querySelectorAll('[data-audio-id]');
    buttons.forEach(function (btn) {
      var id = btn.getAttribute('data-audio-id');
      var isPlaying = state.activeAudioId === id;
      btn.classList.toggle('is-playing', isPlaying);
      if (btn.classList.contains('vocab-chip')) {
        return;
      }
      var baseLabel = btn.getAttribute('data-audio-label') || '듣기';
      btn.textContent = isPlaying ? '⏹ 정지' : baseLabel;
    });
  }

  function getCategoryLabel(cat) {
    var map = {
      intro: '자기소개(Q1)',
      survey: '서베이',
      unexpected: '돌발 Top12',
      roleplay: '롤플레이(11-13)',
      advanced: '고급(14-15)'
    };
    return map[cat] || cat || '기타';
  }

  function getCategoryBadgeClass(cat) {
    var map = {
      intro: 'badge-primary',
      survey: 'badge-accent',
      unexpected: 'badge-warning',
      roleplay: 'badge-danger',
      advanced: 'badge-success'
    };
    return map[cat] || 'badge-neutral';
  }

  /* ========================================================================
     TAB 1: 10분 출제유형 마스터 (Crammer)
     ======================================================================== */
  function updateSurveyCounter(panel) {
    var boxes = panel.querySelectorAll('[data-survey-kind="multi"]');
    var done = 0;
    boxes.forEach(function (b) { if (b.checked) done += 1; });
    var countEl = document.getElementById('sv-multi-count');
    var barEl = document.getElementById('sv-multi-bar');
    if (countEl) countEl.textContent = done + ' / ' + boxes.length + (done >= 12 ? ' ✅ 조건 충족' : '');
    if (barEl) barEl.style.width = (boxes.length ? Math.round(done / boxes.length * 100) : 0) + '%';
  }

  function renderCram() {
    var panel = document.getElementById('panel-cram');
    if (!panel) return;

    var data = getData();
    if (!data || !data.crammer) {
      panel.innerHTML = '<div class="panel-loading">10분 마스터 데이터를 불러오는 중입니다...</div>';
      return;
    }

    var crammer = data.crammer;
    var difficultyGuide = crammer.difficultyGuide || null;
    var examFlow = crammer.examFlow || [];
    var surveyCombo = crammer.surveyCombo || { title: '', reason: '', items: [] };
    var questionTypes = crammer.questionTypes || [];
    var listeningRules = crammer.listeningRules || [];
    var panicEscapes = crammer.panicEscapes || [];

    var clickGuideHtml = '';
    if (difficultyGuide) {
      var stepsHtml = (difficultyGuide.steps || [])
        .map(function (st) {
          return (
            '<div class="click-guide-step">' +
              '<div style="font-size:0.78rem;font-weight:700;color:var(--primary);">' + escapeHtml(st.step) + '</div>' +
              '<div style="font-weight:700;font-size:0.96rem;margin:2px 0;">✅ ' + escapeHtml(st.choice) + '</div>' +
              '<div style="font-size:0.82rem;color:var(--text-muted);">' + escapeHtml(st.tip) + '</div>' +
            '</div>'
          );
        })
        .join('');

      clickGuideHtml =
        '<div class="card click-guide-card">' +
          '<div class="card-title">' +
            '<span>🎯 시험장 필수 클릭 가이드: ' + escapeHtml(difficultyGuide.recommendedLevel) + ' + 국룰 서베이</span>' +
            '<button type="button" class="btn btn-sm btn-primary" id="cram-jump-recommended">⭐ 추천 서베이 24문항 바로 공부하기</button>' +
          '</div>' +
          '<p style="margin:0;font-size:0.88rem;color:var(--text);">' + escapeHtml(difficultyGuide.reason) + '</p>' +
          '<div class="click-guide-steps">' + stepsHtml + '</div>' +
          '<p style="margin:10px 0 0;font-size:0.84rem;color:var(--primary);font-weight:700;">👇 아래 [2. ' + escapeHtml(surveyCombo.title) + '] 대로 고르면 서베이 문제 대부분이 질문 은행 범위 안에서 나옵니다! (Part 1~3은 하나씩, Part 4는 12개 체크)</p>' +
        '</div>';
    }

    var flowHtml = examFlow
      .map(function (step, idx) {
        var highlight = idx >= 4 ? ' is-highlight' : '';
        return (
          '<div class="flow-step' + highlight + '">' +
            '<div class="flow-qnum">' + escapeHtml(step.range) + '</div>' +
            '<div class="flow-title">' + escapeHtml(step.title) + '</div>' +
            '<p class="flow-desc"><strong>' + escapeHtml(step.role) + '</strong></p>' +
            '<p class="flow-desc" style="margin-top:4px;">💡 ' + escapeHtml(step.tip) + '</p>' +
          '</div>'
        );
      })
      .join('');

    function surveyRow(key, label, why, kind) {
      var checked = !!state.surveyChecks[key];
      return (
        '<label class="survey-item' + (checked ? ' is-checked' : '') + '">' +
          '<input type="checkbox" data-survey-key="' + key + '" data-survey-kind="' + kind + '" ' + (checked ? 'checked' : '') + ' />' +
          '<div>' +
            '<div style="font-weight:700;font-size:0.9rem;">' + label + '</div>' +
            '<div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">' + escapeHtml(why) + '</div>' +
          '</div>' +
        '</label>'
      );
    }
    var surveyParts = surveyCombo.parts || [];
    var surveyGroups = surveyCombo.groups || [];
    var multiTotal = 0;
    surveyGroups.forEach(function (g) { multiTotal += (g.items || []).length; });

    var partsHtml = surveyParts.map(function (pt, i) {
      return surveyRow('sv-p' + i, escapeHtml(pt.part) + ' → <span class="sv-choice">' + escapeHtml(pt.choice) + '</span>', pt.why, 'single');
    }).join('');

    var groupsHtml = surveyGroups.map(function (g, gi) {
      return (
        '<div class="sv-group">' +
          '<div class="sv-group-head"><strong>' + escapeHtml(g.name) + '</strong>' +
            '<span class="sv-group-rule">시험 조건: ' + g.min + '개 이상 · 여기서 ' + g.items.length + '개 전부 체크</span></div>' +
          '<div class="survey-grid">' + g.items.map(function (it, ii) {
            return surveyRow('sv-g' + gi + '-' + ii, escapeHtml(it.choice), it.why, 'multi');
          }).join('') + '</div>' +
        '</div>'
      );
    }).join('');

    var surveyItemsHtml =
      '<div class="sv-block">' +
        '<div class="sv-block-head"><span class="sv-step">A</span><div><strong>Part 1~3 · 질문마다 하나만 고르기</strong><small>보기 중 하나를 누르는 방식이라 \'몇 개\'를 셀 필요가 없습니다.</small></div></div>' +
        '<div class="survey-grid">' + partsHtml + '</div>' +
      '</div>' +
      '<div class="sv-block sv-block-multi">' +
        '<div class="sv-block-head"><span class="sv-step">B</span><div><strong>Part 4 · 여가·취미·운동·휴가: 체크박스로 여러 개 고르기</strong><small>한 화면에 4개 묶음이 있고, 묶음마다 최소 개수가 있으며 <b>합계 12개 이상</b>이어야 넘어갑니다. 아래 ' + multiTotal + '개를 전부 체크하면 모든 조건이 충족됩니다.</small></div></div>' +
        '<div class="sv-counter"><span>연습 체크</span><strong id="sv-multi-count">0 / ' + multiTotal + '</strong><div class="sv-counter-bar"><div id="sv-multi-bar"></div></div></div>' +
        groupsHtml +
      '</div>' +
      (surveyCombo.whySimilar ? '<details class="sv-why"><summary>🤔 왜 일부러 비슷한 항목을 고르나요?</summary><p>' + escapeHtml(surveyCombo.whySimilar) + '</p></details>' : '') +
      (surveyCombo.caution ? '<p class="sv-caution">⚠️ ' + escapeHtml(surveyCombo.caution) + '</p>' : '');

    var typesHtml = questionTypes
      .map(function (qt, idx) {
        var audioId = 'cram-starter-' + idx;
        return (
          '<div class="card" style="margin-top:0;">' +
            '<div class="card-title">' +
              '<span>' + escapeHtml(qt.name) + '</span>' +
              '<span class="badge badge-primary">' + escapeHtml(qt.tense) + '</span>' +
            '</div>' +
            '<p style="margin:0 0 8px;font-size:0.88rem;color:var(--text-muted);"><strong>답변 뼈대:</strong> ' + escapeHtml(qt.structure) + '</p>' +
            '<div class="eva-box" style="margin-bottom:0;">' +
              '<div class="eva-label">' +
                '<span>만능 첫 문장 (Starter)</span>' +
                '<button type="button" class="btn btn-sm btn-outline-primary" data-audio-id="' + audioId + '" data-audio-label="🔊 듣기" data-speak-text="' + escapeHtml(qt.starter) + '">🔊 듣기</button>' +
              '</div>' +
              '<p class="eva-text" style="margin-bottom:0;">' + escapeHtml(qt.starter) + '</p>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    var rulesHtml = listeningRules
      .map(function (rule, idx) {
        return (
          '<li class="cram-rule-item">' +
            '<span class="badge badge-warning">원칙 ' + (idx + 1) + '</span> ' +
            '<span>' + escapeHtml(rule) + '</span>' +
          '</li>'
        );
      })
      .join('');

    var panicHtml = panicEscapes
      .map(function (p, idx) {
        var resolvedEn = resolveText(p.english);
        var audioId = 'cram-panic-' + idx;
        return (
          '<div class="panic-box" style="margin-top:8px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">' +
              '<strong>🚨 ' + escapeHtml(p.situation) + '</strong>' +
              '<button type="button" class="btn btn-sm btn-outline-primary" data-audio-id="' + audioId + '" data-audio-label="🔊 듣기" data-speak-text="' + escapeHtml(resolvedEn) + '">🔊 듣기</button>' +
            '</div>' +
            '<p class="eva-text" style="margin-bottom:4px;">' + escapeHtml(resolvedEn) + '</p>' +
            '<p class="eva-ko" style="margin:0;">' + escapeHtml(p.korean) + '</p>' +
          '</div>'
        );
      })
      .join('');

    panel.innerHTML =
      '<div class="section-header">' +
        '<h2>⚡ 10분 출제유형 마스터</h2>' +
        '<p>시험 구조를 먼저 알면 듣기가 훨씬 쉬워집니다. 추천 난이도 &amp; 국룰 서베이 클릭 가이드, 15문항 흐름, 4대 질문유형, 패닉 탈출 멘트를 10분 만에 정리하세요.</p>' +
      '</div>' +

      clickGuideHtml +

      '<div class="card">' +
        '<div class="card-title">' +
          '<span>1. OPIc 15문항 실전 흐름</span>' +
          '<span class="badge badge-accent">총 40분 · 콤보 3개 + 롤플레이 + 고급</span>' +
        '</div>' +
        '<div class="flow-timeline">' + flowHtml + '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-title">' +
          '<span>2. ' + escapeHtml(surveyCombo.title) + '</span>' +
          '<span class="badge badge-success">스토리 돌려막기</span>' +
        '</div>' +
        '<p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-muted);">' + escapeHtml(surveyCombo.reason) + '</p>' +
        surveyItemsHtml +
      '</div>' +

      '<div class="card">' +
        '<div class="card-title">' +
          '<span>3. 모든 OPIc 질문을 관통하는 4대 질문 유형</span>' +
          '<span class="badge badge-primary">시제 파악이 핵심</span>' +
        '</div>' +
        '<div class="grid-2">' + typesHtml + '</div>' +
      '</div>' +

      '<div class="grid-2" style="margin-top:14px;">' +
        '<div class="card" style="margin-top:0;">' +
          '<div class="card-title"><span>4. 듣기 약자 키워드 캐칭 3원칙</span></div>' +
          '<ul class="cram-rule-list">' + rulesHtml + '</ul>' +
        '</div>' +
        '<div class="card" style="margin-top:0;">' +
          '<div class="card-title"><span>5. 질문을 못 들었을 때: 패닉 탈출 치트시트</span></div>' +
          panicHtml +
        '</div>' +
      '</div>';

    // Bind jump to recommended survey
    var jumpRecBtn = panel.querySelector('#cram-jump-recommended');
    if (jumpRecBtn) {
      jumpRecBtn.addEventListener('click', function () {
        var app = getApp();
        if (app && typeof app.switchTab === 'function') {
          app.switchTab('tab-bank', { category: 'recommended' });
        }
      });
    }

    // Bind survey checkboxes
    panel.querySelectorAll('[data-survey-key]').forEach(function (checkbox) {
      checkbox.addEventListener('change', function () {
        var key = checkbox.getAttribute('data-survey-key');
        state.surveyChecks[key] = checkbox.checked;
        saveSurveyChecks();
        var item = checkbox.closest('.survey-item');
        if (item) {
          item.classList.toggle('is-checked', checkbox.checked);
        }
        updateSurveyCounter(panel);
      });
    });
    updateSurveyCounter(panel);

    // Bind audio buttons
    panel.querySelectorAll('[data-speak-text]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        speakText(btn.getAttribute('data-speak-text'), btn.getAttribute('data-audio-id'));
      });
    });
  }

  /* ========================================================================
     TAB 2: 만능 답변 패턴 & 질문 은행 (Question Bank)
     ======================================================================== */
  function renderBank(options) {
    var panel = document.getElementById('panel-bank');
    if (!panel) return;

    var data = getData();
    if (!data || !Array.isArray(data.questions)) {
      panel.innerHTML = '<div class="panel-loading">질문 은행 데이터를 불러오는 중입니다...</div>';
      return;
    }

    if (options && options.category) {
      state.bankCategory = options.category;
      state.bankTopic = 'all';
    }
    if (options && options.questionId) {
      state.bankCategory = 'all';
      state.bankTopic = 'all';
      state.bankSearch = '';
      state.bankOnlyUnmastered = false;
    }

    var progress = getProgressSafe();
    var masteredSet = {};
    (progress.masteredQuestionIds || []).forEach(function (id) {
      masteredSet[id] = true;
    });

    var questions = data.questions;
    var counts = {
      all: questions.length,
      recommended: 0,
      intro: 0,
      survey: 0,
      unexpected: 0,
      roleplay: 0,
      advanced: 0
    };
    questions.forEach(function (q) {
      if (q.isRecommendedSurvey) {
        counts.recommended += 1;
      }
      if (counts[q.category] !== undefined) {
        counts[q.category] += 1;
      }
    });

    function matchesCategory(q) {
      if (state.bankCategory === 'all') return true;
      if (state.bankCategory === 'recommended') return !!q.isRecommendedSurvey;
      return q.category === state.bankCategory;
    }

    // Build topic list for currently selected category
    var topicCounts = {};
    var topicList = [];
    questions.forEach(function (q) {
      if (!matchesCategory(q)) return;
      var t = q.topic || '기타';
      if (!topicCounts[t]) {
        topicCounts[t] = 0;
        topicList.push(t);
      }
      topicCounts[t] += 1;
    });

    if (state.bankTopic !== 'all' && !topicCounts[state.bankTopic]) {
      state.bankTopic = 'all';
    }

    var searchLower = state.bankSearch.trim().toLowerCase();
    var filtered = questions.filter(function (q) {
      if (!matchesCategory(q)) {
        return false;
      }
      if (state.bankTopic !== 'all' && (q.topic || '기타') !== state.bankTopic) {
        return false;
      }
      if (state.bankOnlyUnmastered && masteredSet[q.id]) {
        return false;
      }
      if (searchLower) {
        var hay = [
          q.topic,
          q.questionOrderHint,
          q.questionTypeLabel,
          q.evaQuestion,
          q.koreanSummary,
          (q.listenKeywords || []).join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (hay.indexOf(searchLower) === -1) {
          return false;
        }
      }
      return true;
    });

    var categories = [
      { id: 'all', label: '전체' },
      { id: 'recommended', label: '⭐ 추천 서베이 필수' },
      { id: 'intro', label: '자기소개(Q1)' },
      { id: 'survey', label: '서베이' },
      { id: 'unexpected', label: '돌발 Top12' },
      { id: 'roleplay', label: '롤플레이(11-13)' },
      { id: 'advanced', label: '고급(14-15)' }
    ];

    var topicOptionsHtml =
      '<option value="all"' + (state.bankTopic === 'all' ? ' selected' : '') + '>주제 전체 (' + topicList.length + '개 주제)</option>' +
      topicList
        .map(function (t) {
          return (
            '<option value="' + escapeHtml(t) + '"' + (state.bankTopic === t ? ' selected' : '') + '>' +
              escapeHtml(t) + ' (' + topicCounts[t] + ')' +
            '</option>'
          );
        })
        .join('');

    var filterPillsHtml = categories
      .map(function (c) {
        var active = state.bankCategory === c.id ? ' is-active' : '';
        return (
          '<button type="button" class="filter-pill' + active + '" data-bank-cat="' + c.id + '">' +
            escapeHtml(c.label) + ' <span style="opacity:0.75;">(' + (counts[c.id] || 0) + ')</span>' +
          '</button>'
        );
      })
      .join('');

    // 필터가 바뀌면 다시 10개부터
    var sig = [state.bankCategory, state.bankTopic, state.bankSearch, state.bankOnlyUnmastered].join('|');
    if (sig !== state.bankSig) { state.bankSig = sig; state.bankLimit = 10; }
    if (options && options.questionId) {
      for (var fi = 0; fi < filtered.length; fi++) {
        if (filtered[fi].id === options.questionId) { state.bankLimit = Math.max(state.bankLimit, fi + 1); break; }
      }
    }
    var shown = filtered.slice(0, state.bankLimit);
    var restCount = filtered.length - shown.length;
    var cardsHtml = filtered.length
      ? '<div class="bank-count">총 <strong>' + filtered.length + '</strong>문항 중 ' + shown.length + '개 표시 · 위의 분류·주제·검색으로 좁혀 보세요</div>' +
        shown.map(function (q) {
          return buildQuestionCardHtml(q, !!masteredSet[q.id]);
        }).join('') +
        (restCount > 0 ? '<div class="bank-more-wrap"><button type="button" class="btn btn-primary" id="bank-more-btn">⬇️ ' + Math.min(10, restCount) + '개 더 보기 (남은 ' + restCount + '개)</button></div>' : '')
      : '<div class="card" style="text-align:center;color:var(--text-muted);padding:32px;">조건에 맞는 질문이 없습니다. 필터나 검색어를 변경해 보세요.</div>';

    panel.innerHTML =
      '<div class="section-header">' +
        '<h2>🧩 만능 답변 패턴 &amp; 질문 은행</h2>' +
        '<p>상단에서 내 상황을 설정하면 아래 모든 영어 패턴이 내 스토리로 자동 변환됩니다. 먼저 <strong>질문 듣기 → 키워드 힌트</strong> 순으로 듣기 훈련을 해보세요.</p>' +
      '</div>' +

      '<div class="sim-toolbar">' +
        '<div class="audio-controls">' +
          '<label style="font-size:0.84rem;font-weight:600;color:var(--text-muted);">' +
            '음성 속도 ' +
            '<select id="bank-speech-rate" style="margin-left:4px;padding:4px 8px;border-radius:6px;border:1px solid var(--border-strong);">' +
              '<option value="0.75"' + (state.bankSpeechRate === 0.75 ? ' selected' : '') + '>0.75x (느리게)</option>' +
              '<option value="1"' + (state.bankSpeechRate === 1.0 ? ' selected' : '') + '>1.0x (실전)</option>' +
              '<option value="1.15"' + (state.bankSpeechRate === 1.15 ? ' selected' : '') + '>1.15x (빠르게)</option>' +
            '</select>' +
          '</label>' +
          '<button type="button" class="btn btn-sm ' + (state.bankDefaultMask === 'hidden' ? 'btn-primary' : '') + '" id="bank-toggle-mask">' +
            (state.bankDefaultMask === 'hidden' ? '🙈 듣기 훈련 모드 (원문 숨김 중)' : '👁️ 전체 원문 보기 중') +
          '</button>' +
          '<button type="button" class="btn btn-sm ' + (state.bankShowTranslation ? 'btn-primary' : '') + '" id="bank-toggle-translation">' +
            (state.bankShowTranslation ? '🇰🇷 한글 해석 표시 ON' : '🇰🇷 한글 해석 표시 OFF') +
          '</button>' +
          '<button type="button" class="btn btn-sm ' + (state.bankOnlyUnmastered ? 'btn-primary' : '') + '" id="bank-toggle-unmastered">' +
            (state.bankOnlyUnmastered ? '📌 미암기만 보기 ON' : '📌 미암기만 보기') +
          '</button>' +
        '</div>' +
        '<div style="flex:1;min-width:200px;max-width:300px;">' +
          '<input type="search" id="bank-search-input" class="bank-search-input" placeholder="주제, 키워드 검색 (예: 카페, 재활용, Q12)" value="' + escapeHtml(state.bankSearch) + '" />' +
        '</div>' +
      '</div>' +

      '<div class="filter-bar">' +
        filterPillsHtml +
        '<select id="bank-topic-filter" class="bank-topic-select" aria-label="주제별 필터">' + topicOptionsHtml + '</select>' +
      '</div>' +

      '<div id="bank-question-list">' + cardsHtml + '</div>';

    bindBankEvents(panel);
    var moreBtn = document.getElementById('bank-more-btn');
    if (moreBtn) moreBtn.addEventListener('click', function () {
      var y = window.scrollY;
      state.bankLimit += 10;
      renderBank();
      window.scrollTo(0, y);
    });

    if (options && options.questionId) {
      var targetEl = document.getElementById('question-card-' + options.questionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.classList.add('is-focused-card');
        setTimeout(function () {
          targetEl.classList.remove('is-focused-card');
        }, 2000);
      }
    }
  }

  function buildQuestionCardHtml(q, isMastered) {
    var revealStage = state.cardRevealStage[q.id] || state.bankDefaultMask;
    var level = state.cardPatternLevel[q.id] || getDefaultPatternLevel();

    var up = q.universalPattern || {};
    var patternObj = up[level] || up.im3_ih || up.im2 || { text: '', koreanTip: '', fillers: [] };
    var resolvedPattern = resolveText(patternObj.text || '');
    var resolvedPatternHtml = resolveHtml(patternObj.text || '');
    var resolvedPanic = resolveText(q.panicEscape || '');
    var resolvedPanicKoHtml = q.panicEscapeKo ? resolveHtml(q.panicEscapeKo) : '';
    var showKo = state.cardShowTranslation[q.id] !== undefined
      ? !!state.cardShowTranslation[q.id]
      : state.bankShowTranslation;
    var resolvedTranslationHtml = patternObj.koreanTranslation ? resolveHtml(patternObj.koreanTranslation) : '';

    var keywordsHtml = (q.listenKeywords || [])
      .map(function (kw) {
        return '<span class="keyword-chip">' + escapeHtml(kw) + '</span>';
      })
      .join('');

    var evaBodyHtml = '';
    if (revealStage === 'hidden') {
      evaBodyHtml =
        '<p class="eva-hidden-notice">🎧 <strong>질문 원문이 숨겨져 있습니다.</strong> [질문 듣기]를 누른 뒤 핵심 단어만 잡아보세요.</p>';
    } else if (revealStage === 'keywords') {
      evaBodyHtml =
        '<div style="margin-bottom:6px;font-size:0.82rem;color:var(--text-muted);">🔑 <strong>잡아야 할 핵심 키워드 (이 단어만 들려도 성공!):</strong></div>' +
        '<div class="keyword-chips">' + keywordsHtml + '</div>';
    } else {
      evaBodyHtml =
        '<p class="eva-text">' + escapeHtml(q.evaQuestion) + '</p>' +
        '<p class="eva-ko">' + escapeHtml(q.koreanSummary) + '</p>' +
        '<div class="keyword-chips" style="margin-top:8px;">' + keywordsHtml + '</div>';
    }

    var fillersHtml = (patternObj.fillers || [])
      .map(function (f) {
        return '<span class="badge badge-neutral">' + escapeHtml(f) + '</span>';
      })
      .join(' ');

    var qAudioId = 'bank-q-' + q.id;
    var pAudioId = 'bank-p-' + q.id;
    var panicAudioId = 'bank-panic-' + q.id;

    var vocabHtml = '';
    if (Array.isArray(q.keyVocab) && q.keyVocab.length > 0) {
      vocabHtml =
        '<div class="vocab-box">' +
          '<div class="vocab-title">📖 핵심 단어장 (단어를 누르면 원어민 발음을 들을 수 있어요)</div>' +
          '<div class="vocab-grid">' +
            q.keyVocab
              .map(function (v, idx) {
                var vAudioId = 'vocab-' + q.id + '-' + idx;
                return (
                  '<button type="button" class="vocab-chip" data-audio-id="' + vAudioId + '" data-speak-text="' + escapeHtml(v.word) + '" title="클릭해서 발음 듣기">' +
                    '<span>🔊</span>' +
                    '<span class="vocab-word">' + escapeHtml(v.word) + '</span>' +
                    (v.pron ? '<span class="vocab-pron">[' + escapeHtml(v.pron) + ']</span>' : '') +
                    '<span class="vocab-meaning">' + escapeHtml(v.meaning) + '</span>' +
                  '</button>'
                );
              })
              .join('') +
          '</div>' +
        '</div>';
    }

    return (
      '<article class="question-card' + (isMastered ? ' is-mastered' : '') + '" id="question-card-' + escapeHtml(q.id) + '">' +
        '<div class="q-card-header">' +
          '<div class="q-meta">' +
            '<span class="badge ' + getCategoryBadgeClass(q.category) + '">' + escapeHtml(getCategoryLabel(q.category)) + '</span>' +
            (q.isRecommendedSurvey ? '<span class="badge badge-success">⭐ 추천 서베이</span>' : '') +
            '<span class="badge badge-neutral">' + escapeHtml(q.questionOrderHint || '') + '</span>' +
            '<strong style="font-size:1rem;">' + escapeHtml(q.topic) + '</strong>' +
            '<span class="badge badge-primary">' + escapeHtml(q.questionTypeLabel || q.questionType) + '</span>' +
            (q.tenseAlert ? '<span class="badge badge-warning">⏰ ' + escapeHtml(q.tenseAlert) + '</span>' : '') +
          '</div>' +
          '<div class="q-actions">' +
            '<button type="button" class="btn btn-sm ' + (isMastered ? 'btn-success' : '') + '" data-master-toggle="' + escapeHtml(q.id) + '">' +
              (isMastered ? '✅ 암기 완료' : '⬜ 내 답변 암기 체크') +
            '</button>' +
          '</div>' +
        '</div>' +

        '<div class="eva-box">' +
          '<div class="eva-label">' +
            '<span>Eva의 질문</span>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-sm btn-primary" data-audio-id="' + qAudioId + '" data-audio-label="🔊 질문 듣기" data-speak-text="' + escapeHtml(q.evaQuestion) + '">🔊 질문 듣기</button>' +
              '<button type="button" class="btn btn-sm ' + (revealStage === 'keywords' ? 'btn-outline-primary' : '') + '" data-reveal-stage="keywords" data-q-id="' + escapeHtml(q.id) + '">🔑 키워드 힌트</button>' +
              '<button type="button" class="btn btn-sm ' + (revealStage === 'full' ? 'btn-outline-primary' : '') + '" data-reveal-stage="full" data-q-id="' + escapeHtml(q.id) + '">📄 전체 스크립트</button>' +
              (revealStage !== 'hidden' ? '<button type="button" class="btn btn-sm" data-reveal-stage="hidden" data-q-id="' + escapeHtml(q.id) + '">🙈 숨기기</button>' : '') +
            '</div>' +
          '</div>' +
          evaBodyHtml +
        '</div>' +

        '<div class="pattern-box">' +
          '<div class="pattern-header">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<strong style="font-size:0.9rem;color:#312e81;">💡 내 상황 맞춤 만능 패턴</strong>' +
              '<div class="level-toggle">' +
                '<button type="button" class="' + (level === 'im2' ? 'is-active' : '') + '" data-level-q="' + escapeHtml(q.id) + '" data-level-val="im2">IM2</button>' +
                '<button type="button" class="' + (level === 'im3_ih' ? 'is-active' : '') + '" data-level-q="' + escapeHtml(q.id) + '" data-level-val="im3_ih">IM3 / IH</button>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-sm" data-toggle-ko-q="' + escapeHtml(q.id) + '">' +
                (showKo ? '🇰🇷 해석 숨기기' : '🇰🇷 해석 보기') +
              '</button>' +
              '<button type="button" class="btn btn-sm btn-outline-primary" data-audio-id="' + pAudioId + '" data-audio-label="🔊 답변 듣기" data-speak-text="' + escapeHtml(resolvedPattern) + '">🔊 답변 듣기</button>' +
            '</div>' +
          '</div>' +
          '<p class="pattern-en">' + resolvedPatternHtml + '</p>' +
          (showKo && resolvedTranslationHtml
            ? '<div class="pattern-translation-box"><strong>🇰🇷 한글 해석:</strong> <span>' + resolvedTranslationHtml + '</span></div>'
            : '') +
          (patternObj.koreanTip ? '<p class="pattern-ko" style="margin-top:8px;">💬 <strong>팁:</strong> ' + escapeHtml(patternObj.koreanTip) + '</p>' : '') +
          (fillersHtml ? '<div style="margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:6px;"><span style="font-size:0.78rem;color:#4338ca;font-weight:700;">필수 필러:</span> ' + fillersHtml + '</div>' : '') +
        '</div>' +

        vocabHtml +

        '<details class="panic-details">' +
          '<summary>🚨 못 들었을 때 패닉 탈출 멘트 &amp; 스토리 재활용 팁</summary>' +
          '<div class="panic-box" style="margin-top:8px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">' +
              '<strong>패닉 탈출 멘트 (질문 놓쳤을 때):</strong>' +
              '<button type="button" class="btn btn-sm btn-outline-primary" data-audio-id="' + panicAudioId + '" data-audio-label="🔊 듣기" data-speak-text="' + escapeHtml(resolvedPanic) + '">🔊 듣기</button>' +
            '</div>' +
            '<p class="eva-text" style="margin-bottom:6px;">' + escapeHtml(resolvedPanic) + '</p>' +
            (resolvedPanicKoHtml ? '<p class="eva-ko" style="margin-bottom:6px;">🇰🇷 <strong>해석:</strong> ' + resolvedPanicKoHtml + '</p>' : '') +
            (q.storyRecyclingTip ? '<p style="margin:0;color:var(--text-muted);"><strong>♻️ 스토리 재활용:</strong> ' + escapeHtml(q.storyRecyclingTip) + '</p>' : '') +
          '</div>' +
        '</details>' +
      '</article>'
    );
  }

  function bindBankEvents(panel) {
    panel.querySelectorAll('[data-bank-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.bankCategory = btn.getAttribute('data-bank-cat');
        state.bankTopic = 'all';
        renderBank();
      });
    });

    var topicSelect = panel.querySelector('#bank-topic-filter');
    if (topicSelect) {
      topicSelect.addEventListener('change', function () {
        state.bankTopic = topicSelect.value || 'all';
        renderBank();
      });
    }

    var rateSelect = panel.querySelector('#bank-speech-rate');
    if (rateSelect) {
      rateSelect.addEventListener('change', function () {
        state.bankSpeechRate = parseFloat(rateSelect.value) || 1.0;
      });
    }

    var maskBtn = panel.querySelector('#bank-toggle-mask');
    if (maskBtn) {
      maskBtn.addEventListener('click', function () {
        state.bankDefaultMask = state.bankDefaultMask === 'hidden' ? 'full' : 'hidden';
        state.cardRevealStage = {};
        renderBank();
      });
    }

    var transBtn = panel.querySelector('#bank-toggle-translation');
    if (transBtn) {
      transBtn.addEventListener('click', function () {
        state.bankShowTranslation = !state.bankShowTranslation;
        state.cardShowTranslation = {};
        renderBank();
      });
    }

    var unmasteredBtn = panel.querySelector('#bank-toggle-unmastered');
    if (unmasteredBtn) {
      unmasteredBtn.addEventListener('click', function () {
        state.bankOnlyUnmastered = !state.bankOnlyUnmastered;
        renderBank();
      });
    }

    var searchInput = panel.querySelector('#bank-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.bankSearch = searchInput.value;
        var cursorPos = searchInput.selectionStart;
        renderBank();
        var nextInput = document.getElementById('bank-search-input');
        if (nextInput) {
          nextInput.focus();
          if (typeof cursorPos === 'number') {
            nextInput.setSelectionRange(cursorPos, cursorPos);
          }
        }
      });
    }

    panel.querySelectorAll('[data-reveal-stage]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qId = btn.getAttribute('data-q-id');
        var stage = btn.getAttribute('data-reveal-stage');
        state.cardRevealStage[qId] = stage;
        renderBank();
      });
    });

    panel.querySelectorAll('[data-level-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qId = btn.getAttribute('data-level-q');
        var val = btn.getAttribute('data-level-val');
        state.cardPatternLevel[qId] = val;
        renderBank();
      });
    });

    panel.querySelectorAll('[data-toggle-ko-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qId = btn.getAttribute('data-toggle-ko-q');
        var current = state.cardShowTranslation[qId] !== undefined
          ? !!state.cardShowTranslation[qId]
          : state.bankShowTranslation;
        state.cardShowTranslation[qId] = !current;
        renderBank();
      });
    });

    panel.querySelectorAll('[data-master-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qId = btn.getAttribute('data-master-toggle');
        var app = getApp();
        if (app && typeof app.toggleMastered === 'function') {
          app.toggleMastered(qId);
        }
        renderBank();
      });
    });

    panel.querySelectorAll('[data-speak-text]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        speakText(btn.getAttribute('data-speak-text'), btn.getAttribute('data-audio-id'));
      });
    });
  }

  /* ========================================================================
     TAB 4: 2주 학습 로드맵 (Roadmap)
     ======================================================================== */
  function renderRoadmap() {
    var panel = document.getElementById('panel-roadmap');
    if (!panel) return;

    var data = getData();
    if (!data || !Array.isArray(data.roadmap)) {
      panel.innerHTML = '<div class="panel-loading">2주 학습 로드맵 데이터를 불러오는 중입니다...</div>';
      return;
    }

    var progress = getProgressSafe();
    var completedTaskSet = {};
    (progress.completedTasks || []).forEach(function (id) {
      completedTaskSet[id] = true;
    });

    var totalTasks = 0;
    var doneTasks = 0;
    var doneDays = 0;

    data.roadmap.forEach(function (dayObj) {
      var tasks = dayObj.tasks || [];
      var dayDoneCount = 0;
      tasks.forEach(function (t) {
        totalTasks += 1;
        if (completedTaskSet[t.id]) {
          doneTasks += 1;
          dayDoneCount += 1;
        }
      });
      if (tasks.length > 0 && dayDoneCount === tasks.length) {
        doneDays += 1;
      }
    });

    var pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    var filteredDays = data.roadmap.filter(function (dayObj) {
      if (state.roadmapWeekFilter === '1') return dayObj.week === 1;
      if (state.roadmapWeekFilter === '2') return dayObj.week === 2;
      return true;
    });

    var qTopicMap = {};
    (data.questions || []).forEach(function (q) {
      qTopicMap[q.id] = (q.questionOrderHint ? q.questionOrderHint + ' ' : '') + q.topic;
    });

    var daysHtml = filteredDays
      .map(function (dayObj) {
        var tasks = dayObj.tasks || [];
        var dayDoneCount = tasks.filter(function (t) {
          return !!completedTaskSet[t.id];
        }).length;
        var isDayDone = tasks.length > 0 && dayDoneCount === tasks.length;

        var tasksHtml = tasks
          .map(function (t) {
            var checked = !!completedTaskSet[t.id];
            return (
              '<label class="roadmap-task-item' + (checked ? ' is-checked' : '') + '">' +
                '<input type="checkbox" class="roadmap-task-check" data-task-id="' + escapeHtml(t.id) + '" ' + (checked ? 'checked' : '') + ' />' +
                '<span>' + escapeHtml(t.text) + '</span>' +
              '</label>'
            );
          })
          .join('');

        var recLinksHtml = (dayObj.recommendedQuestionIds || [])
          .map(function (qId) {
            var label = qTopicMap[qId] || qId;
            return (
              '<button type="button" class="btn btn-sm btn-outline-primary btn-pill" data-jump-question="' + escapeHtml(qId) + '">' +
                '👉 ' + escapeHtml(label) +
              '</button>'
            );
          })
          .join(' ');

        return (
          '<article class="roadmap-day' + (isDayDone ? ' is-done' : '') + '">' +
            '<div class="roadmap-body">' +
              '<div class="roadmap-top">' +
                '<span class="roadmap-day-badge">Day ' + dayObj.day + ' · ' + dayObj.week + '주차</span>' +
                '<span class="badge badge-neutral">⏱ ' + escapeHtml(dayObj.duration || '35분') + '</span>' +
                '<span class="badge ' + (isDayDone ? 'badge-success' : 'badge-primary') + '">' + dayDoneCount + ' / ' + tasks.length + ' 완료</span>' +
                '<h3 class="roadmap-title">' + escapeHtml(dayObj.title) + '</h3>' +
              '</div>' +
              '<p style="margin:4px 0 10px;font-size:0.88rem;color:var(--text-muted);">🎯 ' + escapeHtml(dayObj.goal) + '</p>' +
              '<div class="roadmap-task-list">' + tasksHtml + '</div>' +
              (recLinksHtml ? '<div class="roadmap-links"><span style="font-size:0.8rem;font-weight:700;color:var(--text-light);">오늘의 추천 질문:</span> ' + recLinksHtml + '</div>' : '') +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    panel.innerHTML =
      '<div class="section-header">' +
        '<h2>📅 2주(14일) 하루 30~45분 학습 로드맵</h2>' +
        '<p>1주차는 서베이·돌발 만능 스토리 완성, 2주차는 롤플레이·고급·실전 모의고사로 IM2~IH를 굳힙니다.</p>' +
      '</div>' +
      (window.OPIC_VIEWS_KILLER && window.OPIC_VIEWS_KILLER.roadmapBanner ? window.OPIC_VIEWS_KILLER.roadmapBanner() : '') +

      '<div class="card roadmap-summary">' +
        '<div>' +
          '<div style="font-weight:700;font-size:1rem;">전체 진행률: ' + pct + '% (' + doneTasks + ' / ' + totalTasks + ' 미션)</div>' +
          '<div style="font-size:0.85rem;color:var(--text-muted);">완료한 학습일: ' + doneDays + ' / ' + data.roadmap.length + '일</div>' +
        '</div>' +
        '<div class="progress-bar-wrap" aria-label="학습 진도율">' +
          '<div class="progress-bar-fill" style="width:' + pct + '%;"></div>' +
        '</div>' +
      '</div>' +

      '<div class="filter-bar">' +
        '<button type="button" class="filter-pill' + (state.roadmapWeekFilter === 'all' ? ' is-active' : '') + '" data-week-filter="all">전체 14일</button>' +
        '<button type="button" class="filter-pill' + (state.roadmapWeekFilter === '1' ? ' is-active' : '') + '" data-week-filter="1">1주차 (기초·서베이·돌발)</button>' +
        '<button type="button" class="filter-pill' + (state.roadmapWeekFilter === '2' ? ' is-active' : '') + '" data-week-filter="2">2주차 (롤플레이·고급·모의고사)</button>' +
      '</div>' +

      '<div>' + daysHtml + '</div>';

    panel.querySelectorAll('[data-week-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.roadmapWeekFilter = btn.getAttribute('data-week-filter');
        renderRoadmap();
      });
    });

    panel.querySelectorAll('.roadmap-task-check').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var taskId = cb.getAttribute('data-task-id');
        var app = getApp();
        if (app && typeof app.toggleTask === 'function') {
          app.toggleTask(taskId);
        }
        renderRoadmap();
      });
    });

    panel.querySelectorAll('[data-jump-question]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qId = btn.getAttribute('data-jump-question');
        var app = getApp();
        if (app && typeof app.switchTab === 'function') {
          app.switchTab('tab-bank', { questionId: qId });
        }
      });
    });
  }

  function renderAll() {
    renderCram();
    renderBank();
    renderRoadmap();
  }

  window.OPIC_VIEWS_GUIDE = {
    renderAll: renderAll,
    renderCram: renderCram,
    renderBank: renderBank,
    renderRoadmap: renderRoadmap
  };
})();
