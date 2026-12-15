/**
 * js/views-practice.js
 * Interactive Listening & Speaking Simulator:
 * 1. 15-Question Mock Exam (with 2-listen rule, timer, IM2~IH self-check rubric)
 * 2. Role-Play 11-12-13 Intensive Drill
 * 3. Unexpected Topic Random Drill
 * 4. Memory Flashcard Mode
 */
(function (global, doc) {
  'use strict';

  var state = {
    mode: 'mock', // 'mock' | 'roleplay' | 'unexpected' | 'flashcard'
    speed: 1.0,
    limitTwoListens: true,
    isSpeaking: false,

    // Per-question reveal & listen state
    listensUsed: 0,
    showKeywords: false,
    showScript: false,
    revealLevel: 0, // 0 = 아무것도 안 보임 → 1 키워드 → 2 영어 원문 → 3 한글 번역
    ttsWaitTimer: null,

    // 답변 녹음 (음성 인식으로 받아 적고 발화량 채점)
    rec: null, // { session, state:'recording'|'stopping', start, transcript, interim, srError, heard }
    recResult: null, // { qid, seconds, words, transcript, feedback, coverage, srUsed, empty }
    showPanic: false,
    showPattern: false,
    patternLevelOverride: null, // null -> follow target grade

    // Timer state
    timerSeconds: 0,
    timerRunning: false,
    timerIntervalId: null,

    // Mock exam state
    mockBlueprintIdx: 0,
    mockStarted: false,
    mockIdx: 0,
    mockFinished: false,
    rubricChecks: {
      tense: false,
      pattern: false,
      fillers: false,
      volume: false
    },
    mockMemo: '',

    // Roleplay state
    rpSetIdx: 0,
    rpStepIdx: 0,

    // Unexpected drill state
    unexpIdx: 0,

    // Flashcard state
    fcFilter: 'all',
    fcOnlyUnmastered: false,
    fcIdx: 0,
    fcFlipped: false
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getApp() {
    return global.OPIC_APP || {};
  }

  function getData() {
    return global.OPIC_DATA || {};
  }

  function getSpeech() {
    return global.OPIC_SPEECH || null;
  }

  function getQuestions() {
    var data = getData();
    return Array.isArray(data.questions) ? data.questions : [];
  }

  function findQuestionById(id) {
    var qs = getQuestions();
    for (var i = 0; i < qs.length; i++) {
      if (qs[i].id === id) return qs[i];
    }
    return null;
  }

  function getTargetSeconds() {
    var app = getApp();
    var profile = app.getProfile ? app.getProfile() : { target: 'IM3' };
    if (profile.target === 'IM2') return 40;
    if (profile.target === 'IH') return 75;
    return 60;
  }

  function getDefaultPatternLevel() {
    var app = getApp();
    var profile = app.getProfile ? app.getProfile() : { target: 'IM3' };
    return profile.target === 'IM2' ? 'im2' : 'im3_ih';
  }

  function stopTimer() {
    if (state.timerIntervalId) {
      global.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
    state.timerRunning = false;
  }

  function resetQuestionUiState() {
    stopTimer();
    var speech = getSpeech();
    if (speech && speech.stop) speech.stop();
    state.isSpeaking = false;
    state.listensUsed = 0;
    state.showKeywords = false;
    state.showScript = false;
    state.revealLevel = 0;
    cancelSimRecording();
    state.recResult = null;
    if (state.ttsWaitTimer) { global.clearTimeout(state.ttsWaitTimer); state.ttsWaitTimer = null; }
    state.showPanic = false;
    state.showPattern = false;
    state.patternLevelOverride = null;
    state.timerSeconds = 0;
    state.fcFlipped = false;
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function startTimer() {
    if (state.timerRunning) return;
    state.timerRunning = true;
    state.timerIntervalId = global.setInterval(function () {
      state.timerSeconds += 1;
      var timerEl = doc.getElementById('sim-timer-display');
      if (timerEl) {
        timerEl.textContent = formatTime(state.timerSeconds);
        var target = getTargetSeconds();
        timerEl.classList.toggle('badge-success', state.timerSeconds >= target);
        timerEl.classList.toggle('badge-primary', state.timerSeconds < target);
      }
    }, 1000);
    render();
  }

  function pauseTimer() {
    stopTimer();
    render();
  }

  function resetTimer() {
    stopTimer();
    state.timerSeconds = 0;
    render();
  }

  function canListenNow() {
    if (!state.limitTwoListens) return true;
    return state.listensUsed < 2;
  }

  function speakQuestion(text) {
    var speech = getSpeech();
    var app = getApp();
    if (!speech || !speech.isSupported || !speech.isSupported()) {
      if (app.toast) app.toast('이 브라우저는 음성 재생을 지원하지 않습니다. 키워드/스크립트 보기를 활용해 주세요.');
      return;
    }
    if (!canListenNow()) {
      if (app.toast) app.toast('실전 2회 듣기 제한에 도달했습니다. 무제한 연습 모드로 전환하거나 스크립트를 확인하세요.');
      return;
    }

    if (state.rec) {
      if (app.toast) app.toast('녹음 중에는 질문을 다시 들을 수 없어요. 먼저 ■ 답변 끝을 누르세요.');
      return;
    }
    var started = false;
    if (state.ttsWaitTimer) global.clearTimeout(state.ttsWaitTimer);
    // 3초 안에 소리가 시작되지 않으면 횟수를 차감하지 않고 안내한다
    state.ttsWaitTimer = global.setTimeout(function () {
      state.ttsWaitTimer = null;
      if (started) return;
      if (speech.stop) speech.stop();
      state.isSpeaking = false;
      if (app.toast) app.toast('🔇 음성이 재생되지 않았어요. 듣기 횟수는 차감하지 않았어요. 휴대폰 무음 모드·볼륨, 영어 음성 설치 여부를 확인하세요.');
      render();
    }, 3000);
    speech.speak(text, {
      rate: state.speed,
      onStart: function () {
        if (started) return;
        started = true;
        if (state.ttsWaitTimer) { global.clearTimeout(state.ttsWaitTimer); state.ttsWaitTimer = null; }
        state.listensUsed += 1; // 실제로 소리가 나기 시작한 뒤에만 차감
        state.isSpeaking = true;
        render();
      },
      onEnd: function () {
        state.isSpeaking = false;
        render();
      },
      onError: function (_, msg) {
        if (state.ttsWaitTimer) { global.clearTimeout(state.ttsWaitTimer); state.ttsWaitTimer = null; }
        state.isSpeaking = false;
        if (app.toast && msg) app.toast(msg + (started ? '' : ' (듣기 횟수는 차감하지 않았어요)'));
        render();
      }
    });
    render();
  }

  // ================= 답변 녹음 (시뮬레이터) =================
  var simSession = 0;
  function hasSR() { return !!(global.SpeechRecognition || global.webkitSpeechRecognition); }
  function simRecSupported() { return hasSR(); }

  function startSimRecording(q) {
    var app = getApp();
    if (state.rec) return;
    if (!hasSR()) {
      if (app.toast) app.toast('이 브라우저는 음성 인식을 지원하지 않아요. 안드로이드 Chrome 또는 아이폰 Safari에서 열어주세요. 타이머만 사용할 수 있어요.');
      return;
    }
    var speech = getSpeech();
    if (speech && speech.stop) speech.stop();
    state.isSpeaking = false;
    var session = ++simSession;
    state.recResult = null;
    state.rec = { session: session, state: 'recording', start: Date.now(), transcript: '', interim: '', srError: '', heard: false, qid: q.id };
    state.timerSeconds = 0;
    stopTimer();
    startTimer(); // render 포함
    simRecognize(session, '');
  }

  function simRecognize(session, carry) {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    var r;
    try {
      r = new SR();
      r.lang = 'en-US';
      r.continuous = true;
      r.interimResults = true;
    } catch (e) { abortSimForPermission('start-failed'); return; }
    var finals = [];
    function alive() { return state.rec && state.rec.session === session; }
    r.onspeechstart = function () { if (alive()) { state.rec.heard = true; updateSimLive(); } };
    r.onresult = function (ev) {
      if (!alive()) return;
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var t = ev.results[i][0].transcript.trim();
        if (ev.results[i].isFinal) finals.push(t); else interim += (interim ? ' ' : '') + t;
      }
      state.rec.heard = true;
      state.rec.transcript = (carry + ' ' + finals.join(' ')).trim();
      state.rec.interim = interim;
      updateSimLive();
    };
    r.onerror = function (ev) {
      if (!alive()) return;
      var code = (ev && ev.error) || 'unknown';
      if (code === 'aborted' || code === 'no-speech') return;
      state.rec.srError = code;
      // 마이크가 막히면 녹음하는 척하지 않고 즉시 멈춘다 (기록도 남기지 않음)
      if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') abortSimForPermission(code);
    };
    r.onend = function () {
      if (!alive()) return;
      if (state.rec.state === 'recording') {
        if (state.rec.srError === 'network') { abortSimForPermission('network'); return; }
        if (state.rec.interim) { state.rec.transcript = (state.rec.transcript + ' ' + state.rec.interim).trim(); state.rec.interim = ''; }
        simRecognize(session, state.rec.transcript); // 침묵으로 끊기면 이어서 듣기
        return;
      }
      finishSimRecording(session);
    };
    state.rec.recognition = r;
    try { r.start(); } catch (e) { abortSimForPermission('start-failed'); }
  }

  function updateSimLive() {
    var el = doc.getElementById('sim-rec-live');
    if (!el || !state.rec) return;
    el.innerHTML = (state.rec.heard ? '🗣️ ' : '🎤 말해 보세요… ') + esc(state.rec.transcript) + ' <span style="color:var(--text-light);">' + esc(state.rec.interim) + '</span>';
  }

  function stopSimRecording() {
    var rec = state.rec;
    if (!rec || rec.state !== 'recording') return;
    rec.state = 'stopping';
    rec.seconds = Math.max(1, Math.round((Date.now() - rec.start) / 1000));
    stopTimer();
    var session = rec.session;
    try { rec.recognition && rec.recognition.stop(); } catch (e) { /* ignore */ }
    // 인식 서버의 마지막 결과를 최대 2.5초 기다린 뒤 채점
    global.setTimeout(function () { finishSimRecording(session); }, 2500);
    render();
  }

  function finishSimRecording(session) {
    var rec = state.rec;
    if (!rec || rec.session !== session || rec.state !== 'stopping') return;
    state.rec = null;
    var transcript = (rec.transcript + ' ' + (rec.interim || '')).trim();
    var q = findQuestionById(rec.qid);
    var killer = global.OPIC_VIEWS_KILLER;
    var analysis = killer && killer.analyzeAnswer && q ? killer.analyzeAnswer(q, transcript, rec.seconds, true) : { words: (transcript.match(/[A-Za-z']+/g) || []).length, feedback: [], coverage: null };
    state.recResult = { qid: rec.qid, seconds: rec.seconds, words: analysis.words, transcript: transcript, feedback: analysis.feedback || [], coverage: analysis.coverage, empty: !transcript };
    if (transcript && killer && killer.logAttempt) killer.logAttempt(rec.qid, rec.seconds, analysis.words);
    render();
  }

  function cancelSimRecording() {
    if (!state.rec) return;
    var r = state.rec.recognition;
    state.rec = null;
    simSession += 1;
    try { r && (r.abort ? r.abort() : r.stop()); } catch (e) { /* ignore */ }
    stopTimer();
  }

  function abortSimForPermission(code) {
    var app = getApp();
    cancelSimRecording();
    state.timerSeconds = 0;
    state.recResult = null;
    var msg = code === 'network'
      ? '🌐 음성 인식 서버에 연결하지 못해 녹음을 멈췄어요. 인터넷 연결을 확인하세요.'
      : code === 'audio-capture'
        ? '🎤 마이크를 쓸 수 없어 녹음을 멈췄어요. 다른 앱이 마이크를 쓰고 있는지 확인하세요.'
        : (global.OPIC_ENV === 'artifact'
          ? '🎤 받아쓰기를 시작하지 못해 녹음을 멈췄어요. 휴대폰은 Chrome 브라우저에서 claude.ai로 열고, 마이크를 물으면 허용하세요.'
          : '🎤 마이크 권한이 막혀 녹음을 멈췄어요. 주소창의 🔒(아이폰은 aA) → 마이크 허용 후 새로고침하세요.');
    if (app.toast) app.toast(msg);
    render();
  }

  function speakPatternText(text) {
    var speech = getSpeech();
    var app = getApp();
    if (!speech || !speech.isSupported || !speech.isSupported()) {
      if (app.toast) app.toast('이 브라우저는 음성 재생을 지원하지 않습니다.');
      return;
    }
    speech.speak(text, {
      rate: state.speed,
      onStart: function () {
        state.isSpeaking = true;
        render();
      },
      onEnd: function () {
        state.isSpeaking = false;
        render();
      },
      onError: function (_, msg) {
        state.isSpeaking = false;
        if (app.toast && msg) app.toast(msg);
        render();
      }
    });
  }

  function resolveText(template) {
    var app = getApp();
    return app.resolvePattern ? app.resolvePattern(template) : String(template || '');
  }

  function resolveHtml(template) {
    var app = getApp();
    return app.resolvePatternHtml ? app.resolvePatternHtml(template) : esc(resolveText(template));
  }

  function getMockQuestions() {
    var data = getData();
    var blueprints = Array.isArray(data.mockExamBlueprints) ? data.mockExamBlueprints : [];
    var bp = blueprints[state.mockBlueprintIdx] || blueprints[0];
    var qs = [];
    if (bp && Array.isArray(bp.questionIds)) {
      for (var i = 0; i < bp.questionIds.length; i++) {
        var found = findQuestionById(bp.questionIds[i]);
        if (found) qs.push(found);
      }
    }
    if (qs.length === 0) {
      qs = getQuestions().slice(0, 15);
    }
    return { blueprint: bp, questions: qs };
  }

  function getRoleplaySets() {
    var qs = getQuestions().filter(function (q) {
      return q.category === 'roleplay';
    });
    var sets = [];
    for (var i = 0; i < qs.length; i += 3) {
      sets.push(qs.slice(i, i + 3));
    }
    return sets;
  }

  function getUnexpectedQuestions() {
    return getQuestions().filter(function (q) {
      return q.category === 'unexpected';
    });
  }

  function getFlashcardQuestions() {
    var app = getApp();
    var qs = getQuestions().filter(function (q) {
      if (state.fcFilter === 'recommended') {
        if (!q.isRecommendedSurvey) return false;
      } else if (state.fcFilter !== 'all' && q.category !== state.fcFilter) {
        return false;
      }
      if (state.fcOnlyUnmastered && app.isMastered && app.isMastered(q.id)) return false;
      return true;
    });
    return qs;
  }

  function renderToolbar() {
    var speech = getSpeech();
    var status = speech && speech.getVoicesStatus ? speech.getVoicesStatus() : { supported: false, message: '음성 엔진을 찾을 수 없습니다.' };
    var speeds = [
      { val: 0.75, label: '0.75x (느리게 - 듣기 연습)' },
      { val: 1.0, label: '1.0x (실전 속도)' },
      { val: 1.15, label: '1.15x (빠르게)' }
    ];

    var speedBtns = speeds
      .map(function (s) {
        var active = Math.abs(state.speed - s.val) < 0.01 ? ' is-active' : '';
        return '<button type="button" class="filter-pill' + active + '" data-action="set-speed" data-rate="' + s.val + '">' + esc(s.label) + '</button>';
      })
      .join('');

    var limitLabel = state.limitTwoListens ? '🔒 실전 2회 듣기 제한 ON' : '♾️ 무제한 연습 모드';
    var limitBtnClass = state.limitTwoListens ? 'btn btn-sm btn-primary' : 'btn btn-sm';

    return (
      '<div class="sim-toolbar">' +
        '<div class="audio-controls">' +
          '<span class="badge badge-neutral">속도</span>' +
          speedBtns +
        '</div>' +
        '<div class="audio-controls">' +
          '<button type="button" class="' + limitBtnClass + '" data-action="toggle-listen-limit">' + limitLabel + '</button>' +
          (state.isSpeaking ? '<button type="button" class="btn btn-sm" data-action="stop-speech">⏹ 정지</button>' : '') +
        '</div>' +
        (!status.supported
          ? '<div style="width:100%;font-size:0.82rem;color:#b45309;background:#fffbeb;padding:6px 10px;border-radius:6px;">⚠️ ' + esc(status.message) + '</div>'
          : (status.voicesLoaded && status.totalVoices > 0 && !status.hasEnglishVoice
            ? '<div style="width:100%;font-size:0.82rem;color:#b45309;background:#fffbeb;padding:6px 10px;border-radius:6px;">⚠️ 이 기기에서 <b>영어 음성</b>을 찾지 못했어요. 소리가 안 나거나 어색한 발음으로 읽을 수 있어요. 휴대폰 설정 → 텍스트 음성 변환(TTS) / 손쉬운 사용 → 말하기에서 영어(미국) 음성을 설치하세요.</div>'
            : '')) +
      '</div>'
    );
  }

  function renderKeyVocabHtml(q) {
    if (!q || !Array.isArray(q.keyVocab) || q.keyVocab.length === 0) return '';
    return (
      '<div style="margin-top:10px;padding:10px 12px;background:#f8fafc;border:1px solid var(--border);border-radius:var(--radius-sm);">' +
        '<div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">📖 핵심 단어장 (단어를 클릭하면 발음을 들려줍니다)</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          q.keyVocab.map(function (v) {
            return (
              '<button type="button" class="btn btn-sm" data-action="speak-pattern" data-text="' + esc(v.word) + '" title="클릭해서 발음 듣기" style="text-align:left;background:#fff;">' +
                '<span>🔊 <strong style="font-family:var(--font-en);color:var(--primary);">' + esc(v.word) + '</strong>' +
                (v.pron ? ' <small style="color:var(--text-light);">[' + esc(v.pron) + ']</small>' : '') +
                ' — ' + esc(v.meaning) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderPatternDetailBox(q, patternObj, level, marginTop) {
    if (!patternObj) return '';
    var resolvedPattern = resolveText(patternObj.text);
    var resolvedPatternHtml = resolveHtml(patternObj.text);
    var translationHtml = patternObj.koreanTranslation
      ? '<div style="margin:8px 0;padding:8px 10px;background:rgba(255,255,255,0.75);border-radius:6px;font-size:0.88rem;color:var(--text);"><strong>🇰🇷 한글 해석:</strong> ' + resolveHtml(patternObj.koreanTranslation) + '</div>'
      : '';
    var fillersHtml = Array.isArray(patternObj.fillers)
      ? patternObj.fillers.map(function (f) { return '<span class="badge badge-primary">' + esc(f) + '</span>'; }).join(' ')
      : '';

    return (
      '<div class="pattern-box" style="margin-top:' + (marginTop || 0) + 'px;margin-bottom:0;">' +
        '<div class="pattern-header">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<strong>🧩 내 맞춤 만능패턴</strong>' +
            '<div class="level-toggle">' +
              '<button type="button" class="' + (level === 'im2' ? 'is-active' : '') + '" data-action="set-pattern-level" data-level="im2">IM2</button>' +
              '<button type="button" class="' + (level === 'im3_ih' ? 'is-active' : '') + '" data-action="set-pattern-level" data-level="im3_ih">IM3 / IH</button>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="btn btn-sm btn-outline-primary" data-action="speak-pattern" data-text="' + esc(resolvedPattern) + '">🔊 모범 답변 듣기</button>' +
        '</div>' +
        '<p class="pattern-en">' + resolvedPatternHtml + '</p>' +
        translationHtml +
        (patternObj.koreanTip ? '<p class="pattern-ko">💡 ' + esc(patternObj.koreanTip) + '</p>' : '') +
        (fillersHtml ? '<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;"><span style="font-size:0.78rem;color:var(--text-muted);">추천 필러:</span>' + fillersHtml + '</div>' : '') +
        (q.storyRecyclingTip ? '<p style="margin:8px 0 0;font-size:0.82rem;color:var(--text-muted);">♻️ 스토리 재활용: ' + esc(q.storyRecyclingTip) + '</p>' : '') +
      '</div>' +
      renderKeyVocabHtml(q)
    );
  }

  function renderQuestionStage(q, headerBadgeText) {
    if (!q) {
      return '<div class="card"><p>표시할 질문 데이터가 없습니다.</p></div>';
    }

    var app = getApp();
    var targetSec = getTargetSeconds();
    var level = state.patternLevelOverride || getDefaultPatternLevel();
    var patternObj = (q.universalPattern && (q.universalPattern[level] || q.universalPattern.im2 || q.universalPattern.im3_ih)) || null;
    var mastered = app.isMastered ? app.isMastered(q.id) : false;

    var listenBtnLabel = state.listensUsed === 0 ? '🔊 Eva 질문 듣기 (1회차)' : '🔁 다시 듣기 (Replay)';
    var listenDisabled = !canListenNow() ? ' disabled' : '';
    var listenStatusText = state.limitTwoListens
      ? '남은 듣기: ' + Math.max(0, 2 - state.listensUsed) + ' / 2회'
      : '무제한 듣기 (' + state.listensUsed + '회 재생)';

    var keywordsHtml = '';
    if (state.showKeywords && Array.isArray(q.listenKeywords)) {
      keywordsHtml =
        '<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">' +
          '<span style="font-size:0.82rem;font-weight:700;color:#0369a1;">핵심 캐치 키워드:</span>' +
          q.listenKeywords.map(function (kw) {
            return '<span class="badge badge-accent">' + esc(kw) + '</span>';
          }).join('') +
          (q.tenseAlert ? '<span class="badge badge-warning">시제: ' + esc(q.tenseAlert) + '</span>' : '') +
        '</div>';
    }

    var lv = state.revealLevel;
    var scriptHtml = '';
    if (lv >= 2) {
      scriptHtml =
        '<div class="eva-box" style="margin-top:10px;margin-bottom:0;">' +
          '<div class="eva-label"><span>Eva 질문 원문' + (lv >= 3 ? ' &amp; 해석' : '') + '</span><span class="badge badge-neutral">' + esc(q.questionTypeLabel || q.questionType || '') + '</span></div>' +
          '<p class="eva-text">' + esc(q.evaQuestion) + '</p>' +
          (lv >= 3 ? '<p class="eva-ko">' + esc(q.koreanSummary) + '</p>' : '') +
        '</div>';
    }
    var revealNames = ['', '🔑 키워드', '📝 영어 원문', '🇰🇷 한글 번역'];
    var revealBtn = lv < 3
      ? '<button type="button" class="btn btn-outline-primary" data-action="reveal-next">💡 힌트 ' + (lv + 1) + '/3: ' + revealNames[lv + 1] + ' 보기</button>'
      : '';
    var revealSteps = '<div class="sim-reveal-steps">' + [1, 2, 3].map(function (n) {
      return '<span class="sim-reveal-step' + (lv >= n ? ' is-open' : '') + '">' + revealNames[n] + '</span>';
    }).join('<span class="sim-reveal-arrow">→</span>') + (lv > 0 ? '<button type="button" class="btn btn-sm" data-action="reveal-reset">🙈 다시 숨기기</button>' : '') + '</div>';

    var panicHtml = '';
    if (state.showPanic && q.panicEscape) {
      panicHtml =
        '<div class="panic-box" style="margin-top:10px;">' +
          '<strong>🆘 질문을 놓쳤을 때 패닉 탈출 멘트:</strong><br/>' +
          '<span style="font-family:var(--font-en);">' + resolveHtml(q.panicEscape) + '</span>' +
          (q.panicEscapeKo ? '<div style="margin-top:4px;font-size:0.83rem;color:#92400e;">🇰🇷 ' + resolveHtml(q.panicEscapeKo) + '</div>' : '') +
        '</div>';
    }

    var patternHtml = state.showPattern ? renderPatternDetailBox(q, patternObj, level, 12) : '';

    var timerBadgeClass = state.timerSeconds >= targetSec ? 'badge-success' : 'badge-primary';

    return (
      '<div class="card">' +
        '<div class="q-card-header">' +
          '<div class="q-meta">' +
            (headerBadgeText ? '<span class="badge badge-primary">' + esc(headerBadgeText) + '</span>' : '') +
            (lv >= 1 ? '<span class="badge badge-neutral">' + esc(q.topic || '') + '</span>' : '<span class="badge badge-neutral">🔒 주제 숨김</span>') +
            (lv >= 2 ? '<span class="badge badge-accent">' + esc(q.questionTypeLabel || q.questionType || '') + '</span>' : '') +
          '</div>' +
          '<button type="button" class="btn btn-sm ' + (mastered ? 'btn-success' : '') + '" data-action="toggle-mastered" data-qid="' + esc(q.id) + '">' +
            (mastered ? '✅ 암기 완료' : '☆ 암기 체크') +
          '</button>' +
        '</div>' +

        '<!-- Step 1: Listening-First Stage -->' +
        '<div class="eva-box">' +
          '<div class="eva-label">' +
            '<span>🎧 1단계: 먼저 귀로만 들으세요 (원문 숨김)</span>' +
            '<span class="badge ' + (canListenNow() ? 'badge-accent' : 'badge-danger') + '">' + esc(listenStatusText) + '</span>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px;">' +
            '<button type="button" class="btn btn-primary" data-action="speak-question" data-text="' + esc(q.evaQuestion) + '"' + (state.rec ? ' disabled' : listenDisabled) + '>' + listenBtnLabel + '</button>' +
            (state.isSpeaking ? '<button type="button" class="btn" data-action="stop-speech">⏹ 정지</button>' : '') +
            revealBtn +
          '</div>' +
          revealSteps +
          keywordsHtml +
          scriptHtml +
        '</div>' +

        '<!-- Step 2: Response Timer & Panic Escape -->' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;background:var(--surface-alt);border-radius:var(--radius-sm);">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span style="font-size:0.85rem;font-weight:700;">⏱ 답변 타이머</span>' +
            '<span id="sim-timer-display" class="badge ' + timerBadgeClass + '" style="font-size:0.95rem;padding:4px 12px;">' + formatTime(state.timerSeconds) + '</span>' +
            '<span style="font-size:0.78rem;color:var(--text-muted);">(목표 ' + targetSec + '초+)</span>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            (state.timerRunning
              ? '<button type="button" class="btn btn-sm" data-action="pause-timer">⏸ 일시정지</button>'
              : '<button type="button" class="btn btn-sm btn-primary" data-action="start-timer">▶ 답변 시작</button>') +
            '<button type="button" class="btn btn-sm" data-action="reset-timer">↺ 초기화</button>' +
            '<button type="button" class="btn btn-sm" data-action="toggle-panic">' + (state.showPanic ? '🆘 패닉 멘트 닫기' : '🆘 패닉 탈출 멘트') + '</button>' +
            '<button type="button" class="btn btn-sm btn-outline-primary" data-action="toggle-pattern">' + (state.showPattern ? '🧩 만능패턴 닫기' : '🧩 만능패턴 확인') + '</button>' +
          '</div>' +
        '</div>' +
        renderSimRecHtml(q) +
        panicHtml +
        patternHtml +
      '</div>'
    );
  }

  function renderSimRecHtml(q) {
    var rec = state.rec && state.rec.qid === q.id ? state.rec : null;
    var res = state.recResult && state.recResult.qid === q.id ? state.recResult : null;
    var html = '<div class="sim-rec">';
    if (rec) {
      html += rec.state === 'stopping'
        ? '<button type="button" class="btn sim-rec-btn" disabled>⏳ 채점 중…</button>'
        : '<button type="button" class="btn sim-rec-btn is-recording" data-action="sim-rec-stop">■ 답변 끝</button>';
      html += '<div class="sim-rec-live" id="sim-rec-live">' + (rec.heard ? '🗣️ ' : '🎤 말해 보세요… ') + esc(rec.transcript) + '</div>';
    } else {
      html += '<button type="button" class="btn sim-rec-btn" data-action="sim-rec-start" data-qid="' + esc(q.id) + '"' + (simRecSupported() ? '' : ' disabled') + '>🎙️ 녹음하며 답하기 (발화량 채점)</button>' +
        (simRecSupported() ? '<span class="sim-rec-tip">질문을 들은 뒤 누르고 말하세요. 타이머도 함께 돌아요.</span>' : '<span class="sim-rec-tip">이 브라우저는 음성 인식을 지원하지 않아 녹음 채점을 쓸 수 없어요.</span>');
    }
    if (res && !rec) {
      if (res.empty) {
        html += '<div class="sim-rec-result is-empty">🎤 인식된 말이 없어요. 마이크 가까이에서 조금 더 크게 다시 말해 보세요. (기록은 남기지 않았어요)</div>';
      } else {
        html += '<div class="sim-rec-result">' +
          '<div class="sim-rec-stats"><span>⏱ <strong>' + res.seconds + '초</strong></span><span>💬 <strong>' + res.words + '단어</strong></span>' + (res.coverage !== null && res.coverage !== undefined ? '<span>🧩 모범답안 핵심어 <strong>' + res.coverage + '%</strong></span>' : '') + '</div>' +
          (res.feedback.length ? '<ul class="sim-rec-feedback">' + res.feedback.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' : '') +
          '<details><summary>🎤 인식된 내 답변 보기</summary><p class="sim-rec-text">' + esc(res.transcript) + '</p></details>' +
        '</div>';
      }
    }
    return html + '</div>';
  }

  function renderMockMode() {
    var app = getApp();
    var data = getData();
    var blueprints = Array.isArray(data.mockExamBlueprints) ? data.mockExamBlueprints : [];
    var mockData = getMockQuestions();
    var qs = mockData.questions;

    if (!state.mockStarted) {
      var progress = app.getProgress ? app.getProgress() : { mockHistory: [] };
      var historyHtml = '';
      if (progress.mockHistory && progress.mockHistory.length > 0) {
        historyHtml =
          '<div class="card">' +
            '<h3 class="card-title">📊 최근 모의고사 기록</h3>' +
            progress.mockHistory.slice(0, 5).map(function (h) {
              var dateStr = h.date ? h.date.slice(0, 10) : '';
              return (
                '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.86rem;gap:8px;flex-wrap:wrap;">' +
                  '<span><strong>' + esc(h.title || '실전 모의고사') + '</strong> <small style="color:var(--text-light);">(' + esc(dateStr) + ')</small></span>' +
                  '<span class="badge badge-success">자기평가 ' + esc(h.score || 0) + ' / 4 항목</span>' +
                '</div>'
              );
            }).join('') +
          '</div>';
      }

      var bpCards = blueprints.map(function (bp, idx) {
        var active = idx === state.mockBlueprintIdx ? ' style="border-color:var(--primary);background:var(--surface-tint);"' : '';
        return (
          '<div class="card"' + active + '>' +
            '<div class="card-title">' +
              '<span>' + esc(bp.title) + '</span>' +
              '<span class="badge badge-primary">' + (bp.questionIds ? bp.questionIds.length : 15) + '문항</span>' +
            '</div>' +
            '<p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-muted);">' + esc(bp.description) + '</p>' +
            '<button type="button" class="btn btn-primary" data-action="start-mock" data-bp-idx="' + idx + '">🚀 이 세트로 모의고사 시작</button>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="card">' +
          '<h3 class="card-title">🎯 15문항 실전 모의고사 안내</h3>' +
          '<p style="margin:0;font-size:0.9rem;color:var(--text-muted);">실제 OPIc과 동일하게 Q1(자기소개) → 서베이 콤보 → 돌발 콤보 → 롤플레이(Q11~13) → 고급(Q14~15) 순으로 진행됩니다. 기본 2회 듣기 제한이 적용됩니다.</p>' +
        '</div>' +
        bpCards +
        historyHtml
      );
    }

    if (state.mockFinished) {
      var checkedCount = Object.keys(state.rubricChecks).filter(function (k) { return state.rubricChecks[k]; }).length;
      var rubricItems = [
        { key: 'tense', label: '1. 시제 정확성 (과거 경험·비교 시 과거 시제 유지)' },
        { key: 'pattern', label: '2. 만능패턴 & 스토리 연결 (자연스러운 전개)' },
        { key: 'fillers', label: '3. 필러 사용 (You know, Actually 등 침묵 방지)' },
        { key: 'volume', label: '4. 발화량 (문항당 목표 시간 이상 말하기)' }
      ];

      return (
        '<div class="card">' +
          '<div class="card-title">' +
            '<span>🏁 15문항 모의고사 완료! 자기평가 (IM2~IH 루브릭)</span>' +
            '<span class="badge badge-success">' + checkedCount + ' / 4 달성</span>' +
          '</div>' +
          '<p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-muted);">스스로 체크해 보고 기록을 저장하세요. 부족한 항목은 만능패턴 탭에서 복습할 수 있습니다.</p>' +
          '<div class="rubric-list">' +
            rubricItems.map(function (item) {
              var isChecked = state.rubricChecks[item.key] ? ' checked' : '';
              return (
                '<label class="rubric-item" style="cursor:pointer;">' +
                  '<input type="checkbox" data-action="toggle-rubric" data-key="' + item.key + '"' + isChecked + ' />' +
                  '<span>' + esc(item.label) + '</span>' +
                '</label>'
              );
            }).join('') +
          '</div>' +
          '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-success" data-action="save-mock">💾 모의고사 결과 저장</button>' +
            '<button type="button" class="btn" data-action="exit-mock">↩ 모의고사 목록으로</button>' +
          '</div>' +
        '</div>'
      );
    }

    var currentQ = qs[state.mockIdx];
    var pct = Math.round(((state.mockIdx + 1) / qs.length) * 100);

    return (
      '<div class="card" style="padding:12px 16px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
          '<strong>' + esc(mockData.blueprint ? mockData.blueprint.title : '실전 모의고사') + '</strong>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span class="badge badge-primary">Q' + (state.mockIdx + 1) + ' / ' + qs.length + '</span>' +
            '<button type="button" class="btn btn-sm" data-action="exit-mock">중단</button>' +
          '</div>' +
        '</div>' +
        '<div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:' + pct + '%;"></div></div>' +
      '</div>' +
      renderQuestionStage(currentQ, '문항 ' + (state.mockIdx + 1) + ' / ' + qs.length) +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:8px;">' +
        '<button type="button" class="btn" data-action="mock-prev"' + (state.mockIdx === 0 ? ' disabled' : '') + '>← 이전 문항</button>' +
        (state.mockIdx < qs.length - 1
          ? '<button type="button" class="btn btn-primary" data-action="mock-next">다음 문항 →</button>'
          : '<button type="button" class="btn btn-success" data-action="finish-mock">모의고사 완료 &amp; 자기평가 →</button>') +
      '</div>'
    );
  }

  function renderRoleplayMode() {
    var sets = getRoleplaySets();
    if (sets.length === 0) {
      return '<div class="card"><p>롤플레이 질문 데이터를 불러오는 중입니다.</p></div>';
    }
    var currentSet = sets[state.rpSetIdx] || sets[0];
    var currentQ = currentSet[state.rpStepIdx] || currentSet[0];

    var stepLabels = [
      'Q11: 질문 3~4개 하기',
      'Q12: 문제 발생 + 대안 2가지 제시 (핵심!)',
      'Q13: 비슷한 과거 경험 말하기'
    ];

    var setTabs = sets.map(function (s, idx) {
      var active = idx === state.rpSetIdx ? ' is-active' : '';
      var label = s[0] && s[0].topic ? s[0].topic : '롤플레이 세트 ' + (idx + 1);
      return '<button type="button" class="filter-pill' + active + '" data-action="select-rp-set" data-idx="' + idx + '">' + esc(label) + '</button>';
    }).join('');

    var stepTabs = currentSet.map(function (q, idx) {
      var active = idx === state.rpStepIdx ? ' btn-primary' : '';
      return '<button type="button" class="btn btn-sm' + active + '" data-action="select-rp-step" data-idx="' + idx + '">' + esc(stepLabels[idx] || ('Step ' + (idx + 1))) + '</button>';
    }).join('');

    return (
      '<div class="card">' +
        '<h3 class="card-title">🎭 롤플레이 11-12-13 집중 훈련 (IM3~IH 결정타!)</h3>' +
        '<p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-muted);">Q11(질문하기) → Q12(문제+대안2개) → Q13(과거경험) 3단 콤보를 세트별로 집중 연습하세요.</p>' +
        '<div class="filter-bar" style="margin-bottom:10px;">' + setTabs + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' + stepTabs + '</div>' +
      '</div>' +
      renderQuestionStage(currentQ, stepLabels[state.rpStepIdx] || '롤플레이')
    );
  }

  function renderUnexpectedMode() {
    var qs = getUnexpectedQuestions();
    if (qs.length === 0) {
      return '<div class="card"><p>돌발 질문 데이터를 불러오는 중입니다.</p></div>';
    }
    if (state.unexpIdx >= qs.length) state.unexpIdx = 0;
    var currentQ = qs[state.unexpIdx];

    return (
      '<div class="card">' +
        '<div class="card-title">' +
          '<span>⚡ 돌발 콤보 랜덤 드릴 (Top 12)</span>' +
          '<span class="badge badge-warning">' + (state.unexpIdx + 1) + ' / ' + qs.length + '</span>' +
        '</div>' +
        '<p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-muted);">예상치 못한 돌발 주제가 나왔을 때, 키워드 2~3개만 듣고 내 만능 스토리로 연결하는 훈련입니다.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-primary" data-action="random-unexp">🎲 돌발 문제 랜덤 뽑기</button>' +
          '<button type="button" class="btn" data-action="next-unexp">다음 돌발 문제 →</button>' +
        '</div>' +
      '</div>' +
      renderQuestionStage(currentQ, '돌발 훈련')
    );
  }

  function renderFlashcardMode() {
    var app = getApp();
    var qs = getFlashcardQuestions();
    var categories = [
      { id: 'all', label: '전체' },
      { id: 'recommended', label: '⭐ 추천 서베이 필수' },
      { id: 'intro', label: '자기소개' },
      { id: 'survey', label: '서베이' },
      { id: 'unexpected', label: '돌발' },
      { id: 'roleplay', label: '롤플레이' },
      { id: 'advanced', label: '고급(14-15)' }
    ];

    var filterBar = categories.map(function (c) {
      var active = state.fcFilter === c.id ? ' is-active' : '';
      return '<button type="button" class="filter-pill' + active + '" data-action="fc-filter" data-cat="' + c.id + '">' + esc(c.label) + '</button>';
    }).join('');

    if (qs.length === 0) {
      return (
        '<div class="card">' +
          '<div class="filter-bar">' + filterBar + '</div>' +
          '<p style="margin:0;">조건에 맞는 플래시카드가 없습니다. 필터를 변경해 보세요.</p>' +
          '<button type="button" class="btn btn-sm" style="margin-top:8px;" data-action="fc-toggle-unmastered">미암기만 보기 해제</button>' +
        '</div>'
      );
    }

    if (state.fcIdx >= qs.length) state.fcIdx = 0;
    var q = qs[state.fcIdx];
    var mastered = app.isMastered ? app.isMastered(q.id) : false;
    var level = state.patternLevelOverride || getDefaultPatternLevel();
    var patternObj = (q.universalPattern && (q.universalPattern[level] || q.universalPattern.im2 || q.universalPattern.im3_ih)) || null;
    var resolvedPattern = patternObj ? resolveText(patternObj.text) : '';
    var resolvedPatternHtml = patternObj ? resolveHtml(patternObj.text) : '';

    var cardBody = '';
    if (!state.fcFlipped) {
      cardBody =
        '<div class="eva-box" style="text-align:center;padding:24px 16px;">' +
          '<p style="margin:0 0 12px;font-weight:700;font-size:1rem;">🎧 질문 음성을 듣고 내 만능패턴으로 먼저 말해 보세요!</p>' +
          '<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-primary" data-action="speak-question" data-text="' + esc(q.evaQuestion) + '">🔊 질문 듣기</button>' +
            '<button type="button" class="btn btn-outline-primary" data-action="toggle-keywords">' + (state.showKeywords ? '🔑 키워드 숨기기' : '🔑 키워드 힌트') + '</button>' +
          '</div>' +
          (state.showKeywords && Array.isArray(q.listenKeywords)
            ? '<div style="margin-top:12px;display:flex;justify-content:center;gap:6px;flex-wrap:wrap;">' +
              q.listenKeywords.map(function (kw) { return '<span class="badge badge-accent">' + esc(kw) + '</span>'; }).join('') +
              '</div>'
            : '') +
          '<div style="margin-top:16px;">' +
            '<button type="button" class="btn btn-success" data-action="fc-flip">🔄 카드 뒤집기 (정답 패턴 확인)</button>' +
          '</div>' +
        '</div>';
    } else {
      cardBody =
        '<div class="eva-box">' +
          '<div class="eva-label"><span>Eva 질문</span><button type="button" class="btn btn-sm" data-action="speak-question" data-text="' + esc(q.evaQuestion) + '">🔊 다시 듣기</button></div>' +
          '<p class="eva-text">' + esc(q.evaQuestion) + '</p>' +
          '<p class="eva-ko">' + esc(q.koreanSummary) + '</p>' +
        '</div>' +
        renderPatternDetailBox(q, patternObj, level, 0) +
        '<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
          '<button type="button" class="btn" data-action="fc-flip">🔄 앞면으로</button>' +
          '<button type="button" class="btn ' + (mastered ? 'btn-success' : 'btn-outline-primary') + '" data-action="toggle-mastered" data-qid="' + esc(q.id) + '">' +
            (mastered ? '✅ 암기 완료됨' : '☆ 암기 완료 체크') +
          '</button>' +
        '</div>';
    }

    return (
      '<div class="card">' +
        '<div class="card-title">' +
          '<span>🃏 암기 플래시카드 모드</span>' +
          '<label style="font-size:0.84rem;font-weight:500;display:flex;align-items:center;gap:6px;cursor:pointer;">' +
            '<input type="checkbox" data-action="fc-toggle-unmastered"' + (state.fcOnlyUnmastered ? ' checked' : '') + ' /> 미암기 카드만 보기' +
          '</label>' +
        '</div>' +
        '<div class="filter-bar" style="margin-bottom:0;">' + filterBar + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="q-card-header">' +
          '<div class="q-meta">' +
            '<span class="badge badge-primary">' + (state.fcIdx + 1) + ' / ' + qs.length + '</span>' +
            '<span class="badge badge-neutral">' + esc(q.topic || '') + '</span>' +
            '<span class="badge badge-accent">' + esc(q.questionOrderHint || '') + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="btn btn-sm" data-action="fc-prev">← 이전</button>' +
            '<button type="button" class="btn btn-sm" data-action="fc-next">다음 →</button>' +
          '</div>' +
        '</div>' +
        cardBody +
      '</div>'
    );
  }

  function render(options) {
    var panel = doc.getElementById('panel-practice');
    if (!panel) return;

    if (options && options.mode) {
      state.mode = options.mode;
    }

    var modes = [
      { id: 'mock', label: '🎯 15문항 실전 모의고사' },
      { id: 'roleplay', label: '🎭 롤플레이 11-12-13 집중' },
      { id: 'unexpected', label: '⚡ 돌발 콤보 랜덤 드릴' },
      { id: 'flashcard', label: '🃏 암기 플래시카드' }
    ];

    var modeTabs = modes.map(function (m) {
      var active = state.mode === m.id ? ' is-active' : '';
      return '<button type="button" class="filter-pill' + active + '" data-action="switch-mode" data-mode="' + m.id + '">' + esc(m.label) + '</button>';
    }).join('');

    var bodyHtml = '';
    if (state.mode === 'mock') bodyHtml = renderMockMode();
    else if (state.mode === 'roleplay') bodyHtml = renderRoleplayMode();
    else if (state.mode === 'unexpected') bodyHtml = renderUnexpectedMode();
    else bodyHtml = renderFlashcardMode();

    panel.innerHTML =
      '<div class="section-header">' +
        '<h2>🎧 실전 듣기·말하기 시뮬레이터</h2>' +
        '<p>처음에는 텍스트 없이 귀로만 듣고, 키워드 힌트 → 만능패턴 순서로 실전 감각을 끌어올리세요.</p>' +
      '</div>' +
      '<div class="filter-bar">' + modeTabs + '</div>' +
      renderToolbar() +
      bodyHtml;
  }

  function handleAction(actionEl) {
    var action = actionEl.getAttribute('data-action');
    if (!action) return;
    var app = getApp();

    if (action === 'reveal-next') {
      state.revealLevel = Math.min(3, state.revealLevel + 1);
      state.showKeywords = state.revealLevel >= 1;
      state.showScript = state.revealLevel >= 2;
      render();
      return;
    }
    if (action === 'reveal-reset') {
      state.revealLevel = 0; state.showKeywords = false; state.showScript = false;
      render();
      return;
    }
    if (action === 'sim-rec-start') {
      var rq = findQuestionById(actionEl.getAttribute('data-qid'));
      if (rq) startSimRecording(rq);
      return;
    }
    if (action === 'sim-rec-stop') { stopSimRecording(); return; }

    if (action === 'switch-mode') {
      resetQuestionUiState();
      state.mode = actionEl.getAttribute('data-mode') || 'mock';
      render();
      return;
    }

    if (action === 'set-speed') {
      state.speed = Number(actionEl.getAttribute('data-rate')) || 1.0;
      if (getSpeech() && getSpeech().setDefaultRate) getSpeech().setDefaultRate(state.speed);
      render();
      return;
    }

    if (action === 'toggle-listen-limit') {
      state.limitTwoListens = !state.limitTwoListens;
      render();
      return;
    }

    if (action === 'stop-speech' && state.ttsWaitTimer) { global.clearTimeout(state.ttsWaitTimer); state.ttsWaitTimer = null; }
    if (action === 'stop-speech') {
      if (getSpeech() && getSpeech().stop) getSpeech().stop();
      state.isSpeaking = false;
      render();
      return;
    }

    if (action === 'speak-question') {
      speakQuestion(actionEl.getAttribute('data-text') || '');
      return;
    }

    if (action === 'speak-pattern') {
      speakPatternText(actionEl.getAttribute('data-text') || '');
      return;
    }

    if (action === 'toggle-keywords') {
      state.showKeywords = !state.showKeywords;
      render();
      return;
    }

    if (action === 'toggle-script') {
      state.showScript = !state.showScript;
      render();
      return;
    }

    if (action === 'toggle-panic') {
      state.showPanic = !state.showPanic;
      render();
      return;
    }

    if (action === 'toggle-pattern') {
      state.showPattern = !state.showPattern;
      render();
      return;
    }

    if (action === 'set-pattern-level') {
      state.patternLevelOverride = actionEl.getAttribute('data-level');
      render();
      return;
    }

    if (action === 'start-timer') {
      startTimer();
      return;
    }

    if (action === 'pause-timer') {
      pauseTimer();
      return;
    }

    if (action === 'reset-timer') {
      resetTimer();
      return;
    }

    if (action === 'toggle-mastered') {
      var qid = actionEl.getAttribute('data-qid');
      if (app.toggleMastered) app.toggleMastered(qid);
      render();
      return;
    }

    // Mock Exam actions
    if (action === 'start-mock') {
      resetQuestionUiState();
      state.mockBlueprintIdx = Number(actionEl.getAttribute('data-bp-idx')) || 0;
      state.mockStarted = true;
      state.mockFinished = false;
      state.mockIdx = 0;
      state.rubricChecks = { tense: false, pattern: false, fillers: false, volume: false };
      render();
      return;
    }

    if (action === 'mock-prev') {
      if (state.mockIdx > 0) {
        resetQuestionUiState();
        state.mockIdx -= 1;
        render();
      }
      return;
    }

    if (action === 'mock-next') {
      var mockQs = getMockQuestions().questions;
      if (state.mockIdx < mockQs.length - 1) {
        resetQuestionUiState();
        state.mockIdx += 1;
        render();
      }
      return;
    }

    if (action === 'finish-mock') {
      resetQuestionUiState();
      state.mockFinished = true;
      render();
      return;
    }

    if (action === 'toggle-rubric') {
      var rKey = actionEl.getAttribute('data-key');
      if (rKey && Object.prototype.hasOwnProperty.call(state.rubricChecks, rKey)) {
        state.rubricChecks[rKey] = !state.rubricChecks[rKey];
      }
      render();
      return;
    }

    if (action === 'save-mock') {
      var mockData = getMockQuestions();
      var score = Object.keys(state.rubricChecks).filter(function (k) { return state.rubricChecks[k]; }).length;
      if (app.saveMockResult) {
        app.saveMockResult({
          title: mockData.blueprint ? mockData.blueprint.title : '실전 15문항 모의고사',
          score: score,
          checks: Object.assign({}, state.rubricChecks)
        });
      }
      if (app.toast) app.toast('모의고사 결과가 저장되었습니다!');
      state.mockStarted = false;
      state.mockFinished = false;
      render();
      return;
    }

    if (action === 'exit-mock') {
      resetQuestionUiState();
      state.mockStarted = false;
      state.mockFinished = false;
      render();
      return;
    }

    // Roleplay actions
    if (action === 'select-rp-set') {
      resetQuestionUiState();
      state.rpSetIdx = Number(actionEl.getAttribute('data-idx')) || 0;
      state.rpStepIdx = 0;
      render();
      return;
    }

    if (action === 'select-rp-step') {
      resetQuestionUiState();
      state.rpStepIdx = Number(actionEl.getAttribute('data-idx')) || 0;
      render();
      return;
    }

    // Unexpected actions
    if (action === 'random-unexp') {
      var uqs = getUnexpectedQuestions();
      if (uqs.length > 1) {
        var nextIdx = state.unexpIdx;
        while (nextIdx === state.unexpIdx) {
          nextIdx = Math.floor(Math.random() * uqs.length);
        }
        resetQuestionUiState();
        state.unexpIdx = nextIdx;
        render();
      }
      return;
    }

    if (action === 'next-unexp') {
      var uList = getUnexpectedQuestions();
      if (uList.length > 0) {
        resetQuestionUiState();
        state.unexpIdx = (state.unexpIdx + 1) % uList.length;
        render();
      }
      return;
    }

    // Flashcard actions
    if (action === 'fc-filter') {
      resetQuestionUiState();
      state.fcFilter = actionEl.getAttribute('data-cat') || 'all';
      state.fcIdx = 0;
      render();
      return;
    }

    if (action === 'fc-toggle-unmastered') {
      resetQuestionUiState();
      state.fcOnlyUnmastered = !state.fcOnlyUnmastered;
      state.fcIdx = 0;
      render();
      return;
    }

    if (action === 'fc-flip') {
      state.fcFlipped = !state.fcFlipped;
      render();
      return;
    }

    if (action === 'fc-prev') {
      var fcPrevList = getFlashcardQuestions();
      if (fcPrevList.length > 0) {
        resetQuestionUiState();
        state.fcIdx = (state.fcIdx - 1 + fcPrevList.length) % fcPrevList.length;
        render();
      }
      return;
    }

    if (action === 'fc-next') {
      var fcNextList = getFlashcardQuestions();
      if (fcNextList.length > 0) {
        resetQuestionUiState();
        state.fcIdx = (state.fcIdx + 1) % fcNextList.length;
        render();
      }
    }
  }

  function bindPanelEvents() {
    var panel = doc.getElementById('panel-practice');
    if (!panel || panel.getAttribute('data-bound') === '1') return;
    panel.setAttribute('data-bound', '1');

    panel.addEventListener('click', function (e) {
      var target = e.target.closest ? e.target.closest('[data-action]') : null;
      if (!target) return;
      if (target.tagName === 'INPUT' && target.type === 'checkbox') return;
      handleAction(target);
    });

    panel.addEventListener('change', function (e) {
      var target = e.target;
      if (!target) return;
      if (target.getAttribute('data-action')) {
        handleAction(target);
      }
    });
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', bindPanelEvents);
  } else {
    bindPanelEvents();
  }

  global.OPIC_VIEWS_PRACTICE = {
    onLeave: function () { if (state.rec) { cancelSimRecording(); state.timerSeconds = 0; } },
    render: render
  };
})(window, document);
