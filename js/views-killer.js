/**
 * js/views-killer.js
 * 신규 3개 탭:
 *  1) 🏠 오늘의 학습 (panel-home): 실력 진단 → 맞춤 합격 전략 추천, D-day, 오늘 할 일, 우선 암기 Top, 시험 당일 체크리스트
 *  2) 🔥 만능 문법·문장 (panel-killer): 만능 문법 12 + 퀴즈, 만능 문장(한글 발음), 질문 유형 판별 듣기 훈련, 기출 유형 질문 모음
 *  3) 🎙️ 말하기 트레이닝 (panel-speak): 문장별 쉐도잉, 녹음 & 발화량 측정(음성 인식), 빈칸 암기 테스트
 */
(function (global, doc) {
  'use strict';

  var STORE_KEY = 'opic_killer_v1';
  var DAY_MS = 24 * 60 * 60 * 1000;

  // ------------------------------------------------------------------ storage
  function loadStore() {
    var base = {
      diag: null, // { level: '0'|'1'|'2', goal: 'IL'|'IM2'|'IM3', examDate: 'YYYY-MM-DD' }
      grammarDone: {}, // grammarId -> true
      quizStats: { correct: 0, total: 0 },
      typeStats: { correct: 0, total: 0 },
      cloze: {}, // qid -> best percent
      records: [], // { date, qid, seconds, words }
      steps: {}, // qid -> { passed: {1:true..}, unit: {stage: doneCount}, lastFull: 'YYYY-MM-DD' }
      recOpts: { sr: true, audio: true },
      studyDays: [], // 'YYYY-MM-DD'
      examChecks: {},
      sleep: null // { date: 'YYYY-MM-DD', qids: [...] } 어젯밤 잠자리 복습 기록
    };
    try {
      var raw = global.localStorage && global.localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        Object.keys(base).forEach(function (k) {
          if (parsed[k] !== undefined && parsed[k] !== null) base[k] = parsed[k];
        });
        if (typeof base.recOpts !== 'object') base.recOpts = { sr: true, audio: true };
      }
    } catch (e) { /* ignore */ }
    // v2: 휴대폰은 마이크를 음성 인식 하나만 쓰도록 '내 목소리 녹음'을 기본으로 끈다
    //     (녹음+인식이 동시에 마이크를 쓰면 권한 창이 두 번 뜨고, 안드로이드에서는 인식이 멈춤)
    if (!base.recOpts.v2) {
      var uaM = (global.navigator && global.navigator.userAgent) || '';
      if (/Android|iPhone|iPad|iPod|Mobile/i.test(uaM)) base.recOpts.audio = false;
      base.recOpts.v2 = true;
    }
    return base;
  }
  var store = loadStore();
  function save() {
    try { global.localStorage && global.localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
    if (typeof refreshHeader === 'function') refreshHeader();
  }

  function todayStr(d) {
    var x = d || new Date();
    var m = String(x.getMonth() + 1).padStart(2, '0');
    var day = String(x.getDate()).padStart(2, '0');
    return x.getFullYear() + '-' + m + '-' + day;
  }
  function markStudied() {
    var t = todayStr();
    if (store.studyDays.indexOf(t) === -1) {
      store.studyDays.push(t);
      if (store.studyDays.length > 120) store.studyDays = store.studyDays.slice(-120);
      save();
      updateHeaderDday();
    }
  }
  function getStreak() {
    var set = {};
    store.studyDays.forEach(function (d) { set[d] = true; });
    var streak = 0;
    var cur = new Date();
    if (!set[todayStr(cur)]) cur = new Date(cur.getTime() - DAY_MS); // 오늘 아직 안 했으면 어제부터 계산
    while (set[todayStr(cur)]) {
      streak += 1;
      cur = new Date(cur.getTime() - DAY_MS);
    }
    return streak;
  }
  function getDaysLeft() {
    if (!store.diag || !store.diag.examDate) return null;
    var parts = store.diag.examDate.split('-');
    if (parts.length !== 3) return null;
    var exam = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((exam - today) / DAY_MS);
  }

  // ------------------------------------------------------------------ helpers
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function app() { return global.OPIC_APP; }
  function data() { return global.OPIC_DATA || {}; }
  function K() { return global.OPIC_KILLER || {}; }
  function speech() { return global.OPIC_SPEECH; }
  function toast(msg) { if (app()) app().toast(msg); }
  function resolve(t) { return app() ? app().resolvePattern(t) : String(t || ''); }
  function resolveHtml(t) { return app() ? app().resolvePatternHtml(t) : esc(t); }
  function findQ(id) {
    var qs = data().questions || [];
    for (var i = 0; i < qs.length; i++) if (qs[i].id === id) return qs[i];
    return null;
  }
  function profileLevel() {
    var p = app() ? app().getProfile() : { target: 'IM3' };
    return p.target === 'IM2' ? 'im2' : 'im3_ih';
  }
  function isMastered(id) { return app() ? app().isMastered(id) : false; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---- 재생(TTS) ↔ 녹음 상호 배제
  var ttsBusy = false;
  var ttsEndedAt = 0;
  function setTtsBusy(busy) {
    ttsBusy = busy;
    if (!busy) ttsEndedAt = Date.now();
    var recBtns = doc.querySelectorAll('#panel-speak [data-kx="step-rec"], #panel-speak [data-kx="rec-start"]');
    for (var i = 0; i < recBtns.length; i++) {
      recBtns[i].disabled = busy;
      recBtns[i].classList.toggle('is-waiting', busy);
    }
    var st = doc.getElementById('kx-tts-status');
    if (st) st.innerHTML = busy ? '🔊 원어민 발음 재생 중… <button type="button" class="btn btn-sm" data-kx="tts-stop">■ 멈춤</button>' : '';
  }
  function isRecordingNow() { return !!speakState.recorder; }

  function say(text, opts) {
    var sp = speech();
    if (!sp) return false;
    if (isRecordingNow()) {
      toast('녹음 중에는 재생할 수 없어요. 먼저 ■ 다 말했어요를 눌러주세요.');
      return false;
    }
    var o = opts || {};
    markStudied();
    setTtsBusy(true);
    sp.speak(text, {
      rate: o.rate || sp.getDefaultRate(),
      onStart: o.onStart,
      onEnd: function () { setTtsBusy(false); if (o.onEnd) o.onEnd(); },
      onError: function (_, msg) { setTtsBusy(false); if (msg) toast(msg); if (o.onEnd) o.onEnd(); }
    });
    return true;
  }
  function stopAll() {
    runToken += 1;
    if (speech()) speech().stop();
    if (ttsBusy) setTtsBusy(false);
  }

  function goBank(qid) { if (app()) app().switchTab('bank', { questionId: qid }); }
  function goSpeak(qid, mode) {
    if (qid && qid !== speakState.qid) { speakState.stepStage = null; speakState.stepResult = null; speakState.viewIdx = null; }
    if (qid) speakState.qid = qid;
    if (mode) speakState.mode = mode;
    if (app()) app().switchTab('speak');
  }

  // ================================================================== 진도율
  // 진도율 = 우선 암기 문항 × 5단계 중 통과한 단계 수 (단계별 마스터 기준)
  function progressInfo() {
    var ids = [];
    if (store.diag) {
      recommendStrategy(store.diag).tiers.forEach(function (t) { ids = ids.concat(t.ids); });
    } else {
      ((K().priorityTiers || [])[0] || { ids: [] }).ids.forEach(function (id) { ids.push(id); });
    }
    ids = ids.filter(function (id) { return !!findQ(id); });
    var passed = 0;
    ids.forEach(function (id) { passed += stagesPassed(id); });
    var total = ids.length * 5;
    var mastered = ids.filter(function (id) { return isMastered(id); }).length;
    return {
      pct: total ? Math.round(passed / total * 100) : 0,
      passed: passed, total: total, qCount: ids.length, mastered: mastered,
      text: '진도율 = 우선 암기 ' + ids.length + '문항 × 5단계 중 ' + passed + '단계 통과 (' + (total ? Math.round(passed / total * 100) : 0) + '%) · 그중 암기 완료 ' + mastered + '문항'
    };
  }
  function refreshHeader() { if (app() && app().updateHeaderStats) app().updateHeaderStats(); }

  // 약점 맞춤 로드맵 안내 (2주 로드맵 탭 맨 위)
  function roadmapBanner() {
    if (!store.diag) return '';
    var rec = recommendStrategy(store.diag);
    if (!rec.weakInfo.daily.length) return '';
    return '<div class="card kx-roadmap-weak"><div class="card-title"><span>' + esc(rec.weakInfo.title) + ' — 매일 로드맵에 더하세요</span></div>' +
      '<ul>' + rec.weakInfo.daily.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
      '<p class="kx-small kx-muted">' + esc(rec.weakInfo.why) + '</p></div>';
  }

  // ================================================================== 기록 백업 (내보내기·가져오기)
  var BACKUP_KEYS = ['opic_self_study_v1', 'opic_killer_v1'];
  function exportBackup() {
    var dataOut = {};
    BACKUP_KEYS.forEach(function (k) { try { var v = global.localStorage.getItem(k); if (v) dataOut[k] = JSON.parse(v); } catch (e) { /* ignore */ } });
    var payload = JSON.stringify({ app: 'opic-self-study', version: 1, exportedAt: new Date().toISOString(), data: dataOut }, null, 1);
    var blob = new Blob([payload], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = doc.createElement('a');
    a.href = url;
    a.download = 'opic-backup-' + todayStr() + '.json';
    doc.body.appendChild(a);
    a.click();
    global.setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 1000);
    toast('💾 백업 파일을 저장했어요. 다른 기기에서 \'가져오기\'로 불러오세요.');
  }
  function importBackup(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var obj;
      try { obj = JSON.parse(String(reader.result)); } catch (e) { toast('⚠️ 백업 파일을 읽을 수 없어요. 이 앱에서 내보낸 .json 파일인지 확인하세요.'); return; }
      if (!applyBackupObject(obj, false)) return;
      toast('✅ 학습 기록을 불러왔어요. 화면을 새로 고칩니다.');
      global.setTimeout(function () { global.location.reload(); }, 800);
    };
    reader.readAsText(file);
  }
  // ===== 링크로 기록 옮기기 (계정·서버 없이) =====
  // 기록을 압축해서 링크 뒤(#sync=…)에 담는다. '#' 뒤 내용은 인터넷으로 전송되지 않고 받은 기기에서만 읽힌다.
  function collectBackup() {
    var dataOut = {};
    BACKUP_KEYS.forEach(function (k) { try { var v = global.localStorage.getItem(k); if (v) dataOut[k] = JSON.parse(v); } catch (e) { /* ignore */ } });
    return { app: 'opic-self-study', version: 1, exportedAt: new Date().toISOString(), data: dataOut };
  }
  function b64urlFromBytes(bytes) {
    var bin = '';
    for (var i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function bytesFromB64url(str) {
    var b = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    var bin = atob(b);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function streamBytes(bytes, stream) {
    return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function (ab) { return new Uint8Array(ab); });
  }
  function encodeSync(obj) {
    var raw = new TextEncoder().encode(JSON.stringify(obj));
    if (global.CompressionStream) {
      return streamBytes(raw, new global.CompressionStream('deflate-raw')).then(function (z) { return 'z' + b64urlFromBytes(z); });
    }
    return Promise.resolve('j' + b64urlFromBytes(raw));
  }
  function decodeSync(code) {
    var kind = code.charAt(0);
    var bytes = bytesFromB64url(code.slice(1));
    var p = kind === 'z'
      ? (global.DecompressionStream ? streamBytes(bytes, new global.DecompressionStream('deflate-raw')) : Promise.reject(new Error('이 브라우저는 압축 링크를 풀 수 없어요')))
      : Promise.resolve(bytes);
    return p.then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
  }
  function syncUrl(code) {
    return global.location.origin + global.location.pathname + '#sync=' + code;
  }
  function shareSyncLink() {
    encodeSync(collectBackup()).then(function (code) {
      var url = syncUrl(code);
      speakState.syncLink = url;
      var openedShare = false;
      if (global.navigator.share && /^https?:/.test(global.location.protocol)) {
        openedShare = true;
        global.navigator.share({ title: 'OPIc 학습 기록', text: '이 링크를 다른 기기에서 열면 OPIc 학습 기록이 옮겨져요.', url: url }).catch(function () { /* 취소 */ });
      }
      if (global.navigator.clipboard && global.navigator.clipboard.writeText) {
        global.navigator.clipboard.writeText(url).then(function () { if (!openedShare) toast('🔗 링크를 복사했어요. 카카오톡 \'나에게 보내기\'에 붙여넣고, 다른 기기에서 그 링크를 여세요.'); }).catch(function () { /* ignore */ });
      }
      renderHome();
      var box = doc.getElementById('kx-sync-link');
      if (box && box.scrollIntoView) box.scrollIntoView({ block: 'center' });
    }).catch(function () { toast('⚠️ 링크를 만들지 못했어요. 아래 파일 내보내기를 사용해 주세요.'); });
  }
  function applyBackupObject(obj, fromLink) {
    if (!obj || obj.app !== 'opic-self-study' || !obj.data) { toast('⚠️ 이 앱의 학습 기록이 아니에요.'); return false; }
    var k = obj.data.opic_killer_v1 || {};
    var a = obj.data.opic_self_study_v1 || {};
    var mastered = a.progress && a.progress.masteredQuestionIds ? a.progress.masteredQuestionIds.length : 0;
    var msg = (fromLink ? '링크로 받은 ' : '') + '학습 기록(' + String(obj.exportedAt || '').slice(0, 10) + ' 저장 · 암기 완료 ' + mastered + '문항 · 학습 ' + ((k.studyDays || []).length) + '일)을 불러올까요?\n지금 이 기기의 기록은 이 내용으로 바뀝니다.';
    if (!global.confirm(msg)) return false;
    BACKUP_KEYS.forEach(function (key) { if (obj.data[key]) global.localStorage.setItem(key, JSON.stringify(obj.data[key])); });
    return true;
  }
  function importSyncCode(text) {
    var m = String(text || '').match(/#?sync=([A-Za-z0-9_-]+)/);
    if (!m) { toast('⚠️ 링크를 찾지 못했어요. 받은 링크 전체를 붙여넣어 주세요.'); return; }
    decodeSync(m[1]).then(function (obj) {
      if (applyBackupObject(obj, true)) { toast('✅ 학습 기록을 불러왔어요. 화면을 새로 고칩니다.'); global.setTimeout(function () { global.location.reload(); }, 700); }
    }).catch(function () { toast('⚠️ 링크가 잘렸거나 손상됐어요. 다시 보내 주세요.'); });
  }
  // 앱을 #sync= 링크로 열었으면 불러오기
  function checkSyncHash() {
    var h = global.location.hash || '';
    if (h.indexOf('#sync=') !== 0) return;
    var code = h.slice(6);
    try { global.history.replaceState(null, '', global.location.pathname + global.location.search); } catch (e) { /* ignore */ }
    global.setTimeout(function () { importSyncCode('sync=' + code); }, 300);
  }

  function renderBackup() {
    if (isArtifact()) {
      var c = global.OPIC_CLOUD;
      var offline = c && c.state === 'offline';
      return '<div class="card kx-backup"><div class="card-title"><span>☁️ 학습 기록 자동 저장</span><span class="badge badge-neutral" id="kx-cloud-status">' + esc(c ? c.label() : '') + '</span></div>' +
        (offline
          ? '<p class="kx-muted">Claude 저장 공간에 연결하지 못해 지금은 이 브라우저에만 저장돼요. claude.ai에 로그인한 상태에서 이 페이지를 다시 열어 주세요.</p>'
          : '<p class="kx-muted">학습 기록이 내 Claude 계정에 자동으로 저장돼요. 휴대폰·PC 어디서든 같은 계정으로 이 페이지를 열면 이어서 공부할 수 있어요. 내 기록은 나만 볼 수 있어요.</p>') +
        '</div>';
    }
    var link = speakState.syncLink;
    return '<div class="card kx-backup"><div class="card-title"><span>🔗 다른 기기로 학습 기록 옮기기</span></div>' +
      '<p class="kx-muted">기록은 이 기기에만 저장돼요. 휴대폰 ↔ PC로 옮길 때 아래 버튼 하나만 누르면 돼요. 가입이나 로그인은 필요 없어요.</p>' +
      '<ol class="kx-sync-steps"><li><b>🔗 링크로 보내기</b>를 누르고 카카오톡 \'나에게 보내기\'를 고르세요.</li><li>다른 기기에서 카카오톡의 그 링크를 누르면 끝! 기록이 자동으로 들어가요.</li></ol>' +
      '<div class="kx-shadow-controls"><button type="button" class="btn btn-primary" data-kx="sync-share">🔗 링크로 보내기</button></div>' +
      (link ? '<div class="kx-sync-link" id="kx-sync-link"><div class="kx-small">아래 링크가 복사됐어요. 공유 창이 안 떴다면 카카오톡에 직접 붙여넣으세요.</div><textarea readonly rows="3" data-kx="sync-linkbox">' + esc(link) + '</textarea>' +
        '<button type="button" class="btn btn-sm" data-kx="sync-copy">📋 다시 복사</button></div>' : '') +
      '<details class="kx-sync-more"><summary>홈 화면 앱(아이폰)이라 링크가 Safari로 열리나요?</summary>' +
        '<p class="kx-small">홈 화면에 추가한 앱은 Safari와 저장 공간이 따로예요. 받은 링크를 <b>길게 눌러 복사</b>한 뒤, 홈 화면 앱의 이 칸에 붙여넣으세요.</p>' +
        '<div class="kx-sync-paste"><input type="text" placeholder="받은 링크 붙여넣기" data-kx="sync-paste" /><button type="button" class="btn btn-sm btn-primary" data-kx="sync-paste-go">불러오기</button></div>' +
      '</details>' +
      '<details class="kx-sync-more"><summary>💾 파일로 백업하기 (보관용)</summary>' +
        '<div class="kx-shadow-controls"><button type="button" class="btn" data-kx="backup-export">⬇️ 내보내기 (파일 저장)</button>' +
        '<label class="btn kx-file-btn">⬆️ 가져오기<input type="file" accept=".json,application/json" data-kx="backup-import" hidden /></label></div>' +
      '</details>' +
      '<p class="kx-small kx-muted">🔒 링크 안의 기록은 인터넷 서버로 전송되지 않고, 링크를 연 기기에서만 읽혀요. 링크를 받은 사람은 기록을 볼 수 있으니 나에게만 보내세요.</p></div>';
  }

  // ================================================================== HOME
  var homeState = { editingDiag: false };

  // 약점별 맞춤: 오늘 할 일·플랜·로드맵에 비중을 더한다
  var WEAK_PLANS = {
    listening: {
      title: '👂 듣기 약점 맞춤',
      value: '유형 판별 + 듣기 시뮬레이터',
      why: '질문을 다 알아들을 필요는 없어요. 주제 단어와 시제 단서만 잡아 "무슨 유형인지"만 맞히면 외운 답으로 연결됩니다. 매일 유형 판별 20문제와 텍스트 없는 듣기 3문항을 추가했어요.',
      daily: ['🎯 유형 판별 20문제 (텍스트 숨김)', '🎧 시뮬레이터 돌발 드릴 3문항 — 키워드 힌트 전에 2번만 듣기', '🐢 0.75x로 들은 뒤 1.0x로 다시 듣기']
    },
    speaking: {
      title: '🗣️ 말하기 약점 맞춤',
      value: '단계별 마스터 + 녹음',
      why: '눈으로 읽는 것과 입으로 말하는 것은 완전히 달라요. 한 문장씩 소리 내어 따라 하고, 녹음해서 발화 시간을 늘려 가세요.',
      daily: ['🪜 단계별 마스터 2문항 (1→3단계)', '🎙️ 녹음 & 발화량 측정 1회 (목표 시간 채우기)']
    },
    memory: {
      title: '🧠 암기 약점 맞춤',
      value: '빈칸 테스트 + 잠자리 복습',
      why: '읽기만 하면 금방 잊혀요. 꺼내 보는 연습(빈칸·5단계)을 하루 간격으로 반복하고, 자기 전 10분 복습을 더했어요.',
      daily: ['✍️ 어제 외운 문항 빈칸 테스트', '🌙 자기 전 잠자리 복습 (꺼내 말하기 10분)']
    },
    none: { title: '', value: '', why: '', daily: [] }
  };

  function recommendStrategy(diag) {
    var level = Number(diag.level);
    var goal = diag.goal;
    var r = {};
    if (goal === 'IM3') {
      r.difficulty = level === 0 ? '4-4 (또는 3-4)' : '5-5';
      r.diffWhy = level === 0
        ? '왕초보가 5-5를 고르면 Q14~15 고난도 문항에서 무너질 수 있어요. 4단계로 시작해 롤플레이·과거경험 완성도로 승부하세요.'
        : 'IM3 이상은 고난도 비교·이슈 문항까지 소화해야 유리합니다. 1차·2차 모두 5단계(2차는 \'비슷한 난이도\')를 고르세요.';
      r.pattern = level === 0 ? 'IM2' : 'IM3';
      r.patternWhy = level === 0
        ? '먼저 짧은 IM2 패턴을 완벽히 외운 뒤, 시간이 남으면 IM3/IH 패턴으로 올리세요.'
        : 'IM3/IH 패턴(연결어·관용 표현이 들어간 긴 답변)을 기본으로 외우세요.';
    } else {
      r.difficulty = '3-3';
      r.diffWhy = '질문이 짧고 쉬워 알아듣기 편하고, 롤플레이도 단순하게 나옵니다. ' + (goal === 'IL' ? 'IL~IM1은 3-3으로 충분합니다.' : '커뮤니티 합격 후기에서 IM1~IM2 목표로 가장 많이 권하는 조합입니다.') + ' (2차 재조정은 \'비슷한 난이도\')';
      r.pattern = 'IM2';
      r.patternWhy = '짧고 확실한 IM2 패턴만 외우세요. 길게 외우다 막히는 것보다 짧게 끝까지 말하는 게 훨씬 유리합니다.';
    }
    var daysLeft = getDaysLeft();
    r.daysLeft = daysLeft;
    var tiers = K().priorityTiers || [];
    if (daysLeft !== null && daysLeft <= 3) {
      r.planName = '⚡ 벼락치기 플랜 (D-' + Math.max(daysLeft, 0) + ')';
      r.tierCount = 1;
      r.dailyMinutes = '하루 2~3시간';
    } else if (daysLeft !== null && daysLeft <= 7) {
      r.planName = '🔥 1주 압축 플랜';
      r.tierCount = goal === 'IM3' ? 3 : 2;
      r.dailyMinutes = '하루 1~2시간';
    } else {
      r.planName = '📅 2주 정석 플랜 (2주 로드맵 탭 연동)';
      r.tierCount = goal === 'IL' ? 2 : 3;
      r.dailyMinutes = '하루 40분~1시간';
    }
    if (goal === 'IL') r.tierCount = Math.min(r.tierCount, 2);
    r.weak = diag.weak || 'none';
    r.weakInfo = WEAK_PLANS[r.weak] || WEAK_PLANS.none;
    r.tiers = tiers.slice(0, r.tierCount);
    r.plan = buildPlan(daysLeft, goal);
    if (r.weakInfo.daily.length) r.plan.unshift({ title: r.weakInfo.title + ' (매일 추가)', items: r.weakInfo.daily });
    return r;
  }

  function buildPlan(daysLeft, goal) {
    if (daysLeft !== null && daysLeft <= 3) {
      return [
        { title: '1단계 (첫날 오전)', items: ['🏠 자기소개(Q1) 외우기', '💬 만능 문장: 시작·필러·마무리 각 2개씩 외우기', '🧠 만능 문법 ①현재 ②과거 (과거동사 TOP 20)'] },
        { title: '2단계 (첫날 오후~둘째 날)', items: ['⭐ 1순위 생존 세트 8문항: 🪜 단계별 마스터 1→5단계', '🧠 만능 문법 ⑩질문 만들기 ⑪대안 제시 (롤플레이)', '✍️ 빈칸 테스트로 생존 세트 암기 확인'] },
        { title: '3단계 (시험 전날)', items: ['🎯 질문 유형 판별 훈련 20문제 (텍스트 없이 듣기)', '🎧 15문항 모의고사 1회 (2회 듣기 제한 ON)', '📋 시험 당일 체크리스트 확인 후 일찍 자기'] }
      ];
    }
    if (daysLeft !== null && daysLeft <= 7) {
      var p = [
        { title: 'Day 1', items: ['10분 출제유형 마스터 탭 정독 + 서베이/난이도 확정', '자기소개 + 만능 문장(시작·필러·마무리)'] },
        { title: 'Day 2', items: ['만능 문법 ①~⑥ + 퀴즈', '1순위 생존 세트 4문항 단계별 마스터 (1~3단계)'] },
        { title: 'Day 3', items: ['1순위 나머지 4문항 단계별 마스터 + 어제 문항 4~5단계', '만능 문법 ⑦~⑪ + 퀴즈'] },
        { title: 'Day 4', items: ['2순위 서베이 콤보 단계별 마스터', '롤플레이 11-12-13 집중 드릴'] },
        { title: 'Day 5', items: ['질문 유형 판별 훈련 30문제', '빈칸 테스트로 1·2순위 암기 점검'] },
        { title: 'Day 6', items: [goal === 'IM3' ? '3순위 돌발·고급 문항 + 만능 문법 ⑫' : '돌발 콤보 랜덤 드릴 (모르는 주제 → 만능 스토리 피벗 연습)', '15문항 모의고사 1회'] },
        { title: 'Day 7 (시험 전날)', items: ['녹음 후 다시 듣기로 약한 문항 보완', '시험 당일 체크리스트 확인'] }
      ];
      return p;
    }
    return [
      { title: '1주차', items: ['📅 2주 로드맵 탭 Day 1~7 순서대로', '매일: 만능 문법 1~2개 + 퀴즈', '매일: 질문 유형 판별 훈련 10문제'] },
      { title: '2주차', items: ['📅 2주 로드맵 탭 Day 8~14 순서대로', '매일: 우선 암기 문항 단계별 마스터 + 통과 문항 5단계 복습', '주 2회 15문항 모의고사'] }
    ];
  }

  function buildTodayTasks(rec) {
    var tasks = [];
    var tierIds = [];
    rec.tiers.forEach(function (t) { tierIds = tierIds.concat(t.ids); });
    var unmastered = tierIds.filter(function (id) { return !isMastered(id) && findQ(id); });
    var nextQs = unmastered.slice(0, rec.daysLeft !== null && rec.daysLeft <= 3 ? 4 : 3);
    // 복습: 예전에 5단계를 통과했는데 오늘은 아직 안 한 문항 (최대 2개)
    var today = todayStr();
    tierIds.filter(function (id) {
      var sp = store.steps[id];
      return sp && sp.lastFull && sp.lastFull !== today;
    }).sort(function (a, b) { return store.steps[a].lastFull < store.steps[b].lastFull ? -1 : 1; }).slice(0, 2).forEach(function (id) {
      var q = findQ(id);
      tasks.push({ icon: '🔁', text: '복습 (실전 5단계): ' + q.topic + ' · ' + q.questionTypeLabel, action: 'review', qid: id });
    });
    nextQs.forEach(function (id) {
      var q = findQ(id);
      var st = firstOpenStage(id);
      tasks.push({ icon: '🪜', text: '단계별 마스터 ' + st + '단계 [' + STAGES[st - 1].title + ']: ' + q.topic + ' · ' + q.questionTypeLabel, action: 'steps', qid: id });
    });
    var sl = store.sleep;
    if (sl && sl.date !== today && (Date.now() - new Date(sl.date + 'T00:00:00').getTime()) < 3 * DAY_MS) {
      var sq = (sl.qids || []).filter(function (id) { return findQ(id); })[0];
      if (sq) tasks.unshift({ icon: '🌅', text: '아침 확인: 어젯밤 들은 ' + sl.qids.length + '문항 빈칸 테스트 (' + findQ(sq).topic + ' 부터)', action: 'sleepcheck', qid: sq });
    }
    tasks.push({ icon: '🌙', text: (weak === 'memory' ? '[암기 약점] ' : '') + '자기 전: 잠자리 복습 (꺼내 말하기 10분 → 들으며 잠들기)', action: 'sleep' });
    var grammar = (K().grammar || []).filter(function (g) { return !store.grammarDone[g.id]; })[0];
    if (grammar) tasks.push({ icon: '🧠', text: '만능 문법 #' + grammar.rank + ' ' + grammar.title + ' (퀴즈 통과하기)', action: 'grammar', gid: grammar.id });
    var weak = rec.weak || 'none';
    if (weak === 'listening') {
      tasks.unshift({ icon: '🎯', text: '[듣기 약점] 질문 유형 판별 20문제 — 텍스트 없이 듣고 유형 맞히기', action: 'typedrill' });
      tasks.splice(1, 0, { icon: '🎧', text: '[듣기 약점] 시뮬레이터 돌발 드릴 3문항 — 힌트 없이 2번만 듣고 답하기', action: 'sim-unexp' });
    } else {
      tasks.push({ icon: '🎯', text: '질문 유형 판별 훈련 10문제 (텍스트 없이 듣고 유형 맞히기)', action: 'typedrill' });
    }
    if (weak === 'speaking' && nextQs[0]) tasks.splice(1, 0, { icon: '🎙️', text: '[말하기 약점] 녹음 & 발화량 측정: ' + findQ(nextQs[0]).topic + ' (목표 시간 채우기)', action: 'record', qid: nextQs[0] });
    if (unmastered.length === 0 && tierIds.length) {
      tasks.push({ icon: '🎧', text: '우선 암기 문항 모두 완료! 15문항 모의고사로 실전 점검', action: 'mock' });
    } else if (nextQs[0]) {
      tasks.push({ icon: '✍️', text: '빈칸 암기 테스트: ' + findQ(nextQs[0]).topic, action: 'cloze', qid: nextQs[0] });
    }
    return tasks;
  }

  function renderDiagForm() {
    var dg = K().diagnostic || { levels: [], goals: [] };
    var cur = store.diag || {};
    var defaultDate = cur.examDate || todayStr(new Date(Date.now() + 14 * DAY_MS));
    function opts(list, name, sel) {
      return list.map(function (o) {
        var checked = sel === o.id ? ' checked' : '';
        return '<label class="kx-option"><input type="radio" name="' + name + '" value="' + esc(o.id) + '"' + checked + ' />' +
          '<span><strong>' + esc(o.label) + '</strong><small>' + esc(o.desc) + '</small></span></label>';
      }).join('');
    }
    return '' +
      '<div class="card kx-diag">' +
        '<div class="card-title"><span>🩺 30초 실력 진단 → 나만의 합격 전략 추천</span></div>' +
        '<p class="kx-muted">4가지만 고르면 시험장 난이도 선택, 외울 답변 길이, 우선 암기할 문항, 남은 기간에 맞는 플랜을 바로 추천해 드립니다.</p>' +
        '<form id="kx-diag-form">' +
          '<div class="kx-q">① 지금 내 영어 실력은?</div><div class="kx-options">' + opts(dg.levels, 'level', cur.level || '0') + '</div>' +
          '<div class="kx-q">② 필요한 등급은?</div><div class="kx-options">' + opts(dg.goals, 'goal', cur.goal || 'IM2') + '</div>' +
          '<div class="kx-q">③ 시험 날짜는?</div>' +
          '<input type="date" name="examDate" class="kx-date" value="' + esc(defaultDate) + '" required />' +
          '<div class="kx-q">④ 가장 약한 부분은?</div><div class="kx-options">' + opts(dg.weaks || [], 'weak', cur.weak || 'none') + '</div>' +
          '<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="submit" class="btn btn-primary">✨ 내 합격 전략 받기</button>' +
            (store.diag ? '<button type="button" class="btn" data-kx="cancel-diag">취소</button>' : '') +
          '</div>' +
        '</form>' +
      '</div>';
  }

  function renderHome() {
    var panel = doc.getElementById('panel-home');
    if (!panel) return;
    updateHeaderDday();

    var head = '<div class="section-header"><h2>🏠 오늘의 학습</h2>' +
      '<p>영어를 거의 못 해도 괜찮습니다. <strong>시험 구조 + 만능 문법·문장 + 외운 답변 재활용</strong>이 OPIc 최단 합격 공식입니다. 아래 추천 순서대로만 따라오세요.</p></div>';

    if (!store.diag || homeState.editingDiag) {
      panel.innerHTML = head + renderDiagForm() + renderHowItWorks() + renderMobileTips() + renderExamDay() + renderBackup();
      return;
    }

    var rec = recommendStrategy(store.diag);
    var daysLeft = rec.daysLeft;
    var ddayText = daysLeft === null ? '-' : daysLeft > 0 ? 'D-' + daysLeft : daysLeft === 0 ? 'D-DAY' : '시험 종료';
    var progress = app() ? app().getProgress() : { masteredQuestionIds: [] };
    var grammarTotal = (K().grammar || []).length;
    var grammarDone = Object.keys(store.grammarDone).length;
    var typeAcc = store.typeStats.total ? Math.round(store.typeStats.correct / store.typeStats.total * 100) + '%' : '-';

    var stats = '' +
      '<div class="kx-stats">' +
        '<div class="kx-stat kx-stat-main"><span>시험까지</span><strong>' + esc(ddayText) + '</strong><small>' + esc(store.diag.examDate || '') + '</small></div>' +
        '<div class="kx-stat kx-stat-prog" title="' + esc(progressInfo().text) + '"><span>📈 진도율</span><strong>' + progressInfo().pct + '%</strong><small>' + progressInfo().passed + '/' + progressInfo().total + '단계</small></div>' +
        '<div class="kx-stat"><span>🔥 연속 학습</span><strong>' + getStreak() + '일</strong></div>' +
        '<div class="kx-stat"><span>🧩 암기 완료</span><strong>' + progress.masteredQuestionIds.length + '문항</strong></div>' +
        '<div class="kx-stat"><span>🧠 문법 마스터</span><strong>' + grammarDone + '/' + grammarTotal + '</strong></div>' +
        '<div class="kx-stat"><span>🎯 유형 판별 정답률</span><strong>' + typeAcc + '</strong></div>' +
      '</div>' +
      '<p class="kx-small kx-muted kx-prog-note">📈 ' + esc(progressInfo().text) + '. 단계별 마스터에서 한 단계를 통과할 때마다 올라가요.</p>';

    var p = app() ? app().getProfile() : {};
    var patternApplied = (rec.pattern === 'IM2' && p.target === 'IM2') || (rec.pattern !== 'IM2' && p.target !== 'IM2');
    var strategy = '' +
      '<div class="card kx-strategy">' +
        '<div class="card-title"><span>✨ 나만의 합격 전략</span><button type="button" class="btn btn-sm" data-kx="edit-diag">진단 다시 하기</button></div>' +
        '<div class="kx-strategy-grid">' +
          '<div class="kx-strat-item"><div class="kx-strat-label">시험장 난이도 (Self-Assessment)</div><div class="kx-strat-value">' + esc(rec.difficulty) + '</div><p>' + esc(rec.diffWhy) + '</p></div>' +
          '<div class="kx-strat-item"><div class="kx-strat-label">외울 답변 길이</div><div class="kx-strat-value">' + (rec.pattern === 'IM2' ? 'IM2 짧은 패턴' : 'IM3/IH 긴 패턴') + '</div><p>' + esc(rec.patternWhy) + '</p>' +
            (patternApplied ? '<span class="badge badge-success">✔ 상단 설정에 적용됨</span>' : '<button type="button" class="btn btn-sm btn-primary" data-kx="apply-pattern" data-target="' + esc(rec.pattern) + '">상단 목표 등급에 적용</button>') + '</div>' +
          '<div class="kx-strat-item"><div class="kx-strat-label">Background Survey</div><div class="kx-strat-value">국룰 서베이</div><p>일 경험 없음 · 학생 아님 · 혼자 거주 + 여가/취미/운동/휴가 12개 조합. 그대로 클릭하면 외운 답변 범위 안에서 출제됩니다.</p><button type="button" class="btn btn-sm" data-kx="goto" data-tab="cram">클릭 가이드 보기 →</button></div>' +
          (rec.weakInfo.title ? '<div class="kx-strat-item kx-strat-weak"><div class="kx-strat-label">' + esc(rec.weakInfo.title) + '</div><div class="kx-strat-value">' + esc(rec.weakInfo.value) + '</div><p>' + esc(rec.weakInfo.why) + '</p><button type="button" class="btn btn-sm" data-kx="goto" data-tab="roadmap">로드맵에서 보기 →</button></div>' : '') +
          '<div class="kx-strat-item"><div class="kx-strat-label">학습 플랜</div><div class="kx-strat-value">' + esc(rec.planName) + '</div><p>권장 학습 시간: ' + esc(rec.dailyMinutes) + '. 우선 암기 ' + rec.tiers.reduce(function (n, t) { return n + t.ids.length; }, 0) + '문항에 집중하세요.</p></div>' +
        '</div>' +
      '</div>';

    var tasks = buildTodayTasks(rec);
    var todayHtml = '' +
      '<div class="card">' +
        '<div class="card-title"><span>✅ 오늘 할 일 (자동 추천)</span><small class="kx-muted">암기 완료 체크할수록 다음 문항으로 바뀝니다</small></div>' +
        '<div class="kx-tasks">' + tasks.map(function (t) {
          return '<button type="button" class="kx-task" data-kx="task" data-action="' + esc(t.action) + '"' +
            (t.qid ? ' data-qid="' + esc(t.qid) + '"' : '') + (t.gid ? ' data-gid="' + esc(t.gid) + '"' : '') + '>' +
            '<span class="kx-task-icon">' + t.icon + '</span><span class="kx-task-text">' + esc(t.text) + '</span><span class="kx-task-go">시작 →</span></button>';
        }).join('') + '</div>' +
      '</div>';

    var planHtml = '' +
      '<div class="card">' +
        '<div class="card-title"><span>🗓️ ' + esc(rec.planName) + '</span>' +
          (daysLeft !== null && daysLeft > 7 ? '<button type="button" class="btn btn-sm" data-kx="goto" data-tab="roadmap">2주 로드맵 열기 →</button>' : '') + '</div>' +
        '<div class="kx-plan">' + rec.plan.map(function (step) {
          return '<div class="kx-plan-step"><div class="kx-plan-title">' + esc(step.title) + '</div><ul>' +
            step.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul></div>';
        }).join('') + '</div>' +
      '</div>';

    var tierHtml = '' +
      '<div class="card">' +
        '<div class="card-title"><span>⭐ 우선 암기 문항 (추천 순서)</span></div>' +
        rec.tiers.map(function (tier) {
          var done = tier.ids.filter(isMastered).length;
          return '<div class="kx-tier"><div class="kx-tier-head"><strong>' + esc(tier.title) + '</strong><span class="badge ' + (done === tier.ids.length ? 'badge-success' : 'badge-neutral') + '">' + done + '/' + tier.ids.length + '</span></div>' +
            '<div class="kx-tier-list">' + tier.ids.map(function (id) {
              var q = findQ(id);
              if (!q) return '';
              var m = isMastered(id);
              return '<div class="kx-tier-item' + (m ? ' is-done' : '') + '">' +
                '<span class="kx-tier-check">' + (m ? '✔' : '○') + '</span>' +
                '<span class="kx-tier-name">' + esc(q.topic.replace(/^서베이: |^돌발: /, '')) + ' <small>' + esc(q.questionOrderHint + ' · ' + q.questionTypeLabel) + '</small></span>' +
                '<span class="kx-tier-actions"><button type="button" class="btn btn-sm" data-kx="bank" data-qid="' + id + '">답변</button>' +
                '<button type="button" class="btn btn-sm btn-primary" data-kx="steps" data-qid="' + id + '">연습 ' + stagesPassed(id) + '/5</button></span>' +
              '</div>';
            }).join('') + '</div></div>';
        }).join('') +
      '</div>';

    panel.innerHTML = head + stats + strategy + todayHtml + planHtml + tierHtml + renderHowItWorks() + renderMobileTips() + renderExamDay() + renderBackup();
  }

  function renderHowItWorks() {
    return '' +
      '<div class="card kx-formula">' +
        '<div class="card-title"><span>💡 영어 못해도 붙는 OPIc 3단 공식</span></div>' +
        '<div class="kx-formula-grid">' +
          '<div><strong>1. 듣기: 키워드 2개만</strong><p>질문을 다 알아들을 필요 없어요. <em>주제 단어 + 시제 단서</em>(usually / last time / changed)만 잡으면 어떤 답을 할지 정해집니다. → <a href="#" data-kx="goto" data-tab="killer" data-sub="typedrill">유형 판별 훈련</a></p></div>' +
          '<div><strong>2. 말하기: 만능 틀에 끼우기</strong><p>시작 멘트 → 외운 만능 답변 → 감정 한 줄 → 마무리 멘트. 문법은 12개 틀이면 충분합니다. → <a href="#" data-kx="goto" data-tab="killer" data-sub="grammar">만능 문법</a></p></div>' +
          '<div><strong>3. 재활용: 하나로 여러 문제</strong><p>집·공원·음악·여행 스토리 4개면 서베이와 돌발 대부분을 커버합니다. 모르는 주제는 아는 이야기로 피벗하세요. → <a href="#" data-kx="goto" data-tab="speak">말하기 트레이닝</a></p></div>' +
        '</div>' +
      '</div>';
  }

  var installPrompt = null;
  global.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installPrompt = e;
    var btn = doc.getElementById('kx-install');
    if (btn) btn.hidden = false;
  });

  function isArtifact() { return global.OPIC_ENV === 'artifact'; }
  function renderMobileTips() {
    if (isArtifact()) return ''; // claude.ai 안에서는 홈 화면 설치·오프라인 안내가 맞지 않음
    var ua = (global.navigator && global.navigator.userAgent) || '';
    var ios = /iPhone|iPad|iPod/i.test(ua);
    var standalone = (global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) || global.navigator.standalone;
    var installTip = standalone ? '✅ 앱으로 설치되어 실행 중입니다.'
      : ios ? 'Safari 하단 <b>공유 버튼(□↑) → 홈 화면에 추가</b>를 누르면 앱처럼 쓸 수 있어요.'
      : 'Chrome 메뉴(⋮) → <b>홈 화면에 추가 / 앱 설치</b>를 누르면 앱처럼 쓸 수 있어요.';
    return '' +
      '<div class="card">' +
        '<div class="card-title"><span>📱 휴대폰으로 공부할 때</span>' +
          '<button type="button" class="btn btn-sm btn-primary" id="kx-install" data-kx="install"' + (installPrompt ? '' : ' hidden') + '>홈 화면에 설치</button></div>' +
        '<ul class="kx-feedback">' +
          '<li>' + installTip + ' 한 번 열어두면 인터넷이 없어도 대부분의 기능이 동작합니다. (자동 채점은 인터넷 필요)</li>' +
          '<li>🔇 영어 음성이 안 들리면 ' + (ios ? '아이폰 옆면 <b>무음 스위치</b>를 끄고' : '<b>미디어 볼륨</b>을 올리고') + ' 다시 눌러보세요.</li>' +
          '<li>🎧 이어폰(마이크 달린 것)을 쓰면 녹음·자동 채점이 훨씬 정확합니다.</li>' +
          '<li>🎙️ 처음 녹음할 때 뜨는 <b>마이크 허용</b> 창에서 \'허용\'을 누르세요.</li>' +
        '</ul>' +
      '</div>';
  }

  function renderExamDay() {
    var groups = K().examDay || [];
    return '' +
      '<div class="card">' +
        '<div class="card-title"><span>📋 시험 당일 체크리스트</span></div>' +
        '<div class="kx-examday">' + groups.map(function (g, gi) {
          return '<div class="kx-examday-group"><div class="kx-plan-title">' + esc(g.when) + '</div>' +
            g.items.map(function (it, ii) {
              var key = gi + '-' + ii;
              var c = store.examChecks[key] ? ' checked' : '';
              return '<label class="kx-check"><input type="checkbox" data-kx-check="' + key + '"' + c + ' /> <span>' + esc(it) + '</span></label>';
            }).join('') + '</div>';
        }).join('') + '</div>' +
        '<p class="kx-muted" style="margin-top:10px;">※ 시험 규정(신분증 종류, 입실 시간 등)은 응시 전 OPIc 공식 홈페이지 공지로 반드시 다시 확인하세요.</p>' +
      '</div>';
  }

  function bindHome(panel) {
    panel.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'kx-diag-form') {
        e.preventDefault();
        var f = e.target;
        var level = (f.querySelector('input[name="level"]:checked') || {}).value || '0';
        var goal = (f.querySelector('input[name="goal"]:checked') || {}).value || 'IM2';
        var examDate = f.querySelector('input[name="examDate"]').value || todayStr();
        var weak = (f.querySelector('input[name="weak"]:checked') || {}).value || 'none';
        store.diag = { level: level, goal: goal, examDate: examDate, weak: weak };
        save();
        homeState.editingDiag = false;
        var rec = recommendStrategy(store.diag);
        if (app()) app().setProfile({ target: rec.pattern });
        toast('맞춤 전략이 준비되었습니다! 목표 패턴을 ' + rec.pattern + '(으)로 맞췄어요.');
        renderHome();
        global.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    panel.addEventListener('change', function (e) {
      if (e.target && e.target.getAttribute('data-kx') === 'backup-import') { importBackup(e.target.files && e.target.files[0]); e.target.value = ''; return; }
      var key = e.target && e.target.getAttribute('data-kx-check');
      if (key) {
        store.examChecks[key] = e.target.checked;
        save();
      }
    });
    panel.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-kx]');
      if (!btn) return;
      var kx = btn.getAttribute('data-kx');
      if (kx === 'edit-diag') { homeState.editingDiag = true; renderHome(); }
      else if (kx === 'install' && installPrompt) {
        installPrompt.prompt();
        installPrompt.userChoice.then(function () { installPrompt = null; renderHome(); }, function () {});
      }
      else if (kx === 'cancel-diag') { homeState.editingDiag = false; renderHome(); }
      else if (kx === 'backup-export') exportBackup();
      else if (kx === 'sync-share') shareSyncLink();
      else if (kx === 'sync-copy') { var ta = panel.querySelector('[data-kx="sync-linkbox"]'); if (ta) { ta.select(); try { (global.navigator.clipboard ? global.navigator.clipboard.writeText(ta.value) : Promise.reject()).then(function () { toast('📋 복사했어요.'); }).catch(function () { doc.execCommand('copy'); toast('📋 복사했어요.'); }); } catch (e2) { /* ignore */ } } }
      else if (kx === 'sync-paste-go') { var inp = panel.querySelector('[data-kx="sync-paste"]'); importSyncCode(inp && inp.value); }
      else if (kx === 'apply-pattern') { app().setProfile({ target: btn.getAttribute('data-target') }); toast('목표 등급을 적용했습니다.'); }
      else if (kx === 'bank') goBank(btn.getAttribute('data-qid'));
      else if (kx === 'shadow') goSpeak(btn.getAttribute('data-qid'), 'shadow');
      else if (kx === 'steps') goSpeak(btn.getAttribute('data-qid'), 'steps');
      else if (kx === 'goto') { e.preventDefault(); handleGoto(btn); }
      else if (kx === 'task') {
        var action = btn.getAttribute('data-action');
        var qid = btn.getAttribute('data-qid');
        if (action === 'shadow') goSpeak(qid, 'shadow');
        else if (action === 'steps') goSpeak(qid, 'steps');
        else if (action === 'review') { goSpeak(qid, 'steps'); speakState.stepStage = 5; speakState.stepResult = null; renderSpeak(); }
        else if (action === 'cloze') goSpeak(qid, 'cloze');
        else if (action === 'sleepcheck') goSpeak(null, 'sleep');
        else if (action === 'sleep') goSpeak(null, 'sleep');
        else if (action === 'record') goSpeak(qid, 'record');
        else if (action === 'sim-unexp') app().switchTab('practice', { mode: 'unexpected' });
        else if (action === 'grammar') { killerState.sub = 'grammar'; killerState.focusGrammar = btn.getAttribute('data-gid'); app().switchTab('killer'); }
        else if (action === 'typedrill') { killerState.sub = 'typedrill'; app().switchTab('killer'); }
        else if (action === 'mock') app().switchTab('practice', { mode: 'mock' });
      }
    });
  }

  function handleGoto(btn) {
    var tab = btn.getAttribute('data-tab');
    var sub = btn.getAttribute('data-sub');
    if (tab === 'killer' && sub) killerState.sub = sub;
    if (app()) app().switchTab(tab);
  }

  function updateHeaderDday() {
    var el = doc.getElementById('header-dday');
    if (!el) return;
    var d = getDaysLeft();
    el.textContent = d === null ? '설정' : d > 0 ? 'D-' + d : d === 0 ? 'D-DAY' : '종료';
  }

  // ================================================================== KILLER
  var killerState = {
    sub: 'grammar', // grammar | phrases | typedrill | questions
    focusGrammar: null,
    quizAnswers: {}, // 'gid-idx' -> chosen idx
    drill: null, // { pool, idx, answered, chosen, showText, sessionCorrect, sessionTotal }
    qFilter: 'all'
  };

  function grammarById(id) {
    var list = K().grammar || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function renderGrammar() {
    var list = K().grammar || [];
    var done = Object.keys(store.grammarDone).length;
    var pct = list.length ? Math.round(done / list.length * 100) : 0;
    var intro = '' +
      '<div class="card kx-intro">' +
        '<strong>🧠 OPIc 답변의 90%는 아래 12개 문법 틀로 만들어집니다.</strong>' +
        '<p class="kx-muted">공식(틀) → 예문 듣고 따라 하기 → 자주 하는 실수 → 퀴즈 통과 순서로 공부하세요. 목표가 IM2라면 #12는 건너뛰어도 됩니다.</p>' +
        '<div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<small class="kx-muted">문법 마스터 ' + done + '/' + list.length + '</small>' +
      '</div>';

    var cards = list.map(function (g) {
      var isDone = !!store.grammarDone[g.id];
      var table = g.table ? '<div class="kx-verb-table">' + g.table.map(function (r) {
        return '<div class="kx-verb"><button type="button" class="kx-mini-speak" data-kx="say" data-text="' + esc(r[0].split(' → ')[1]) + '">🔊</button><strong>' + esc(r[0]) + '</strong><small>' + esc(r[1]) + '</small></div>';
      }).join('') + '</div>' : '';
      var quiz = (g.quiz || []).map(function (qz, qi) {
        var key = g.id + '-' + qi;
        var chosen = killerState.quizAnswers[key];
        var answered = chosen !== undefined;
        return '<div class="kx-quiz-item"><div class="kx-quiz-q">Q' + (qi + 1) + '. ' + esc(qz.q) + '</div><div class="kx-quiz-choices">' +
          qz.choices.map(function (c, ci) {
            var cls = '';
            if (answered) {
              if (ci === qz.answer) cls = ' is-correct';
              else if (ci === chosen) cls = ' is-wrong';
            }
            return '<button type="button" class="kx-choice' + cls + '" data-kx="quiz" data-gid="' + g.id + '" data-qi="' + qi + '" data-ci="' + ci + '"' + (answered ? ' disabled' : '') + '>' + esc(c) + '</button>';
          }).join('') + '</div>' +
          (answered ? '<div class="kx-quiz-explain ' + (chosen === qz.answer ? 'ok' : 'ng') + '">' + (chosen === qz.answer ? '⭕ 정답! ' : '❌ 오답. ') + esc(qz.explain) + '</div>' : '') +
          '</div>';
      }).join('');
      return '' +
        '<div class="card kx-grammar' + (isDone ? ' is-done' : '') + (killerState.focusGrammar === g.id ? ' is-focused-card' : '') + '" id="kx-g-' + g.id + '">' +
          '<div class="kx-g-head"><span class="kx-g-rank">#' + g.rank + '</span><div><div class="kx-g-title">' + esc(g.title) + '</div><span class="badge badge-primary">' + esc(g.tag) + '</span>' +
            (isDone ? ' <span class="badge badge-success">✔ 마스터</span>' : '') + '</div></div>' +
          '<div class="kx-g-formula">' + esc(g.formula) + '</div>' +
          '<p class="kx-g-why">🎯 ' + esc(g.why) + '</p>' +
          '<div class="kx-examples">' + g.examples.map(function (ex) {
            return '<div class="kx-example"><button type="button" class="kx-mini-speak" data-kx="say" data-text="' + esc(ex.en) + '">🔊</button><div><div class="kx-en">' + esc(ex.en) + '</div><div class="kx-ko">' + esc(ex.ko) + '</div></div></div>';
          }).join('') + '</div>' +
          table +
          '<div class="kx-mistake"><div><span class="kx-x">✗</span> <s>' + esc(g.mistake.wrong) + '</s></div><div><span class="kx-o">○</span> <strong>' + esc(g.mistake.right) + '</strong></div><small>' + esc(g.mistake.note) + '</small></div>' +
          '<div class="kx-quiz"><div class="kx-quiz-title">✏️ 확인 퀴즈 <button type="button" class="btn btn-sm" data-kx="quiz-reset" data-gid="' + g.id + '">다시 풀기</button></div>' + quiz + '</div>' +
        '</div>';
    }).join('');
    return intro + '<div class="kx-grammar-list">' + cards + '</div>';
  }

  function renderPhrases() {
    var cats = K().phrases || [];
    return '' +
      '<div class="card kx-intro"><strong>💬 어떤 질문이든 앞·중간·뒤에 붙이는 만능 문장</strong>' +
      '<p class="kx-muted">한글 발음을 보며 소리 내어 읽고 🔊로 원어민 발음과 비교하세요. 각 묶음에서 2개씩만 외워도 답변이 1.5배 길어지고 자연스러워집니다.</p></div>' +
      '<div class="kx-phrase-grid">' + cats.map(function (c) {
        var all = c.items.map(function (it) { return it.en; }).join(' ');
        return '<div class="card kx-phrase-card"><div class="card-title"><span>' + esc(c.title) + '</span><button type="button" class="btn btn-sm" data-kx="say" data-text="' + esc(all) + '">🔊 전체 듣기</button></div>' +
          '<p class="kx-muted kx-small">' + esc(c.tip) + '</p>' +
          c.items.map(function (it) {
            return '<div class="kx-phrase"><button type="button" class="kx-mini-speak" data-kx="say" data-text="' + esc(it.en) + '">🔊</button><div><div class="kx-en">' + esc(it.en) + '</div>' +
              '<div class="kx-pron">[' + esc(it.pron) + ']</div><div class="kx-ko">' + esc(it.ko) + '</div></div></div>';
          }).join('') + '</div>';
      }).join('') + '</div>';
  }

  // ---- 질문 유형 판별 훈련
  var DRILL_TYPES = ['description', 'routine', 'past', 'comparison', 'roleplay_ask', 'roleplay_solve', 'opinion'];
  function buildDrillPool() {
    var pool = (K().examQuestions || []).map(function (q) {
      return { en: q.en, ko: q.ko, type: q.type, keywords: q.keywords, recycle: q.recycle, topic: q.topic };
    });
    (data().questions || []).forEach(function (q) {
      if (q.category === 'intro' || q.category === 'advanced') return;
      var t = q.questionType === 'roleplay_past' ? 'past' : q.questionType;
      if (DRILL_TYPES.indexOf(t) === -1) return;
      pool.push({ en: q.evaQuestion, ko: q.koreanSummary, type: t, keywords: q.listenKeywords, recycle: q.id, topic: q.topic });
    });
    return shuffle(pool);
  }
  function renderTypeDrill() {
    if (!killerState.drill) {
      killerState.drill = { pool: buildDrillPool(), idx: 0, answered: false, chosen: null, showText: false, sessionCorrect: 0, sessionTotal: 0 };
    }
    var d = killerState.drill;
    if (d.idx >= d.pool.length) { d.pool = buildDrillPool(); d.idx = 0; }
    var q = d.pool[d.idx];
    var labels = K().typeLabels || {};
    var info = labels[q.type] || { label: q.type, hint: '', grammar: [] };
    var accAll = store.typeStats.total ? Math.round(store.typeStats.correct / store.typeStats.total * 100) : 0;

    var choiceHtml = DRILL_TYPES.map(function (t) {
      var cls = '';
      if (d.answered) {
        if (t === q.type) cls = ' is-correct';
        else if (t === d.chosen) cls = ' is-wrong';
      }
      return '<button type="button" class="kx-choice kx-type-choice' + cls + '" data-kx="drill-answer" data-type="' + t + '"' + (d.answered ? ' disabled' : '') + '>' + esc((labels[t] || {}).label || t) + '</button>';
    }).join('');

    var kwHtml = (q.keywords || []).map(function (k) { return '<span class="keyword-chip">' + esc(k) + '</span>'; }).join('');
    var textVisible = d.showText || d.answered;
    var reveal = d.answered ? '' +
      '<div class="kx-drill-result">' +
        '<div class="kx-quiz-explain ' + (d.chosen === q.type ? 'ok' : 'ng') + '">' + (d.chosen === q.type ? '⭕ 정답! ' : '❌ 정답은 [' + esc(info.label) + ']') + '</div>' +
        '<div class="kx-drill-keywords"><strong>🔑 잡아야 할 키워드:</strong> ' + kwHtml + '</div>' +
        '<div class="kx-drill-formula"><strong>📐 답변 공식:</strong> ' + esc(info.hint) + '</div>' +
        '<div class="kx-drill-actions">' +
          (q.recycle && findQ(q.recycle) ? '<button type="button" class="btn btn-sm btn-primary" data-kx="bank" data-qid="' + esc(q.recycle) + '">이 질문에 쓸 만능 답변 보기 →</button>' : '') +
          (info.grammar || []).map(function (gid) { var g = grammarById(gid); return g ? '<button type="button" class="btn btn-sm" data-kx="goto-grammar" data-gid="' + gid + '">문법 #' + g.rank + ' ' + esc(g.title.split(':')[0]) + '</button>' : ''; }).join('') +
        '</div>' +
      '</div>' : '';

    return '' +
      '<div class="card kx-intro"><strong>🎯 질문 유형 판별 훈련 — 듣기 약자 생존 기술</strong>' +
        '<p class="kx-muted">실제 시험 화면에는 질문 텍스트가 나오지 않습니다. 🔊로 질문을 듣고 <b>어떤 유형의 답을 해야 하는지</b>만 고르세요. 유형만 맞히면 외운 만능 답변으로 연결할 수 있습니다.</p>' +
        '<div class="kx-drill-score">이번 세션 <strong>' + d.sessionCorrect + '/' + d.sessionTotal + '</strong> · 누적 정답률 <strong>' + accAll + '%</strong> (' + store.typeStats.total + '문제)</div>' +
      '</div>' +
      '<div class="card kx-drill">' +
        '<div class="card-title"><span>문제 ' + (d.idx + 1) + (textVisible ? ' · <span class="badge badge-neutral">' + esc(q.topic) + '</span>' : ' · <span class="badge badge-neutral">주제 숨김</span>') + '</span>' +
          '<label class="kx-inline"><input type="checkbox" data-kx="drill-showtext"' + (d.showText ? ' checked' : '') + ' /> 텍스트 보면서 (초보용)</label></div>' +
        '<div class="kx-drill-play"><button type="button" class="btn btn-primary" data-kx="say" data-text="' + esc(q.en) + '">🔊 Eva 질문 듣기</button>' +
          '<button type="button" class="btn" data-kx="say-slow" data-text="' + esc(q.en) + '">🐢 0.75x 느리게</button></div>' +
        (textVisible ? '<div class="eva-box" style="margin-top:12px;"><div class="eva-text">' + esc(q.en) + '</div><div class="eva-ko">' + esc(q.ko) + '</div></div>' : '<div class="eva-hidden-notice" style="margin-top:12px;">🎧 질문 텍스트가 숨겨져 있습니다. 듣고 유형을 골라보세요.</div>') +
        '<div class="kx-q" style="margin-top:14px;">이 질문에는 어떤 답을 해야 할까요?</div>' +
        '<div class="kx-type-choices">' + choiceHtml + '</div>' +
        reveal +
        (d.answered ? '<div style="margin-top:14px;text-align:right;"><button type="button" class="btn btn-primary" data-kx="drill-next">다음 문제 ▶</button></div>' : '') +
      '</div>';
  }

  function renderQuestionList() {
    var labels = K().typeLabels || {};
    var list = K().examQuestions || [];
    var topics = [];
    list.forEach(function (q) { if (topics.indexOf(q.topic) === -1) topics.push(q.topic); });
    var filtered = list.filter(function (q) { return killerState.qFilter === 'all' || q.topic === killerState.qFilter; });
    return '' +
      '<div class="card kx-intro"><strong>📖 기출 유형 질문 모음 (Eva 화법)</strong>' +
        '<p class="kx-muted">수험생 후기로 자주 언급되는 질문 유형을 실제 Eva 말투로 정리했습니다. 같은 주제라도 묻는 방식이 조금씩 다르니, 듣고 바로 유형을 판단하는 연습을 하세요. 각 질문의 <b>만능 답변 →</b> 버튼은 재활용할 답변으로 연결됩니다.</p>' +
        '<select class="bank-topic-select" data-kx="qfilter"><option value="all">전체 주제 (' + list.length + ')</option>' +
          topics.map(function (t) { return '<option value="' + esc(t) + '"' + (killerState.qFilter === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') +
        '</select>' +
      '</div>' +
      '<div class="kx-qlist">' + filtered.map(function (q) {
        return '<div class="card kx-qitem"><div class="kx-qitem-head"><span class="badge badge-neutral">' + esc(q.topic) + '</span> <span class="badge badge-accent">' + esc((labels[q.type] || {}).label || q.type) + '</span></div>' +
          '<div class="kx-example"><button type="button" class="kx-mini-speak" data-kx="say" data-text="' + esc(q.en) + '">🔊</button><div><div class="kx-en">' + esc(q.en) + '</div><div class="kx-ko">' + esc(q.ko) + '</div></div></div>' +
          '<div class="kx-qitem-foot"><span class="kx-muted kx-small">🔑 ' + esc((q.keywords || []).join(' · ')) + '</span>' +
          (findQ(q.recycle) ? '<button type="button" class="btn btn-sm" data-kx="bank" data-qid="' + esc(q.recycle) + '">만능 답변 →</button>' : '') + '</div></div>';
      }).join('') + '</div>';
  }

  function renderKiller() {
    var panel = doc.getElementById('panel-killer');
    if (!panel) return;
    var subs = [
      { id: 'grammar', label: '🧠 만능 문법 12' },
      { id: 'phrases', label: '💬 만능 문장' },
      { id: 'typedrill', label: '🎯 질문 유형 판별 훈련' },
      { id: 'questions', label: '📖 기출 유형 질문' }
    ];
    var body = killerState.sub === 'phrases' ? renderPhrases()
      : killerState.sub === 'typedrill' ? renderTypeDrill()
      : killerState.sub === 'questions' ? renderQuestionList()
      : renderGrammar();
    panel.innerHTML = '' +
      '<div class="section-header"><h2>🔥 만능 문법·문장 킬러 세트</h2><p>문법 12개 + 만능 문장 + 질문 유형 판별만 익히면, 외운 답변을 어떤 질문에도 끼워 넣을 수 있습니다.</p></div>' +
      '<div class="filter-bar">' + subs.map(function (s) {
        return '<button type="button" class="filter-pill' + (killerState.sub === s.id ? ' is-active' : '') + '" data-kx="ksub" data-sub="' + s.id + '">' + esc(s.label) + '</button>';
      }).join('') + '</div>' + body;

    if (killerState.focusGrammar && killerState.sub === 'grammar') {
      var el = doc.getElementById('kx-g-' + killerState.focusGrammar);
      killerState.focusGrammar = null;
      if (el) global.setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
    }
  }

  function bindKiller(panel) {
    panel.addEventListener('change', function (e) {
      var kx = e.target.getAttribute('data-kx');
      if (kx === 'drill-showtext') { killerState.drill.showText = e.target.checked; renderKiller(); }
      else if (kx === 'qfilter') { killerState.qFilter = e.target.value; renderKiller(); }
    });
    panel.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-kx]');
      if (!btn || btn.tagName === 'INPUT' || btn.tagName === 'SELECT') return;
      var kx = btn.getAttribute('data-kx');
      if (kx === 'ksub') { stopAll(); killerState.sub = btn.getAttribute('data-sub'); renderKiller(); }
      else if (kx === 'say') say(btn.getAttribute('data-text'));
      else if (kx === 'say-slow') say(btn.getAttribute('data-text'), { rate: 0.75 });
      else if (kx === 'bank') goBank(btn.getAttribute('data-qid'));
      else if (kx === 'goto-grammar') { killerState.sub = 'grammar'; killerState.focusGrammar = btn.getAttribute('data-gid'); renderKiller(); }
      else if (kx === 'quiz') {
        var gid = btn.getAttribute('data-gid');
        var qi = Number(btn.getAttribute('data-qi'));
        var ci = Number(btn.getAttribute('data-ci'));
        killerState.quizAnswers[gid + '-' + qi] = ci;
        var g = grammarById(gid);
        store.quizStats.total += 1;
        if (g && g.quiz[qi].answer === ci) store.quizStats.correct += 1;
        if (g && g.quiz.every(function (qz, i) { return killerState.quizAnswers[gid + '-' + i] === qz.answer; })) {
          if (!store.grammarDone[gid]) toast('🎉 문법 #' + g.rank + ' 마스터!');
          store.grammarDone[gid] = true;
        }
        save();
        markStudied();
        var y = global.scrollY;
        renderKiller();
        global.scrollTo(0, y);
      }
      else if (kx === 'quiz-reset') {
        var rg = btn.getAttribute('data-gid');
        Object.keys(killerState.quizAnswers).forEach(function (k) { if (k.indexOf(rg + '-') === 0) delete killerState.quizAnswers[k]; });
        var y2 = global.scrollY;
        renderKiller();
        global.scrollTo(0, y2);
      }
      else if (kx === 'drill-answer') {
        var d = killerState.drill;
        if (!d || d.answered) return;
        d.answered = true;
        d.chosen = btn.getAttribute('data-type');
        var ok = d.chosen === d.pool[d.idx].type;
        d.sessionTotal += 1;
        store.typeStats.total += 1;
        if (ok) { d.sessionCorrect += 1; store.typeStats.correct += 1; }
        save();
        markStudied();
        renderKiller();
      }
      else if (kx === 'drill-next') {
        stopAll();
        var dd = killerState.drill;
        dd.idx += 1; dd.answered = false; dd.chosen = null;
        renderKiller();
        var q = dd.pool[dd.idx % dd.pool.length];
        if (q && !dd.showText) say(q.en);
      }
    });
  }

  // ================================================================== SPEAK
  var speakState = {
    qid: null,
    level: null, // null -> profile
    mode: 'steps', // steps | shadow | record | cloze
    stepStage: null, // null -> 첫 미통과 단계
    stepResult: null,
    viewIdx: null, // 이미 통과한 부분을 다시 볼 때의 위치 (null = 진도 위치)
    listened: {},
    recContext: 'record',
    srCarry: '',
    srError: '',
    rate: 0.9,
    blind: false,
    showKo: false,
    gapFactor: 1.0,
    current: -1,
    autoRunning: false,
    // record
    recorder: null,
    stream: null,
    recognition: null,
    recStart: 0,
    recTimer: null,
    recSeconds: 0,
    audioUrl: null,
    transcript: '',
    interim: '',
    analysis: null,
    // cloze
    clozeLevel: 'normal',
    clozeSeed: 1,
    clozeGraded: null
  };
  var runToken = 0;

  function currentQuestion() {
    var q = speakState.qid ? findQ(speakState.qid) : null;
    if (!q) {
      var tiers = K().priorityTiers || [];
      var first = tiers.length ? tiers[0].ids.filter(function (id) { return !isMastered(id); })[0] || tiers[0].ids[0] : null;
      q = findQ(first) || (data().questions || [])[0];
      speakState.qid = q ? q.id : null;
    }
    return q;
  }
  function currentLevel() { return speakState.level || profileLevel(); }
  function answerText(q) {
    var p = q.universalPattern && (q.universalPattern[currentLevel()] || q.universalPattern.im2);
    return p ? resolve(p.text) : '';
  }
  function answerKo(q) {
    var p = q.universalPattern && (q.universalPattern[currentLevel()] || q.universalPattern.im2);
    return p ? resolve(p.koreanTranslation) : '';
  }

  // 드롭다운에 보이는 순서(카테고리별 묶음) 그대로 문항 목록
  function questionOrder() {
    var groups = {}, order = [];
    (data().questions || []).forEach(function (x) {
      if (!groups[x.category]) { groups[x.category] = []; order.push(x.category); }
      groups[x.category].push(x);
    });
    return order.reduce(function (acc, c) { return acc.concat(groups[c]); }, []);
  }
  function questionSelectHtml() {
    var qs = data().questions || [];
    var groups = {};
    var order = [];
    var catLabel = { intro: '자기소개', survey: '추천 서베이', unexpected: '돌발', roleplay: '롤플레이', advanced: '고급 14-15' };
    qs.forEach(function (q) {
      var g = catLabel[q.category] || q.category;
      if (!groups[g]) { groups[g] = []; order.push(g); }
      groups[g].push(q);
    });
    return '<select class="bank-topic-select kx-qselect" data-kx="qselect" aria-label="연습할 문항">' + order.map(function (g) {
      return '<optgroup label="' + esc(g) + '">' + groups[g].map(function (q) {
        return '<option value="' + q.id + '"' + (q.id === speakState.qid ? ' selected' : '') + '>' + (isMastered(q.id) ? '✔ ' : '') + esc(q.topic.replace(/^서베이: |^돌발: /, '') + ' — ' + q.questionTypeLabel + ' (' + q.questionOrderHint + ')') + '</option>';
      }).join('') + '</optgroup>';
    }).join('') + '</select>';
  }

  function renderShadow(q) {
    var sentences = speech() ? speech().splitSentences(answerText(q)) : [answerText(q)];
    return '' +
      '<div class="card">' +
        '<div class="card-title"><span>🗣️ 문장별 쉐도잉</span>' +
          '<span class="kx-inline-group">' +
            '<label class="kx-inline"><input type="checkbox" data-kx="blind"' + (speakState.blind ? ' checked' : '') + ' /> 블라인드(듣기만)</label>' +
            '<label class="kx-inline"><input type="checkbox" data-kx="showko"' + (speakState.showKo ? ' checked' : '') + ' /> 한글 해석</label>' +
          '</span></div>' +
        '<p class="kx-muted kx-small">방법: ▶ 자동 쉐도잉을 누르면 한 문장씩 들려주고, <b>따라 말할 시간</b>을 줍니다. 화면을 보며 3회 → 블라인드로 2회 → 녹음 1회 하면 그 문항은 거의 외워집니다.</p>' +
        '<div class="kx-shadow-controls">' +
          (speakState.autoRunning
            ? '<button type="button" class="btn btn-danger-soft" data-kx="auto-stop">■ 정지</button>'
            : '<button type="button" class="btn btn-primary" data-kx="auto-start">▶ 자동 쉐도잉 시작</button>') +
          '<button type="button" class="btn" data-kx="say-all">🔊 전체 이어 듣기</button>' +
          '<label class="kx-inline">따라 말할 시간 <select data-kx="gap"><option value="0.8"' + (speakState.gapFactor === 0.8 ? ' selected' : '') + '>짧게</option><option value="1"' + (speakState.gapFactor === 1 ? ' selected' : '') + '>보통</option><option value="1.5"' + (speakState.gapFactor === 1.5 ? ' selected' : '') + '>길게</option></select></label>' +
        '</div>' +
        '<ol class="kx-sentences' + (speakState.blind ? ' is-blind' : '') + '">' + sentences.map(function (s, i) {
          return '<li class="kx-sentence' + (speakState.current === i ? ' is-current' : '') + '" data-idx="' + i + '">' +
            '<button type="button" class="kx-mini-speak" data-kx="say-one" data-idx="' + i + '">🔊</button>' +
            '<button type="button" class="kx-mini-speak" data-kx="say-three" data-idx="' + i + '" title="3번 반복">🔁3</button>' +
            '<span class="kx-sentence-text">' + esc(s) + '</span></li>';
        }).join('') + '</ol>' +
        '<div class="kx-shadow-status" id="kx-shadow-status">' + (speakState.autoRunning ? '' : '') + '</div>' +
        (speakState.showKo ? '<div class="pattern-translation-box" style="margin-top:10px;">🇰🇷 ' + esc(answerKo(q)) + '</div>' : '') +
      '</div>';
  }

  function renderRecord(q) {
    var SR = store.recOpts.sr && hasSR();
    var hasRec = canRecordAudio() || SR;
    var targetSec = targetSeconds();
    var recording = !!speakState.recorder;
    var a = speakState.analysis;
    var analysisHtml = '';
    if (a) {
      analysisHtml = '' +
        '<div class="kx-analysis">' +
          '<div class="kx-stats kx-stats-sm">' +
            '<div class="kx-stat"><span>답변 시간</span><strong>' + a.seconds + '초</strong><small>권장 ' + targetSec + '초+</small></div>' +
            (a.words !== null ? '<div class="kx-stat"><span>인식된 단어 수</span><strong>' + a.words + '</strong><small>' + esc(a.volumeLabel) + '</small></div>' : '') +
            (a.coverage !== null ? '<div class="kx-stat"><span>모범답안 일치</span><strong>' + a.coverage + '%</strong><small>핵심 단어 기준</small></div>' : '') +
          '</div>' +
          '<ul class="kx-feedback">' + a.feedback.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
        '</div>';
    }
    return '' +
      '<div class="card">' +
        '<div class="card-title"><span>🎙️ 녹음 & 발화량 측정</span></div>' +
        '<p class="kx-muted kx-small">실제 시험처럼 질문을 듣고 바로 녹음하세요. 녹음을 다시 들어보는 것만으로도 시제 실수·침묵 구간이 잘 보입니다.' +
          (SR ? ' 말한 내용이 자동으로 글자로 바뀌어 단어 수와 모범답안 일치율을 보여드려요. (Chrome/Edge 권장)' : ' (이 브라우저는 음성 인식을 지원하지 않아 녹음·시간 측정만 됩니다.)') + '</p>' +
        (hasRec ? '' : '<div class="kx-warn">이 브라우저에서는 녹음·음성 인식을 지원하지 않습니다. PC는 Chrome/Edge, 휴대폰은 Chrome(안드로이드)·Safari(아이폰)에서 열어주세요.</div>') +
        '<div class="kx-shadow-controls">' +
          '<button type="button" class="btn" data-kx="say-question"' + (recording ? ' disabled' : '') + '>🔊 질문 듣기</button>' +
          (recording && speakState.recorder.state === 'stopping'
            ? '<button type="button" class="btn kx-rec-btn" disabled>⏳ 채점 중…</button>'
            : recording
              ? '<button type="button" class="btn kx-rec-btn is-recording" data-kx="rec-stop">■ 녹음 끝내기 <span id="kx-rec-time">' + speakState.recSeconds + '초</span></button>'
              : '<button type="button" class="btn kx-rec-btn" data-kx="rec-start"' + (hasRec && !ttsBusy ? '' : ' disabled') + '>● 녹음 시작</button>') +
          '<button type="button" class="btn" data-kx="say-all"' + (recording ? ' disabled' : '') + '>🔊 모범답안 듣기</button>' +
        '</div>' +
        '<div class="kx-tts-status" id="kx-tts-status"></div>' +
        (recording ? '<div class="kx-rec-live"><div class="kx-mic-status" id="kx-mic-status">' + (speakState.srHeard ? '🗣️ 말소리가 들려요' : '🎤 마이크 준비 중…') + '</div><div class="kx-rec-bar"><div class="kx-rec-fill" id="kx-rec-fill" style="width:' + Math.min(100, speakState.recSeconds / targetSec * 100) + '%"></div></div><div class="kx-small kx-muted">목표 ' + targetSec + '초 · 말이 막히면 필러(Hmm, let me think...)로 이어가세요</div>' +
          '<div class="kx-transcript" id="kx-transcript">' + esc(speakState.transcript) + ' <span class="kx-interim">' + esc(speakState.interim) + '</span></div></div>' : '') +
        (speakState.audioUrl && !recording ? '<div class="kx-playback"><div class="kx-small"><strong>▶ 내 녹음 다시 듣기</strong></div><audio controls src="' + speakState.audioUrl + '"></audio></div>' : '') +
        (!recording && speakState.transcript ? '<div class="kx-transcript"><strong>📝 인식된 내 답변:</strong> ' + esc(speakState.transcript) + '</div>' : '') +
        analysisHtml +
        '<details class="kx-model"><summary>📄 모범답안 보기</summary><div class="pattern-en" style="margin-top:8px;">' + esc(answerText(q)) + '</div><div class="kx-ko" style="margin-top:6px;">' + esc(answerKo(q)) + '</div></details>' +
        renderRecordHistory() +
        micHelpHtml() + recOptionsHtml() +
      '</div>';
  }

  function renderRecordHistory() {
    var recs = store.records.slice(-6).reverse();
    if (!recs.length) return '';
    return '<div class="kx-history"><div class="kx-small"><strong>최근 녹음 기록</strong></div>' + recs.map(function (r) {
      var q = findQ(r.qid);
      return '<div class="kx-history-row"><span>' + esc(r.date) + '</span><span>' + esc(q ? q.topic : r.qid) + '</span><span>' + r.seconds + '초</span><span>' + (r.words === null || r.words === undefined ? '-' : r.words + '단어') + '</span></div>';
    }).join('') + '</div>';
  }

  // ---- cloze
  var STOP = ['the', 'and', 'a', 'an', 'to', 'of', 'in', 'on', 'at', 'is', 'it', 'i', 'my', 'me', 'for', 'with', 'so', 'but', 'was', 'are', 'be', 'that', 'this', 'you', 'we', 'he', 'she', 'they', 'or'];
  function seededRandom(seed) {
    var x = seed;
    return function () { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  }
  function buildCloze(text) {
    var tokens = text.split(/(\s+)/);
    var ratio = speakState.clozeLevel === 'easy' ? 0.15 : speakState.clozeLevel === 'hard' ? 0.45 : 0.28;
    var rnd = seededRandom(speakState.clozeSeed * 7919 + text.length);
    var blanks = [];
    tokens.forEach(function (tok, i) {
      var m = tok.match(/^([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)$/);
      if (!m) return;
      var word = m[2];
      if (word.length < 3 || STOP.indexOf(word.toLowerCase()) !== -1) return;
      if (rnd() < ratio) blanks.push(i);
    });
    return { tokens: tokens, blanks: blanks };
  }
  function renderCloze(q) {
    var text = answerText(q);
    var cz = buildCloze(text);
    var graded = speakState.clozeGraded && speakState.clozeGraded.qid === q.id ? speakState.clozeGraded : null;
    var html = cz.tokens.map(function (tok, i) {
      var bi = cz.blanks.indexOf(i);
      if (bi === -1) return esc(tok);
      var m = tok.match(/^([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)$/);
      var word = m[2];
      var hint = speakState.clozeLevel === 'easy' ? word.charAt(0) + '…' : '';
      var cls = '';
      var val = '';
      if (graded) {
        val = graded.values[bi] || '';
        cls = graded.results[bi] ? ' is-correct' : ' is-wrong';
      }
      return esc(m[1]) + '<input type="text" class="kx-blank' + cls + '" data-blank="' + bi + '" data-answer="' + esc(word) + '" style="width:' + Math.max(3, word.length + 1) + 'ch" placeholder="' + esc(hint) + '" value="' + esc(val) + '" autocomplete="off" autocapitalize="off" spellcheck="false"' + (graded ? ' disabled' : '') + ' />' +
        (graded && !graded.results[bi] ? '<span class="kx-blank-answer">' + esc(word) + '</span>' : '') + esc(m[3]);
    }).join('');
    var best = store.cloze[q.id];
    return '' +
      '<div class="card">' +
        '<div class="card-title"><span>✍️ 빈칸 암기 테스트</span>' +
          '<span class="kx-inline-group"><select data-kx="cloze-level"><option value="easy"' + (speakState.clozeLevel === 'easy' ? ' selected' : '') + '>쉬움 (첫 글자 힌트)</option><option value="normal"' + (speakState.clozeLevel === 'normal' ? ' selected' : '') + '>보통</option><option value="hard"' + (speakState.clozeLevel === 'hard' ? ' selected' : '') + '>어려움</option></select>' +
          '<button type="button" class="btn btn-sm" data-kx="cloze-shuffle">🔀 빈칸 섞기</button></span></div>' +
        '<p class="kx-muted kx-small">외운 답변의 핵심 단어를 채워 보세요. 80% 이상이면 \'암기 완료\'로 체크됩니다.' + (best !== undefined ? ' · 최고 점수 <strong>' + best + '%</strong>' : '') + '</p>' +
        '<div class="kx-cloze">' + html + '</div>' +
        '<div class="kx-shadow-controls" style="margin-top:12px;">' +
          (graded
            ? '<div class="kx-quiz-explain ' + (graded.pct >= 80 ? 'ok' : 'ng') + '">점수 ' + graded.pct + '% (' + graded.correct + '/' + graded.total + ')' + (graded.pct >= 80 ? ' — 훌륭해요! 암기 완료로 표시했습니다.' : ' — 틀린 단어를 소리 내어 3번 읽고 다시 도전!') + '</div><button type="button" class="btn btn-primary" data-kx="cloze-retry">다시 도전</button>'
            : '<button type="button" class="btn btn-primary" data-kx="cloze-grade">채점하기</button><button type="button" class="btn" data-kx="say-all">🔊 정답 듣기</button>') +
        '</div>' +
      '</div>';
  }

  function renderSpeak() {
    var panel = doc.getElementById('panel-speak');
    if (!panel) return;
    var q = currentQuestion();
    if (!q) { panel.innerHTML = '<div class="panel-loading">문항 데이터가 없습니다.</div>'; return; }
    var lvl = currentLevel();
    var modes = [
      { id: 'steps', label: '🪜 단계별 마스터' },
      { id: 'shadow', label: '🗣️ 문장별 쉐도잉' },
      { id: 'record', label: '🎙️ 녹음 & 발화량 측정' },
      { id: 'cloze', label: '✍️ 빈칸 암기 테스트' },
      { id: 'sleep', label: '🌙 잠자리 복습' }
    ];
    if (speakState.mode === 'sleep') {
      panel.innerHTML = '' +
        '<div class="section-header"><h2>🎙️ 말하기 트레이닝</h2><p>자기 전 10분과 잠드는 30분을 암기 시간으로 바꿉니다.</p></div>' +
        '<div class="filter-bar">' + modes.map(function (m) {
          return '<button type="button" class="filter-pill' + (speakState.mode === m.id ? ' is-active' : '') + '" data-kx="smode" data-mode="' + m.id + '">' + esc(m.label) + '</button>';
        }).join('') + '</div>' + renderSleep();
      return;
    }
    var body = speakState.mode === 'steps' ? renderSteps(q) : speakState.mode === 'record' ? renderRecord(q) : speakState.mode === 'cloze' ? renderCloze(q) : renderShadow(q);
    var mastered = isMastered(q.id);
    panel.innerHTML = '' +
      '<div class="section-header"><h2>🎙️ 말하기 트레이닝</h2><p>눈으로 읽기만 해서는 시험장에서 입이 안 떨어집니다. <strong>듣고 → 따라 하고 → 녹음하고 → 빈칸으로 확인</strong>하는 4단계로 답변을 몸에 새기세요.</p></div>' +
      '<div class="card kx-speak-top">' +
        '<div class="kx-qnav"><button type="button" class="btn btn-sm" data-kx="q-prev">◀ 이전 문항</button>' + questionSelectHtml() +
          '<button type="button" class="btn btn-sm" data-kx="q-next">다음 문항 ▶</button></div>' +
        '<div class="kx-speak-row">' +
          '<div class="level-toggle"><button type="button" class="' + (lvl === 'im2' ? 'is-active' : '') + '" data-kx="lvl" data-lvl="im2">IM2</button><button type="button" class="' + (lvl === 'im3_ih' ? 'is-active' : '') + '" data-kx="lvl" data-lvl="im3_ih">IM3 / IH</button></div>' +
          '<label class="kx-inline">속도 <select data-kx="rate">' + [0.6, 0.75, 0.9, 1.0].map(function (r) { return '<option value="' + r + '"' + (speakState.rate === r ? ' selected' : '') + '>' + r + 'x</option>'; }).join('') + '</select></label>' +
          '<button type="button" class="btn btn-sm' + (mastered ? ' btn-success' : '') + '" data-kx="master">' + (mastered ? '✔ 암기 완료' : '☐ 암기 완료 체크') + '</button>' +
        '</div>' +
        '<div class="eva-box" style="margin-top:10px;"><div class="eva-label"><span>Eva의 질문 · ' + esc(q.questionTypeLabel) + '</span><button type="button" class="btn btn-sm" data-kx="say-question"' + (speakState.recorder ? ' disabled' : '') + '>🔊 질문 듣기</button></div>' +
          (speakState.mode === 'steps' && currentStage(q.id) === 5
            ? '<div class="eva-hidden-notice">🎧 실전 단계: 실제 시험처럼 질문 글자를 숨겼습니다. 🔊 질문 듣기만 사용하세요.</div></div>'
            : '<div class="eva-text">' + esc(q.evaQuestion) + '</div><div class="eva-ko">' + esc(q.koreanSummary) + '</div></div>') +
      '</div>' +
      '<div class="filter-bar">' + modes.map(function (m) {
        return '<button type="button" class="filter-pill' + (speakState.mode === m.id ? ' is-active' : '') + '" data-kx="smode" data-mode="' + m.id + '">' + esc(m.label) + '</button>';
      }).join('') + '</div>' + body;
  }


  // ================================================================== 🌙 잠자리 복습
  // 원칙: 잠든 뒤 '새로' 외우기는 효과가 거의 없고, 밤새 소리를 틀면 잠이 얕아져 오히려 기억이 나빠진다.
  // 그래서 ① 자기 직전 인출 연습 → ② 낮에 연습한 문항만 작게 들으며 잠들기(타이머·점점 작게) → ③ 아침 확인 테스트.
  var sleepState = { phase: 'idle', sel: null, minutes: 30, volume: 0.5, recallSec: 15, idx: 0, cycle: 0, endAt: 0, startAt: 0, msg: '', wake: null, ticker: null, token: 0 };

  function sleepDefaultQids() {
    var today = todayStr();
    var seen = {};
    var ids = [];
    store.records.slice().reverse().forEach(function (r) {
      if (r.date === today && r.qid && !seen[r.qid] && findQ(r.qid)) { seen[r.qid] = 1; ids.push(r.qid); }
    });
    // 오늘 연습한 게 적으면: 지금 보던 문항 → 아직 못 외운 문항 순으로 채움
    var cur = findQ(speakState.qid);
    if (ids.length < 3 && cur && !seen[cur.id]) { seen[cur.id] = 1; ids.push(cur.id); }
    questionOrder().forEach(function (x) {
      if (ids.length < 3 && !seen[x.id] && !isMastered(x.id)) { seen[x.id] = 1; ids.push(x.id); }
    });
    return ids.slice(0, 5);
  }
  function sleepQids() {
    if (!sleepState.sel) sleepState.sel = sleepDefaultQids();
    return sleepState.sel.filter(function (id) { return !!findQ(id); });
  }
  function fmtMin(ms) { var m = Math.max(0, Math.ceil(ms / 60000)); return m + '분'; }

  function renderSleep() {
    var qids = sleepQids();
    var today = todayStr();
    var last = store.sleep;
    var morning = last && last.date !== today && (Date.now() - new Date(last.date + 'T00:00:00').getTime()) < 3 * DAY_MS;
    var running = sleepState.phase !== 'idle';
    var list = qids.map(function (id, i) { var x = findQ(id); return '<li><b>' + (i + 1) + '.</b> ' + esc(x.topic) + ' · ' + esc(x.questionTypeLabel) + '</li>'; }).join('');
    var picker = questionOrder().map(function (x) {
      return '<label class="kx-check"><input type="checkbox" data-kx="sleep-q" value="' + esc(x.id) + '"' + (qids.indexOf(x.id) >= 0 ? ' checked' : '') + ' /> <span>' + esc(x.topic) + ' · ' + esc(x.questionTypeLabel) + (isMastered(x.id) ? ' ✔' : '') + '</span></label>';
    }).join('');
    var recallNow = sleepState.phase === 'recall';
    var curQ = recallNow ? findQ(qids[sleepState.idx]) : null;

    return '' +
      (morning ? '<div class="card kx-sleep-morning"><div class="card-title"><span>🌅 아침 확인 (어젯밤 들은 문항)</span></div>' +
        '<p class="kx-muted">자는 동안 굳은 기억은 <b>꺼내 볼 때</b> 확실해져요. 일어나서 5분, 빈칸 테스트나 5단계로 확인하세요.</p>' +
        '<div class="kx-sleep-mlist">' + last.qids.filter(function (id) { return findQ(id); }).map(function (id) {
          var x = findQ(id);
          return '<div class="kx-sleep-mrow"><span>' + esc(x.topic) + ' · ' + esc(x.questionTypeLabel) + '</span><span><button type="button" class="btn btn-sm" data-kx="sleep-check" data-mode="cloze" data-qid="' + esc(id) + '">✍️ 빈칸</button><button type="button" class="btn btn-sm" data-kx="sleep-check" data-mode="steps5" data-qid="' + esc(id) + '">🎤 5단계</button></span></div>';
        }).join('') + '</div></div>' : '') +

      '<div class="card kx-sleep">' +
        '<div class="card-title"><span>🌙 잠자리 복습</span></div>' +
        '<details class="kx-sleep-why"><summary>❓ 밤새 무한 반복이 아닌 이유</summary>' +
          '<ul>' +
            '<li><b>깊이 잠든 뒤 처음 듣는 문장은 거의 외워지지 않아요.</b> 수면 학습 연구에서 새 단어를 자면서 들려줘도 다음 날 기억하지 못했어요.</li>' +
            '<li><b>밤새 소리를 틀면 잠이 얕아져요.</b> 기억은 깊은 잠에서 굳는데, 잠을 깨우면 낮에 외운 것까지 손해예요. 시험 전에는 잠이 가장 중요한 공부입니다.</li>' +
            '<li><b>효과가 확인된 방법 ①</b> 자기 직전에 <b>꺼내 말해보기</b>(인출 연습) → 그 기억을 잠이 굳혀 줍니다.</li>' +
            '<li><b>효과가 확인된 방법 ②</b> <b>낮에 이미 연습한 것만</b> 잠들 무렵 작게 다시 들려주면 기억이 조금 더 좋아진다는 연구가 있어요(기억 재활성화).</li>' +
            '<li><b>③ 아침에 바로 확인</b>하면 오래 갑니다.</li>' +
          '</ul>그래서 <b>오늘 연습한 3~5문항만</b>, <b>정해진 시간 동안</b>, <b>점점 작은 소리</b>로 들려주고 저절로 꺼지게 만들었어요.</details>' +

        '<div class="kx-sleep-sel"><div class="kx-q">📋 오늘 밤 문항 (' + qids.length + '개 · 오늘 연습한 문항 우선)</div><ol class="kx-sleep-list">' + (list || '<li class="kx-muted">문항을 골라주세요</li>') + '</ol>' +
          '<details><summary>문항 바꾸기 (3~5개 추천)</summary><div class="kx-sleep-picker">' + picker + '</div></details></div>' +

        '<div class="kx-sleep-step"><div class="kx-sleep-num">1</div><div class="kx-sleep-body">' +
          '<div class="kx-q">자기 직전 10분 — 꺼내 말해보기</div>' +
          '<p class="kx-small kx-muted">질문이 나오면 <b>' + sleepState.recallSec + '초 동안 속으로(또는 작게) 답</b>해 보고, 이어서 나오는 모범답안으로 확인합니다. 눕기 전에 하세요.</p>' +
          (recallNow && curQ
            ? '<div class="kx-sleep-now"><div class="kx-small">' + (sleepState.idx + 1) + ' / ' + qids.length + ' · ' + esc(curQ.topic) + '</div><div class="kx-sleep-msg" id="kx-sleep-msg">' + esc(sleepState.msg) + '</div>' +
                '<div class="kx-shadow-controls"><button type="button" class="btn" data-kx="sleep-skip">건너뛰기 ▶</button><button type="button" class="btn" data-kx="sleep-stop">■ 멈추기</button></div></div>'
            : '<div class="kx-shadow-controls"><label class="kx-inline">생각할 시간 <select data-kx="sleep-recall">' + [10, 15, 20, 30].map(function (n) { return '<option value="' + n + '"' + (sleepState.recallSec === n ? ' selected' : '') + '>' + n + '초</option>'; }).join('') + '</select></label>' +
              '<button type="button" class="btn btn-primary" data-kx="sleep-recall-start"' + (running || !qids.length ? ' disabled' : '') + '>▶ 꺼내 말하기 시작</button></div>') +
        '</div></div>' +

        '<div class="kx-sleep-step"><div class="kx-sleep-num">2</div><div class="kx-sleep-body">' +
          '<div class="kx-q">누워서 — 들으며 잠들기</div>' +
          '<p class="kx-small kx-muted">질문 → 모범답안을 천천히 반복하다가 <b>마지막 1/3 동안 점점 작아지고 자동으로 꺼져요.</b> 화면은 까맣게 바뀝니다.</p>' +
          '<div class="kx-shadow-controls">' +
            '<label class="kx-inline">타이머 <select data-kx="sleep-min">' + [15, 30, 45, 60].map(function (n) { return '<option value="' + n + '"' + (sleepState.minutes === n ? ' selected' : '') + '>' + n + '분</option>'; }).join('') + '</select></label>' +
            '<label class="kx-inline">소리 <select data-kx="sleep-vol">' + [[0.3, '아주 작게'], [0.5, '작게'], [0.8, '보통']].map(function (v) { return '<option value="' + v[0] + '"' + (sleepState.volume === v[0] ? ' selected' : '') + '>' + v[1] + '</option>'; }).join('') + '</select></label>' +
            '<button type="button" class="btn btn-primary" data-kx="sleep-night-start"' + (running || !qids.length ? ' disabled' : '') + '>🌙 잠들기 시작</button>' +
          '</div>' +
          '<ul class="kx-small kx-muted kx-sleep-tips">' +
            '<li>📱 <b>화면이 꺼지면 소리도 멈춰요</b>(휴대폰 음성 엔진의 한계). 그래서 화면을 까맣게 켜 둔 채로 재생합니다. <b>충전기를 꽂아 두세요.</b></li>' +
            '<li>🔉 휴대폰 볼륨도 겨우 들릴 만큼 낮추세요. 이어폰보다 베개 옆 스피커가 잠에 덜 방해돼요.</li>' +
            '<li>🌅 다음 날 아침 이 화면(또는 오늘의 학습)에 <b>아침 확인</b>이 나타납니다.</li>' +
          '</ul>' +
        '</div></div>' +
      '</div>';
  }

  function sleepAlive(tok) { return tok === sleepState.token && sleepState.phase !== 'idle'; }
  function sleepWait(tok, ms, fn) { global.setTimeout(function () { if (sleepAlive(tok)) fn(); }, ms); }
  function sleepSay(tok, text, opts, fn) {
    var sp = speech();
    if (!sp || !sp.isSupported()) { toast('이 브라우저는 음성 재생을 지원하지 않습니다.'); stopSleep(); return; }
    sp.speak(text, { rate: opts.rate, volume: opts.volume, onEnd: function () { if (sleepAlive(tok)) fn(); }, onError: function () { if (sleepAlive(tok)) sleepWait(tok, 1500, fn); } });
  }
  function setSleepMsg(m) { sleepState.msg = m; var el = doc.getElementById('kx-sleep-msg'); if (el) el.textContent = m; }

  // ① 자기 직전 인출 연습
  function startRecall() {
    var qids = sleepQids();
    if (!qids.length) return;
    stopAll();
    sleepState.phase = 'recall';
    sleepState.idx = 0;
    var tok = ++sleepState.token;
    markStudied();
    function step() {
      if (sleepState.idx >= qids.length) { finishSleepPhase('recall'); return; }
      var x = findQ(qids[sleepState.idx]);
      sleepState.msg = '🎧 질문을 들어보세요…';
      renderSpeak();
      sleepSay(tok, x.evaQuestion, { rate: 0.9 }, function () {
        var left = sleepState.recallSec;
        (function count() {
          if (!sleepAlive(tok)) return;
          if (left <= 0) {
            setSleepMsg('✅ 모범답안으로 확인하세요');
            sleepSay(tok, answerText(x), { rate: speakState.rate || 0.9 }, function () {
              sleepWait(tok, 2500, function () { sleepState.idx += 1; step(); });
            });
            return;
          }
          setSleepMsg('🤔 속으로 답해보세요… ' + left + '초');
          left -= 1;
          sleepWait(tok, 1000, count);
        })();
      });
    }
    sleepState.skip = function () { if (speech()) speech().stop(); tok = ++sleepState.token; sleepState.idx += 1; step(); };
    step();
  }

  // ② 들으며 잠들기
  function startNight() {
    var qids = sleepQids();
    if (!qids.length) return;
    stopAll();
    sleepState.phase = 'night';
    sleepState.idx = 0;
    sleepState.cycle = 0;
    sleepState.startAt = Date.now();
    sleepState.endAt = Date.now() + sleepState.minutes * 60000;
    var tok = ++sleepState.token;
    store.sleep = { date: todayStr(), qids: qids.slice() };
    save(); markStudied();
    showSleepOverlay();
    requestWake();
    function vol() {
      var total = sleepState.endAt - sleepState.startAt;
      var left = sleepState.endAt - Date.now();
      var fadeZone = total / 3;
      var f = left >= fadeZone ? 1 : Math.max(0.15, left / fadeZone);
      return Math.max(0.05, sleepState.volume * f);
    }
    function rate() { return Date.now() - sleepState.startAt > (sleepState.endAt - sleepState.startAt) / 2 ? 0.7 : 0.8; }
    function step() {
      if (Date.now() >= sleepState.endAt) { finishSleepPhase('night'); return; }
      var x = findQ(qids[sleepState.idx % qids.length]);
      updateOverlay(x);
      sleepSay(tok, x.evaQuestion, { rate: rate(), volume: vol() }, function () {
        sleepWait(tok, 2000, function () {
          sleepSay(tok, answerText(x), { rate: rate(), volume: vol() }, function () {
            sleepState.idx += 1;
            if (sleepState.idx % qids.length === 0) sleepState.cycle += 1;
            // 문항 사이 쉬는 시간은 갈수록 길게 (잠드는 데 방해되지 않게)
            sleepWait(tok, 6000 + Math.min(20000, sleepState.cycle * 4000), step);
          });
        });
      });
    }
    sleepState.ticker = global.setInterval(function () { updateOverlay(); if (Date.now() >= sleepState.endAt && sleepState.phase === 'night') finishSleepPhase('night'); }, 15000);
    step();
  }

  function finishSleepPhase(kind) {
    var wasNight = sleepState.phase === 'night';
    sleepState.token += 1;
    sleepState.phase = 'idle';
    if (speech()) speech().stop();
    if (sleepState.ticker) { global.clearInterval(sleepState.ticker); sleepState.ticker = null; }
    releaseWake();
    hideSleepOverlay();
    if (kind === 'recall') toast('👍 꺼내 말하기 끝! 이제 누워서 🌙 잠들기 시작을 누르세요.');
    else if (wasNight && kind === 'night') toast('🌙 잘 자요. 아침에 확인 테스트가 기다려요.');
    if (app() && app().getActiveTab() === 'speak') renderSpeak();
  }
  function stopSleep() { if (sleepState.phase !== 'idle') finishSleepPhase('stop'); }

  function requestWake() {
    try {
      if (global.navigator.wakeLock && global.navigator.wakeLock.request) {
        global.navigator.wakeLock.request('screen').then(function (w) { sleepState.wake = w; }).catch(function () { /* ignore */ });
      }
    } catch (e) { /* ignore */ }
  }
  function releaseWake() {
    try { if (sleepState.wake) sleepState.wake.release(); } catch (e) { /* ignore */ }
    sleepState.wake = null;
  }

  function showSleepOverlay() {
    hideSleepOverlay();
    var o = doc.createElement('div');
    o.id = 'kx-sleep-overlay';
    o.className = 'kx-sleep-overlay';
    o.innerHTML = '<div class="kx-sleep-ov-inner"><div class="kx-sleep-moon">🌙</div><div id="kx-sleep-ov-left"></div><div id="kx-sleep-ov-q" class="kx-sleep-ov-q"></div>' +
      '<button type="button" class="kx-sleep-ov-stop" data-sleep="stop">■ 끝내기</button><div class="kx-sleep-ov-tip">화면을 누르면 잠깐 밝아져요</div></div>';
    o.addEventListener('click', function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute('data-sleep') === 'stop') { stopSleep(); return; }
      o.classList.add('is-awake');
      global.clearTimeout(o._t);
      o._t = global.setTimeout(function () { o.classList.remove('is-awake'); }, 4000);
    });
    doc.body.appendChild(o);
    updateOverlay();
  }
  function updateOverlay(x) {
    var l = doc.getElementById('kx-sleep-ov-left');
    if (l) l.textContent = '남은 시간 ' + fmtMin(sleepState.endAt - Date.now());
    var qEl = doc.getElementById('kx-sleep-ov-q');
    if (qEl && x) qEl.textContent = x.topic + ' · ' + x.questionTypeLabel;
  }
  function hideSleepOverlay() { var o = doc.getElementById('kx-sleep-overlay'); if (o && o.parentNode) o.parentNode.removeChild(o); }

  // ================================================================== 단계별 마스터
  var STAGES = [
    { n: 1, title: '문장 따라 하기', short: '문장', show: 'full', unit: 'sentence', pass: 70, desc: '한 문장씩 듣고, 글자를 보면서 그대로 따라 말해 녹음합니다.' },
    { n: 2, title: '묶음 말하기', short: '묶음', show: 'full', unit: 'chunk', pass: 70, desc: '2~3문장을 한 번에 이어서 말합니다. 문장 사이를 끊지 않는 연습입니다.' },
    { n: 3, title: '첫 글자 힌트', short: '첫 글자', show: 'initials', unit: 'chunk', pass: 60, desc: '단어의 첫 글자만 보고 묶음을 말합니다. 여기서부터 진짜 암기입니다.' },
    { n: 4, title: '키워드만 보고', short: '키워드', show: 'keywords', unit: 'all', pass: 60, desc: '문장마다 키워드 하나만 보고 답변 전체를 이어서 말합니다.' },
    { n: 5, title: '실전 (텍스트 없음)', short: '실전', show: 'none', unit: 'all', pass: 50, desc: '실제 시험처럼 질문만 듣고 아무것도 보지 않고 답변 전체를 말합니다.' }
  ];

  function stepProg(qid) {
    var sp = store.steps[qid];
    if (!sp) { sp = { passed: {}, unit: {}, lastFull: null }; store.steps[qid] = sp; }
    if (!sp.passed) sp.passed = {};
    if (!sp.unit) sp.unit = {};
    return sp;
  }
  function firstOpenStage(qid) {
    var sp = store.steps[qid];
    if (!sp || !sp.passed) return 1;
    for (var i = 1; i <= 5; i++) if (!sp.passed[i]) return i;
    return 5;
  }
  function stagesPassed(qid) {
    var sp = store.steps[qid];
    if (!sp || !sp.passed) return 0;
    var n = 0;
    for (var i = 1; i <= 5; i++) if (sp.passed[i]) n += 1;
    return n;
  }
  function currentStage(qid) { return speakState.stepStage || firstOpenStage(qid); }

  function chunkSentences(list) {
    var out = [];
    var buf = [];
    var words = 0;
    list.forEach(function (sent) {
      var w = sent.split(/\s+/).length;
      if (buf.length && (buf.length >= 3 || words + w > 38 || (buf.length >= 2 && words >= 22))) {
        out.push(buf.join(' '));
        buf = []; words = 0;
      }
      buf.push(sent); words += w;
    });
    if (buf.length) out.push(buf.join(' '));
    return out;
  }
  function stageUnits(q, stage) {
    var full = answerText(q);
    var sents = sentencesOf(q);
    var st = STAGES[stage - 1];
    if (st.unit === 'sentence') return sents;
    if (st.unit === 'chunk') return chunkSentences(sents);
    return [full];
  }

  function initialsHint(text) {
    return text.split(/(\s+)/).map(function (tok) {
      var m = tok.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z']*)(.*)$/);
      if (!m) return esc(tok);
      var w = m[2];
      var hidden = w.length <= 1 ? w : w.charAt(0) + w.slice(1).replace(/[A-Za-z]/g, '_');
      return esc(m[1]) + '<span class="kx-hint-word">' + esc(hidden) + '</span>' + esc(m[3]);
    }).join('');
  }
  function keywordHint(q) {
    var vocab = (q.keyVocab || []).map(function (v) { return String(v.word || '').toLowerCase(); });
    return '<ol class="kx-kw-list">' + sentencesOf(q).map(function (sent) {
      var words = sent.replace(/[^A-Za-z' ]/g, ' ').split(/\s+/).filter(Boolean);
      var first = words.slice(0, 2).join(' ');
      var key = '';
      for (var i = 0; i < vocab.length && !key; i++) {
        if (vocab[i] && sent.toLowerCase().indexOf(vocab[i].split(' / ')[0]) !== -1) key = vocab[i].split(' / ')[0];
      }
      if (!key) {
        var cand = words.slice(2).filter(function (w) { return w.length >= 5 && STOP.indexOf(w.toLowerCase()) === -1; });
        cand.sort(function (a, b) { return b.length - a.length; });
        key = cand[0] || '';
      }
      return '<li><span class="kx-kw-first">' + esc(first) + ' …</span>' + (key ? ' <span class="kx-kw-key">' + esc(key) + '</span>' : '') + '</li>';
    }).join('') + '</ol>';
  }

  // ---- 단어 비교 (LCS)
  var CONTRACTIONS = {
    "i'm": 'i am', "it's": 'it is', "that's": 'that is', "there's": 'there is', "what's": 'what is', "he's": 'he is', "she's": 'she is',
    "i've": 'i have', "we've": 'we have', "you've": 'you have', "i'd": 'i would', "i'll": 'i will', "we'll": 'we will', "you'll": 'you will',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not', "couldn't": 'could not',
    "won't": 'will not', "wouldn't": 'would not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
    "we're": 'we are', "you're": 'you are', "they're": 'they are', "let's": 'let us', "gonna": 'going to', "wanna": 'want to', "ok": 'okay'
  };
  function normTokens(word) {
    var w = String(word).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']/g, '');
    w = w.replace(/^'+|'+$/g, '');
    if (!w) return [];
    if (CONTRACTIONS[w]) return CONTRACTIONS[w].split(' ');
    return [w];
  }
  // 음성 인식이 자주 잘못 받아 적는 이름·단어는 같은 말로 인정한다 (예: Eva → Iva, Ava, Ever)
  var SOUND_ALIKE = {
    eva: ['iva', 'ava', 'ever', 'eve', 'evah', 'ebba', 'eba', 'ivah', 'ayva', 'evas', 'either', 'ivan'],
    okay: ['ok'],
    gonna: ['going'],
    wanna: ['want'],
    cafe: ['café', 'cafes', 'caffe'],
    hi: ['hey', 'high'],
    yeah: ['yes', 'ya']
  };
  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev.push(j);
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
      prev = cur;
    }
    return prev[b.length];
  }
  function sameWord(m, sp) {
    if (m === sp) return true;
    if (SOUND_ALIKE[m] && SOUND_ALIKE[m].indexOf(sp) >= 0) return true;
    // 긴 단어는 한 글자 정도 틀리게 받아 적어도 인정 (발음 차이·인식 오류)
    return m.length >= 5 && sp.length >= 4 && editDistance(m, sp) <= 1;
  }

  function compareSpeech(modelText, spokenText) {
    var displayWords = modelText.split(/\s+/).filter(Boolean);
    var model = [];
    var owner = [];
    displayWords.forEach(function (dw, di) {
      normTokens(dw).forEach(function (t) { model.push(t); owner.push(di); });
    });
    var spoken = [];
    String(spokenText || '').split(/\s+/).forEach(function (w) { spoken = spoken.concat(normTokens(w)); });
    var n = model.length;
    var m = spoken.length;
    var dp = [];
    for (var i = 0; i <= n; i++) { dp.push(new Array(m + 1).fill(0)); }
    for (var a = n - 1; a >= 0; a--) {
      for (var b = m - 1; b >= 0; b--) {
        dp[a][b] = sameWord(model[a], spoken[b]) ? dp[a + 1][b + 1] + 1 : Math.max(dp[a + 1][b], dp[a][b + 1]);
      }
    }
    var hit = new Array(n).fill(false);
    var x = 0;
    var y = 0;
    while (x < n && y < m) {
      if (sameWord(model[x], spoken[y])) { hit[x] = true; x++; y++; }
      else if (dp[x + 1][y] >= dp[x][y + 1]) x++;
      else y++;
    }
    var wordHit = displayWords.map(function () { return true; });
    var hasTok = displayWords.map(function () { return false; });
    owner.forEach(function (di, k) { hasTok[di] = true; if (!hit[k]) wordHit[di] = false; });
    var matched = hit.filter(Boolean).length;
    return {
      pct: n ? Math.round(matched / n * 100) : 0,
      html: displayWords.map(function (dw, di) {
        if (!hasTok[di]) return esc(dw);
        if (wordHit[di]) return '<span class="kx-w-ok">' + esc(dw) + '</span>';
        return '<span class="kx-w-miss" data-kx="say-word" data-w="' + esc(dw) + '" title="눌러서 발음 듣기">' + esc(dw) + '</span>';
      }).join(' '),
      missed: displayWords.filter(function (dw, di) { return hasTok[di] && !wordHit[di]; }).length
    };
  }

  function evaluateStep(q, srUsed) {
    var stage = currentStage(q.id);
    var st = STAGES[stage - 1];
    var units = stageUnits(q, stage);
    var sp = stepProg(q.id);
    var idx = Math.min(sp.unit[stage] || 0, units.length - 1);
    if (speakState.viewIdx !== null && speakState.viewIdx < idx) idx = speakState.viewIdx;
    var isOld = idx < (sp.unit[stage] || 0);
    var unitText = units[idx];
    var res = { qid: q.id, stage: stage, idx: idx, isOld: isOld, seconds: speakState.recSeconds, srUsed: srUsed, transcript: speakState.transcript };
    if (srUsed && !speakState.transcript) res.emptyReason = emptyReason();
    if (srUsed) {
      var cmp = compareSpeech(unitText, speakState.transcript);
      res.pct = cmp.pct;
      res.diffHtml = cmp.html;
      res.missed = cmp.missed;
    }
    var minSec = 0;
    if (stage === 5) {
      var tgt = (data().profileOptions && data().profileOptions.target) || [];
      var prof = app().getProfile();
      tgt.forEach(function (t) { if (t.id === prof.target) minSec = t.minSeconds; });
      if (!minSec) minSec = 40;
      res.minSec = minSec;
    }
    var timeOk = stage !== 5 || res.seconds >= minSec;
    res.passed = srUsed ? (res.pct >= st.pass && timeOk) : false;
    if (stage === 5 && srUsed) res.feedback = analyzeAnswer(q, speakState.transcript, res.seconds, true).feedback;
    if (res.passed && !isOld) {
      completeUnit(q, stage, units.length, false);
      speakState.stepStage = stage; // 결과와 '다음 단계' 버튼을 보여주기 위해 현재 단계에 머문다
    }
    speakState.stepResult = res;
    store.records.push({ date: todayStr(), qid: q.id, seconds: res.seconds, words: srUsed ? (speakState.transcript.match(/[A-Za-z']+/g) || []).length : null, stage: stage });
    if (store.records.length > 60) store.records = store.records.slice(-60);
  }

  // 유닛 통과 처리. 마지막 유닛이면 단계 통과
  function completeUnit(q, stage, unitCount, manual) {
    var sp = stepProg(q.id);
    var done = Math.min((sp.unit[stage] || 0) + 1, unitCount);
    sp.unit[stage] = done;
    if (done >= unitCount && !sp.passed[stage]) {
      sp.passed[stage] = true;
      if (stage === 5) {
        sp.lastFull = todayStr();
        if (!isMastered(q.id)) app().toggleMastered(q.id);
        toast('🏆 5단계 실전 통과! 이 문항은 암기 완료입니다.' + (manual ? ' (직접 통과)' : ''));
      } else {
        toast('🎉 ' + stage + '단계 통과! 다음은 ' + (stage + 1) + '단계 [' + STAGES[stage].title + ']입니다.');
      }
      return true;
    }
    if (stage === 5 && done >= unitCount) sp.lastFull = todayStr();
    return false;
  }

  function wordSpans(text) {
    return text.split(/(\s+)/).map(function (tok) {
      if (!/[A-Za-z]/.test(tok)) return esc(tok);
      return '<span class="kx-word" data-kx="say-word" data-w="' + esc(tok) + '">' + esc(tok) + '</span>';
    }).join('');
  }
  function listenKey(qid, stage, idx) { return qid + '|' + stage + '|' + idx + '|' + currentLevel(); }

  function renderSteps(q) {
    var stage = currentStage(q.id);
    var st = STAGES[stage - 1];
    var sp = stepProg(q.id);
    var units = stageUnits(q, stage);
    var unitIdx = Math.min(sp.unit[stage] || 0, units.length);
    var viewing = speakState.viewIdx !== null && speakState.viewIdx < Math.min(unitIdx, units.length) ? speakState.viewIdx : null;
    var stageDone = !!sp.passed[stage] && unitIdx >= units.length && viewing === null;
    var recording = !!speakState.recorder;
    var stopping = recording && speakState.recorder.state === 'stopping';
    var res = speakState.stepResult && speakState.stepResult.qid === q.id && speakState.stepResult.stage === stage ? speakState.stepResult : null;
    var showIdx = res ? res.idx : viewing !== null ? viewing : Math.min(unitIdx, units.length - 1);
    var maxIdx = Math.min(unitIdx, units.length - 1); // 여기까지 이동 가능 (아직 안 한 부분은 잠김)
    var unitText = units[showIdx];
    var srOk = store.recOpts.sr && hasSR();
    var reviewDue = sp.lastFull && sp.lastFull !== todayStr();

    var chips = STAGES.map(function (s) {
      var cls = s.n === stage ? ' is-active' : '';
      var mark = sp.passed[s.n] ? '✔' : s.n;
      return '<button type="button" class="kx-stage' + cls + (sp.passed[s.n] ? ' is-passed' : '') + '" data-kx="step-stage" data-stage="' + s.n + '"><span class="kx-stage-num">' + mark + '</span><span class="kx-stage-name">' + esc(s.short) + '</span></button>';
    }).join('<span class="kx-stage-line"></span>');

    var prompt;
    if (stageDone && !res) {
      prompt = '<div class="kx-stage-clear">✅ ' + stage + '단계를 통과했습니다.' + (stage < 5 ? ' 다음 단계로 넘어가세요.' : ' 이 문항은 실전 준비 완료! 다른 날 한 번 더 5단계로 복습하면 오래 기억됩니다.') + '</div>';
    } else if (st.show === 'full') {
      prompt = '<div class="kx-step-text">' + wordSpans(unitText) + '</div><div class="kx-small kx-muted kx-word-tip">👆 어려운 단어를 누르면 그 단어만 천천히 들려줘요</div>';
    } else if (st.show === 'initials') {
      prompt = '<div class="kx-step-text kx-step-hint">' + initialsHint(unitText) + '</div>';
    } else if (st.show === 'keywords') {
      prompt = '<div class="kx-step-text kx-step-kw">' + keywordHint(q) + '</div>';
    } else {
      prompt = '<div class="kx-step-text kx-step-none">🎧 화면에 답변이 없습니다. <b>질문을 듣고</b> 외운 답변을 처음부터 끝까지 말하세요.<br><small>시작 멘트 → 본론 → 감정 한 줄 → 마무리 멘트</small></div>';
    }

    // 1~3단계는 원어민 발음을 한 번 듣고 나서 따라 말하기
    var ttsOk = !!(speech() && speech().isSupported());
    var listened = !!speakState.listened[listenKey(q.id, stage, showIdx)];
    var needListen = stage <= 3 && ttsOk && !listened && !res;
    var listenBtn = stage === 5
      ? '<button type="button" class="btn" data-kx="say-question"' + (recording ? ' disabled' : '') + '>🔊 질문 듣기</button>'
      : '<button type="button" class="btn' + (needListen ? ' btn-primary' : '') + '" data-kx="step-listen" data-idx="' + showIdx + '"' + (recording ? ' disabled' : '') + '>🔊 ' + (stage === 4 ? '모범답안 듣기' : '원어민 발음 듣기') + '</button>' +
        '<button type="button" class="btn" data-kx="step-listen-slow" data-idx="' + showIdx + '"' + (recording ? ' disabled' : '') + '>🐢 천천히</button>';

    var recBtn = stopping
      ? '<button type="button" class="btn kx-rec-btn kx-rec-big" disabled>⏳ 채점 중…</button>'
      : recording
        ? '<button type="button" class="btn kx-rec-btn kx-rec-big is-recording" data-kx="rec-stop">■ 다 말했어요 <span id="kx-rec-time">' + speakState.recSeconds + '초</span></button>'
        : '<button type="button" class="btn kx-rec-btn kx-rec-big' + (needListen ? ' is-waiting' : '') + '" data-kx="step-rec"' + (needListen || ttsBusy ? ' disabled' : '') + '>● ' + (res ? '다시 녹음' : '따라 말하기 (녹음)') + '</button>';
    var flowHint = stage <= 3 && !recording && !res
      ? '<div class="kx-flow"><span class="' + (listened ? 'is-done' : 'is-now') + '">① 원어민 발음 듣기</span><span class="kx-flow-arrow">→</span><span class="' + (listened ? 'is-now' : '') + '">② 듣고 따라 말하기 (녹음)</span></div>'
      : '';

    var resultHtml = '';
    if (res && !recording) {
      var verdict;
      if (res.srUsed && !res.transcript) {
        verdict = '<div class="kx-quiz-explain ng">🎤 인식된 말이 없어요. 아래 이유를 확인하고 다시 녹음해 보세요.</div>';
      } else if (!res.srUsed) {
        verdict = '<div class="kx-quiz-explain ng">자동 채점을 사용할 수 없어 녹음만 했습니다. 다시 들어보고 잘 말했다면 <b>직접 통과</b>를 누르세요.</div>';
      } else if (res.passed) {
        verdict = '<div class="kx-quiz-explain ok">⭕ 통과! 일치율 ' + res.pct + '%' + (res.stage === 5 ? ' · ' + res.seconds + '초' : '') + '</div>';
      } else {
        var why = res.pct < st.pass ? '일치율 ' + res.pct + '% (통과 기준 ' + st.pass + '%)' : '';
        if (res.stage === 5 && res.seconds < res.minSec) why += (why ? ' · ' : '') + '답변 ' + res.seconds + '초 (목표 ' + res.minSec + '초 이상)';
        var tip = res.pct < st.pass ? '빨간 단어를 소리 내어 읽고 다시 해보세요.' : '내용은 좋아요! 이유(because) 한 문장과 감정·마무리 멘트를 더해 조금 더 길게 말해보세요.';
        verdict = '<div class="kx-quiz-explain ng">아직이에요 — ' + why + '. ' + tip + '</div>';
      }
      var emptyHtml = res.srUsed && !res.transcript ? '<div class="kx-warn">🔎 ' + esc(res.emptyReason || '') + '</div>' : '';
      resultHtml = '' +
        '<div class="kx-step-result">' + verdict + emptyHtml +
          (res.srUsed && res.diffHtml && res.transcript ? '<div class="kx-diff"><div class="kx-small kx-muted">모범 답안 대비 (초록: 말함 · 빨강: 빠뜨림 — 빨간 단어를 누르면 발음을 들려줘요)</div>' + res.diffHtml + '</div>' : '') +
          (res.srUsed && res.transcript ? '<div class="kx-transcript"><strong>🎤 인식된 내 말:</strong> ' + esc(res.transcript) + '</div>' : '') +
          (speakState.audioUrl ? '<div class="kx-playback"><div class="kx-small"><strong>▶ 내 목소리</strong></div><audio id="kx-my-audio" controls src="' + speakState.audioUrl + '"></audio>' +
            (res.stage <= 4 ? '<button type="button" class="btn btn-sm" data-kx="compare" data-idx="' + res.idx + '">🎧 원어민 → 내 목소리 이어 듣기</button>' : '') + '</div>' : '') +
          (res.feedback ? '<ul class="kx-feedback">' + res.feedback.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' : '') +
          '<div class="kx-shadow-controls">' +
            (res.isOld
              ? (res.idx < maxIdx ? '<button type="button" class="btn btn-primary" data-kx="unit-go" data-idx="' + (res.idx + 1) + '">다음 부분 ▶</button>' : '') +
                '<button type="button" class="btn" data-kx="unit-resume">' + (unitIdx >= units.length ? '단계 완료 화면으로' : '하던 부분으로 돌아가기') + '</button>'
              : res.passed
              ? (unitIdx < units.length ? '<button type="button" class="btn btn-primary" data-kx="step-next">다음 부분 ▶</button>' : (stage < 5 ? '<button type="button" class="btn btn-primary" data-kx="step-goto" data-stage="' + (stage + 1) + '">' + (stage + 1) + '단계로 ▶</button>' : ''))
              : '<button type="button" class="btn" data-kx="step-self">✅ 직접 통과</button>') +
          '</div>' +
        '</div>';
    }

    var unitLabel = st.unit === 'all' ? '답변 전체' : (st.unit === 'sentence' ? '문장 ' : '묶음 ') + Math.min(showIdx + 1, units.length) + ' / ' + units.length;
    var unitPct = Math.round(Math.min(unitIdx, units.length) / units.length * 100);

    return '' +
      '<div class="card kx-steps">' +
        '<div class="card-title"><span>🪜 단계별 마스터</span><span class="badge ' + (stagesPassed(q.id) === 5 ? 'badge-success' : 'badge-neutral') + '">' + stagesPassed(q.id) + '/5 단계 통과</span></div>' +
        (reviewDue ? '<div class="kx-review">🔁 복습할 때예요! 이전에 외운 문항입니다. 5단계(실전)로 한 번 더 말해보세요. <button type="button" class="btn btn-sm" data-kx="step-goto" data-stage="5">5단계로</button></div>' : '') +
        '<div class="kx-stages">' + chips + '</div>' +
        '<div class="kx-stage-nav">' +
          '<button type="button" class="btn btn-sm" data-kx="step-goto" data-stage="' + (stage - 1) + '"' + (stage <= 1 || recording ? ' disabled' : '') + '>◀ 이전 단계</button>' +
          '<span class="kx-small kx-muted">단계 번호를 눌러도 이동할 수 있어요</span>' +
          '<button type="button" class="btn btn-sm" data-kx="step-goto" data-stage="' + (stage + 1) + '"' + (stage >= 5 || recording ? ' disabled' : '') + '>다음 단계 ▶</button>' +
        '</div>' +
        '<div class="kx-stage-desc"><strong>' + stage + '단계 · ' + esc(st.title) + '</strong> — ' + esc(st.desc) + ' <span class="kx-muted kx-small">(통과: 일치율 ' + st.pass + '% 이상' + (stage === 5 ? ' + 목표 시간' : '') + ')</span></div>' +
        '<div class="kx-unit-head"><span>' + unitLabel + '</span><div class="kx-unit-bar"><div style="width:' + unitPct + '%"></div></div></div>' +
        (units.length > 1 && !(stageDone && !res) ? '<div class="kx-unit-nav">' +
          '<button type="button" class="btn btn-sm" data-kx="unit-go" data-idx="' + (showIdx - 1) + '"' + (showIdx <= 0 || recording ? ' disabled' : '') + '>◀ 이전</button>' +
          '<div class="kx-unit-dots">' + units.map(function (u, i) {
            var cls = i === showIdx ? ' is-current' : i < unitIdx ? ' is-done' : ' is-locked';
            return '<button type="button" class="kx-unit-dot' + cls + '" data-kx="unit-go" data-idx="' + i + '"' + (i > maxIdx || recording ? ' disabled' : '') + ' aria-label="' + (st.unit === 'sentence' ? '문장 ' : '묶음 ') + (i + 1) + '">' + (i + 1) + '</button>';
          }).join('') + '</div>' +
          '<button type="button" class="btn btn-sm" data-kx="unit-go" data-idx="' + (showIdx + 1) + '"' + (showIdx >= maxIdx || recording ? ' disabled' : '') + '>다음 ▶</button>' +
        '</div>' : '') +
        (showIdx < unitIdx && !(stageDone && !res) ? '<div class="kx-review-note">↩️ 이미 통과한 부분을 다시 연습 중이에요. 진도는 그대로 유지돼요.</div>' : '') +
        prompt +
        (stageDone && !res ? (stage < 5 ? '<div class="kx-shadow-controls"><button type="button" class="btn btn-primary" data-kx="step-goto" data-stage="' + (stage + 1) + '">' + (stage + 1) + '단계로 ▶</button>' + (units.length > 1 ? '<button type="button" class="btn" data-kx="unit-go" data-idx="0">↩️ 문장 다시 보기</button>' : '') + '<button type="button" class="btn" data-kx="step-redo">이 단계 처음부터 다시</button></div>' : '<div class="kx-shadow-controls"><button type="button" class="btn" data-kx="step-goto" data-stage="4">◀ 4단계로</button><button type="button" class="btn" data-kx="step-redo">5단계 다시 하기 (복습)</button></div>') :
          flowHint + '<div class="kx-shadow-controls">' + listenBtn + recBtn + '</div>') +
        '<div class="kx-tts-status" id="kx-tts-status"></div>' +
        (recording ? '<div class="kx-rec-live">' + '<div class="kx-mic-status" id="kx-mic-status">' + (stopping ? '⏳ 마지막 말까지 받아 적는 중…' : speakState.srHeard ? '🗣️ 말소리가 들려요' : '🎤 마이크 준비 중…') + '</div>' + (stage === 5 ? '<div class="kx-rec-bar"><div class="kx-rec-fill" id="kx-rec-fill" style="width:0%"></div></div>' : '') +
          '<div class="kx-transcript" id="kx-transcript">' + esc(speakState.transcript) + ' <span class="kx-interim">' + esc(speakState.interim) + '</span></div>' +
          (srOk ? '' : '<div class="kx-small kx-muted">자동 채점 꺼짐 — 녹음만 진행 중</div>') + '</div>' : '') +
        resultHtml +
        micHelpHtml() + recOptionsHtml() +
      '</div>';
  }

  function recOptionsHtml() {
    var ua = (global.navigator && global.navigator.userAgent) || '';
    var android = /Android/i.test(ua);
    return '' +
      '<details class="kx-recopts"' + (speakState.srError ? ' open' : '') + '><summary>⚙️ 녹음·채점 설정' + (hasSR() ? '' : ' (이 브라우저는 자동 채점 미지원)') + '</summary>' +
        '<label class="kx-check"><input type="checkbox" data-kx="opt-sr"' + (store.recOpts.sr ? ' checked' : '') + (hasSR() ? '' : ' disabled') + ' /> <span><b>자동 채점</b> (말한 내용을 글자로 바꿔 일치율 계산 · 인터넷 필요)</span></label>' +
        '<label class="kx-check"><input type="checkbox" data-kx="opt-audio"' + (store.recOpts.audio ? ' checked' : '') + (canRecordAudio() ? '' : ' disabled') + ' /> <span><b>내 목소리 녹음</b> (나중에 다시 듣기 · 켜면 휴대폰에서 권한 창이 한 번 더 뜨거나 채점이 멈출 수 있어요)</span></label>' +
        (speakState.srError && speakState.srError !== 'not-allowed' && speakState.srError !== 'service-not-allowed' ? '<div class="kx-warn">음성 인식이 마이크를 쓰지 못했습니다 (' + esc(speakState.srError) + '). 휴대폰에서는 녹음과 자동 채점이 마이크를 동시에 못 쓰는 경우가 있어요. <b>내 목소리 녹음</b>을 끄고 다시 해보세요.</div>' : '') +
        (android ? '<p class="kx-small kx-muted">안드로이드 팁: 채점이 계속 안 되면 \'내 목소리 녹음\'을 끄세요. 채점만으로도 단계 진행이 됩니다.</p>' : '') +
      '</details>';
  }

  function sentencesOf(q) { return speech() ? speech().splitSentences(answerText(q)) : []; }

  function highlightSentence(i) {
    speakState.current = i;
    var items = doc.querySelectorAll('#panel-speak .kx-sentence');
    for (var k = 0; k < items.length; k++) items[k].classList.toggle('is-current', k === i);
    if (items[i] && items[i].scrollIntoView) items[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function setShadowStatus(html) {
    var el = doc.getElementById('kx-shadow-status');
    if (el) el.innerHTML = html;
  }

  function runAutoShadow() {
    var q = currentQuestion();
    var list = sentencesOf(q);
    var token = ++runToken;
    speakState.autoRunning = true;
    renderSpeak();
    markStudied();
    function step(i) {
      if (token !== runToken) return;
      if (i >= list.length) {
        speakState.autoRunning = false;
        speakState.current = -1;
        renderSpeak();
        toast('쉐도잉 1회 완료! 블라인드 모드로 한 번 더 해보세요.');
        return;
      }
      highlightSentence(i);
      setShadowStatus('🔊 듣기 (' + (i + 1) + '/' + list.length + ')');
      speech().speak(list[i], {
        rate: speakState.rate,
        onEnd: function () {
          if (token !== runToken) return;
          var words = list[i].split(/\s+/).length;
          var gapMs = Math.max(1800, words * 520 / speakState.rate * speakState.gapFactor);
          var remain = Math.ceil(gapMs / 1000);
          setShadowStatus('🗣️ <strong>지금 따라 말하세요!</strong> ' + remain + '초');
          var iv = global.setInterval(function () {
            if (token !== runToken) { global.clearInterval(iv); return; }
            remain -= 1;
            if (remain > 0) setShadowStatus('🗣️ <strong>지금 따라 말하세요!</strong> ' + remain + '초');
          }, 1000);
          global.setTimeout(function () { global.clearInterval(iv); step(i + 1); }, gapMs);
        },
        onError: function (_, msg) { if (msg) toast(msg); speakState.autoRunning = false; }
      });
    }
    step(0);
  }

  function sayRepeat(text, times) {
    var token = ++runToken;
    var n = 0;
    function go() {
      if (token !== runToken || n >= times) return;
      n += 1;
      speech().speak(text, { rate: speakState.rate, onEnd: function () { global.setTimeout(go, 1500); } });
    }
    go();
  }

  // ---- recording
  function hasSR() { return !!(global.SpeechRecognition || global.webkitSpeechRecognition); }
  function canRecordAudio() { return !!(global.navigator && global.navigator.mediaDevices && global.navigator.mediaDevices.getUserMedia && global.MediaRecorder); }

  // ===== 마이크 권한 관리 =====
  // 한 번 받은 마이크를 잠시 재사용해서, 녹음할 때마다 권한 창이 뜨지 않게 한다
  var micStream = null;
  var micReleaseTimer = null;
  function getMic() {
    if (micReleaseTimer) { global.clearTimeout(micReleaseTimer); micReleaseTimer = null; }
    if (micStream && micStream.getAudioTracks().some(function (t) { return t.readyState === 'live'; })) return Promise.resolve(micStream);
    return global.navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) { micStream = st; speakState.micPerm = 'granted'; return st; });
  }
  function releaseMicLater(ms) {
    if (micReleaseTimer) global.clearTimeout(micReleaseTimer);
    micReleaseTimer = global.setTimeout(releaseMicNow, ms === undefined ? 90000 : ms);
  }
  function releaseMicNow() {
    if (micReleaseTimer) { global.clearTimeout(micReleaseTimer); micReleaseTimer = null; }
    if (micStream) { micStream.getTracks().forEach(function (t) { t.stop(); }); micStream = null; }
  }
  // 브라우저가 기억하는 마이크 권한 상태 (granted / prompt / denied)
  function watchMicPermission() {
    if (isArtifact()) return; // 받아쓰기 권한은 Claude가 직접 묻는다
    try {
      if (!global.navigator.permissions || !global.navigator.permissions.query) return;
      global.navigator.permissions.query({ name: 'microphone' }).then(function (ps) {
        speakState.micPerm = ps.state;
        ps.onchange = function () {
          speakState.micPerm = ps.state;
          if (ps.state === 'granted') { speakState.micBlocked = false; if (speakState.srError === 'not-allowed') speakState.srError = ''; }
          if (app() && app().getActiveTab() === 'speak' && !speakState.recorder) renderSpeak();
        };
      }).catch(function () { /* 일부 브라우저 미지원 */ });
    } catch (e) { /* ignore */ }
  }
  function openedAsFile() {
    var pr = (global.location && global.location.protocol) || '';
    return pr === 'file:' || pr === 'content:';
  }
  function micHelpHtml() {
    var ua = (global.navigator && global.navigator.userAgent) || '';
    var ios = /iPhone|iPad|iPod/i.test(ua);
    var blocked = speakState.micBlocked || speakState.micPerm === 'denied' || speakState.srError === 'not-allowed' || speakState.srError === 'service-not-allowed';
    var html = '';
    if (blocked && isArtifact()) {
      return '<div class="kx-mic-help is-blocked"><strong>🎤 받아쓰기(마이크)를 쓸 수 없어요</strong>' +
        '<p>Claude가 마이크 사용을 물었을 때 거절했거나, 지금 쓰는 곳에서 받아쓰기를 지원하지 않아요.</p>' +
        '<ol><li>휴대폰은 <b>Claude 앱이 아니라 Chrome 브라우저</b>에서 claude.ai에 로그인해 이 페이지를 여세요.</li><li>녹음 버튼을 다시 누르고, 마이크를 물으면 <b>허용</b>을 누르세요.</li></ol></div>';
    }
    if (blocked) {
      html += '<div class="kx-mic-help is-blocked"><strong>🎤 마이크가 막혀 있어요</strong>' +
        '<p>허용 창을 한 번 놓치거나 \'허용 안 함\'을 누르면 브라우저가 그 결정을 기억해서, 앱이 다시 물어볼 수 없어요. 아래처럼 직접 풀어 주세요.</p>' +
        (ios
          ? '<ol><li>Safari 주소창 왼쪽의 <b>가가(aA)</b> 버튼 → <b>웹 사이트 설정</b></li><li><b>마이크</b> → <b>허용</b></li><li>아래 <b>새로고침</b> 버튼 누르기</li></ol><p class="kx-small">홈 화면 앱으로 쓰는 중이면: 설정 앱 → Safari → 마이크 → <b>허용</b></p>'
          : '<ol><li>주소창 왼쪽의 <b>자물쇠(🔒) / ⓘ</b> 버튼 → <b>권한</b>(또는 사이트 설정)</li><li><b>마이크</b> → <b>허용</b></li><li>아래 <b>새로고침</b> 버튼 누르기</li></ol>') +
        '<p class="kx-small">⚠️ 권한을 다시 허용해도 <b>새로고침을 해야</b> 음성 인식이 다시 동작해요.</p>' +
        '<button type="button" class="btn btn-primary btn-sm" data-kx="reload">🔄 새로고침</button></div>';
    }
    if (isArtifact()) return html;
    if (openedAsFile()) {
      html += '<div class="kx-mic-help"><strong>💡 녹음할 때마다 허용 창이 뜨나요?</strong>' +
        '<p>지금은 앱을 <b>파일로 직접</b> 열어서, 브라우저가 마이크 허용을 기억하지 못해요. 그래서 매번 다시 묻습니다.</p>' +
        '<p><b>https:// 인터넷 주소</b>로 열면 <b>처음 한 번만</b> 허용하면 됩니다. 사용법 안내(README)의 \'📱 휴대폰에서 사용하기\'를 참고하세요.</p></div>';
    } else if (!blocked && speakState.micPerm === 'prompt') {
      html += '<div class="kx-mic-help"><strong>💡 처음 한 번만 허용하면 돼요</strong>' +
        '<p>녹음 버튼을 누르면 마이크 허용 창이 떠요. ' + (ios ? '<b>허용</b>' : '<b>"사이트 방문 시 허용"</b>(또는 <b>허용</b>)') + '을 눌러 주세요. ' + (ios ? '' : '"이번만 허용"을 고르면 다음에 또 물어봐요.') + '</p></div>';
    }
    return html;
  }

  var recSession = 0; // 녹음 회차. 이전 회차에서 늦게 도착한 인식 결과는 버린다

  // context: 'record' (녹음 & 발화량) | 'steps' (단계별 마스터)
  function startRecording(context) {
    if (speakState.recorder) return;
    if (speakState.micPerm === 'denied') {
      speakState.micBlocked = true;
      renderSpeak();
      var help = doc.querySelector('#panel-speak .kx-mic-help');
      if (help && help.scrollIntoView) help.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    var useSR = store.recOpts.sr && hasSR();
    var useAudio = store.recOpts.audio && canRecordAudio();
    if (!useSR && !useAudio) {
      toast('이 브라우저에서는 녹음과 음성 인식을 모두 사용할 수 없습니다. 휴대폰은 Chrome(안드로이드) 또는 Safari(아이폰)에서 열어주세요.');
      return;
    }
    // 재생 중이던 원어민 음성을 끄고, 스피커 소리가 마이크에 섞이지 않게 잠깐 쉬었다가 시작
    var wasPlaying = ttsBusy || (Date.now() - ttsEndedAt < 250);
    stopAll();
    var session = ++recSession;
    speakState.recContext = context || 'record';
    speakState.transcript = '';
    speakState.interim = '';
    speakState.srCarry = '';
    speakState.analysis = null;
    speakState.stepResult = null;
    speakState.srError = '';
    speakState.srHeard = false;
    speakState.srStarted = false;
    if (speakState.audioUrl) { try { URL.revokeObjectURL(speakState.audioUrl); } catch (e) { /* ignore */ } speakState.audioUrl = null; }
    speakState.recorder = { pending: true, state: 'recording', useSR: useSR, useAudio: useAudio };
    speakState.recStart = Date.now();
    speakState.recSeconds = 0;
    speakState.recTimer = global.setInterval(tickRecording, 500);
    markStudied();
    renderSpeak();

    function begin() {
      if (session !== recSession || !speakState.recorder) return;
      if (useSR) startRecognition(session);
      if (!useAudio) return;
      getMic().then(function (stream) {
        if (session !== recSession || !speakState.recorder || speakState.recorder.state !== 'recording') {
          releaseMicLater();
          return;
        }
        var chunks = [];
        var rec;
        try { rec = new global.MediaRecorder(stream); } catch (e) {
          releaseMicLater();
          speakState.recorder.useAudio = false;
          return;
        }
        speakState.stream = stream;
        rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
        rec.onstop = function () {
          if (chunks.length && session === recSession) {
            var blob = new Blob(chunks, { type: rec.mimeType || 'audio/mp4' });
            speakState.audioUrl = URL.createObjectURL(blob);
          }
          stopPart(session, 'audio');
        };
        rec.start();
        speakState.recorder.media = rec;
      }).catch(function () {
        if (session !== recSession) return;
        speakState.micBlocked = true;
        abortForPermission();
      });
    }
    // claude.ai 받아쓰기는 버튼을 누른 그 순간에 시작해야 해서 기다리지 않는다
    if (wasPlaying && !isArtifact()) global.setTimeout(begin, 350);
    else begin();
  }

  function tickRecording() {
    speakState.recSeconds = Math.round((Date.now() - speakState.recStart) / 1000);
    var t = doc.getElementById('kx-rec-time');
    if (t) t.textContent = speakState.recSeconds + '초';
    var fill = doc.getElementById('kx-rec-fill');
    if (fill) fill.style.width = Math.min(100, speakState.recSeconds / targetSeconds() * 100) + '%';
    if (speakState.recSeconds >= 180) stopRecording(); // 3분 자동 종료
  }

  function targetSeconds() {
    var target = app() ? app().getProfile().target : 'IM3';
    return target === 'IM2' ? 60 : target === 'IH' ? 90 : 75;
  }

  function setMicStatus(html) {
    var el = doc.getElementById('kx-mic-status');
    if (el) el.innerHTML = html;
  }
  function renderTranscriptLive() {
    var el = doc.getElementById('kx-transcript');
    if (el) el.innerHTML = esc(speakState.transcript) + ' <span class="kx-interim">' + esc(speakState.interim) + '</span>';
  }

  function startRecognition(session) {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) return;
    var r;
    try {
      r = new SR();
      r.lang = 'en-US';
      r.continuous = true;
      r.interimResults = true;
      r.maxAlternatives = 1;
    } catch (e) {
      speakState.srError = 'unsupported';
      return;
    }
    var finalParts = [];
    var carry = speakState.transcript; // 재시작 전까지 인식된 내용
    function alive() { return session === recSession; }
    r.onstart = function () {
      if (!alive()) return;
      speakState.srStarted = true;
      if (!speakState.srHeard) setMicStatus('🎤 듣고 있어요 — 말해 보세요');
    };
    r.onspeechstart = function () {
      if (!alive()) return;
      speakState.srHeard = true;
      setMicStatus('🗣️ 말소리가 들려요');
    };
    r.onresult = function (ev) {
      if (!alive()) return;
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var txt = ev.results[i][0].transcript.trim();
        if (ev.results[i].isFinal) finalParts.push(txt);
        else interim += (interim ? ' ' : '') + txt;
      }
      speakState.srHeard = true;
      speakState.transcript = (carry + ' ' + finalParts.join(' ')).trim();
      speakState.interim = interim;
      renderTranscriptLive();
    };
    r.onerror = function (ev) {
      if (!alive()) return;
      var code = (ev && ev.error) || 'unknown';
      if (code !== 'aborted') speakState.srError = code;
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        speakState.micBlocked = true;
        abortForPermission();
      }
    };
    r.onend = function () {
      if (!alive()) return;
      var rec = speakState.recorder;
      if (rec && rec.state === 'recording') {
        // 침묵 등으로 인식이 끊긴 경우: 녹음 중이면 이어서 다시 듣기 (치명적 오류면 중단)
        var fatal = speakState.srError === 'not-allowed' || speakState.srError === 'service-not-allowed' || speakState.srError === 'audio-capture' || speakState.srError === 'network';
        if (!fatal) {
          if (speakState.interim) { speakState.transcript = (speakState.transcript + ' ' + speakState.interim).trim(); speakState.interim = ''; }
          if (speakState.srError === 'no-speech') speakState.srError = '';
          startRecognition(session);
          return;
        }
        setMicStatus('⚠️ 음성 인식이 멈췄어요 (' + esc(speakState.srError) + ') — 녹음은 계속됩니다');
        speakState.recognition = null;
        return;
      }
      stopPart(session, 'sr');
    };
    speakState.recognition = r;
    try {
      r.start();
    } catch (e) {
      speakState.srError = 'start-failed';
      speakState.recognition = null;
    }
  }

  function stopRecording() {
    var rec = speakState.recorder;
    if (!rec || rec.state !== 'recording') return;
    rec.state = 'stopping';
    rec.waiting = { sr: false, audio: false };
    if (speakState.recTimer) { global.clearInterval(speakState.recTimer); speakState.recTimer = null; }
    speakState.recSeconds = Math.max(1, Math.round((Date.now() - speakState.recStart) / 1000));
    var session = recSession;
    setMicStatus('⏳ 마지막 말까지 받아 적는 중…');
    var btn = doc.querySelector('#panel-speak [data-kx="rec-stop"]');
    if (btn) { btn.disabled = true; btn.textContent = '⏳ 채점 중…'; }

    var r = speakState.recognition;
    if (r) {
      rec.waiting.sr = true;
      try { r.stop(); } catch (e) { rec.waiting.sr = false; }
    }
    var media = rec.media;
    if (media && media.state !== 'inactive') {
      rec.waiting.audio = true;
      try { media.stop(); } catch (e) { rec.waiting.audio = false; }
    }
    if (speakState.stream) { speakState.stream = null; releaseMicLater(); }
    // 인식 서버의 마지막 결과를 최대 2.5초까지 기다린 뒤 채점
    global.setTimeout(function () { finishRecording(session); }, 2500);
    if (!rec.waiting.sr && !rec.waiting.audio) global.setTimeout(function () { finishRecording(session); }, 300);
  }

  // 마이크 권한이 막히면 녹음하는 척하지 않고 즉시 멈춘다. 빈 기록도 남기지 않는다.
  function abortForPermission() {
    if (!speakState.recorder) return;
    cancelRecording();
    speakState.stepResult = null;
    speakState.analysis = null;
    speakState.transcript = '';
    speakState.interim = '';
    toast('🎤 마이크 권한이 막혀 녹음을 멈췄어요. 아래 안내대로 허용한 뒤 새로고침해 주세요.');
    if (app() && app().getActiveTab() === 'speak') renderSpeak();
    var help = doc.querySelector('#panel-speak .kx-mic-help.is-blocked');
    if (help && help.scrollIntoView) help.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  // 채점 없이 녹음 취소 (문항·레벨을 바꿀 때)
  function cancelRecording() {
    if (!speakState.recorder) return;
    var rec = speakState.recorder;
    recSession += 1;
    speakState.recorder = null;
    if (speakState.recTimer) { global.clearInterval(speakState.recTimer); speakState.recTimer = null; }
    var r = speakState.recognition;
    speakState.recognition = null;
    if (r) { try { r.abort ? r.abort() : r.stop(); } catch (e) { /* ignore */ } }
    if (rec.media && rec.media.state !== 'inactive') { try { rec.media.stop(); } catch (e) { /* ignore */ } }
    if (speakState.stream) { speakState.stream = null; releaseMicLater(); }
  }

  function stopPart(session, kind) {
    var rec = speakState.recorder;
    if (session !== recSession || !rec || rec.state !== 'stopping') return;
    rec.waiting[kind] = false;
    if (!rec.waiting.sr && !rec.waiting.audio) finishRecording(session);
  }

  function finishRecording(session) {
    if (session !== recSession) return;
    var rec = speakState.recorder;
    if (!rec || rec.state !== 'stopping') return;
    speakState.recorder = null;
    speakState.recognition = null;
    if (speakState.interim) {
      speakState.transcript = (speakState.transcript + ' ' + speakState.interim).trim();
      speakState.interim = '';
    }
    var q = currentQuestion();
    var srUsed = rec.useSR && speakState.srError !== 'not-allowed' && speakState.srError !== 'service-not-allowed' && speakState.srError !== 'unsupported';
    if (speakState.recContext === 'steps') {
      evaluateStep(q, srUsed);
    } else {
      speakState.analysis = analyzeAnswer(q, speakState.transcript, speakState.recSeconds, srUsed);
      store.records.push({ date: todayStr(), qid: speakState.qid, seconds: speakState.recSeconds, words: speakState.analysis.words });
      if (store.records.length > 60) store.records = store.records.slice(-60);
    }
    save();
    if (app() && app().getActiveTab() === 'speak') renderSpeak();
  }

  // 인식된 말이 없을 때 이유 안내
  function emptyReason() {
    var code = speakState.srError;
    if (code === 'network') return '음성 인식 서버에 연결하지 못했어요. 인터넷(와이파이/데이터) 연결을 확인하세요.';
    if (code === 'audio-capture') return '음성 인식이 마이크를 쓰지 못했어요. 아래 ⚙️ 설정에서 \'내 목소리 녹음\'을 끄고 다시 해보세요. (녹음과 인식이 마이크를 동시에 못 쓰는 기기)';
    if (code === 'not-allowed' || code === 'service-not-allowed') return '마이크 권한이 막혀 있어요. 아래 🎤 안내대로 마이크를 허용한 뒤 새로고침해 주세요.';
    if (code === 'start-failed') return '음성 인식을 시작하지 못했어요. 페이지를 새로고침한 뒤 다시 해보세요.';
    if (!speakState.srHeard) return '마이크에 말소리가 들어오지 않았어요. 마이크 가까이에서 조금 더 크게 말하거나, 이어폰 마이크 연결을 확인하세요. 원어민 음성이 끝난 뒤에 녹음을 시작하세요.';
    return '말소리는 들렸지만 영어로 인식하지 못했어요. 천천히 또박또박 다시 말해보세요.';
  }

  var PAST_WORDS = ['went', 'saw', 'ate', 'had', 'got', 'took', 'made', 'felt', 'met', 'bought', 'came', 'found', 'thought', 'told', 'left', 'spent', 'paid', 'said', 'lost', 'broke', 'was', 'were', 'did', 'called', 'decided', 'visited', 'watched', 'enjoyed', 'tried', 'started', 'stayed', 'walked', 'listened'];
  var CONNECTORS = ['because', 'so', 'when', 'whenever', 'actually', 'also', 'plus', 'then', 'after', 'but', 'however', 'anyway', 'honestly', 'basically', 'especially', 'that\'s why'];

  function analyzeAnswer(q, transcript, seconds, srUsed) {
    var target = app().getProfile().target;
    var targetSec = targetSeconds();
    var hasSR = !!srUsed;
    var words = transcript ? transcript.toLowerCase().match(/[a-z']+/g) || [] : [];
    var res = { seconds: seconds, words: hasSR ? words.length : null, coverage: null, volumeLabel: '', feedback: [] };
    if (seconds < 20) res.feedback.push('⏱️ 답변이 너무 짧아요. 최소 ' + (target === 'IM2' ? 40 : 60) + '초 이상 말하는 연습을 하세요.');
    else if (seconds < targetSec) res.feedback.push('⏱️ ' + seconds + '초 — 목표(' + targetSec + '초)까지 조금 더! 마지막에 감정 한 줄 + 마무리 멘트를 붙여보세요.');
    else res.feedback.push('⏱️ ' + seconds + '초 — 목표 시간 달성! 👍');

    if (hasSR) {
      var n = words.length;
      res.volumeLabel = n >= 110 ? 'IH권 발화량' : n >= 80 ? 'IM3권 발화량' : n >= 45 ? 'IM2권 발화량' : '발화량 부족';
      if (n === 0) {
        res.feedback.push('🎤 음성이 인식되지 않았어요. ' + esc(emptyReason()));
      } else {
        var model = (answerText(q).toLowerCase().match(/[a-z']+/g) || []).filter(function (w) { return w.length >= 4; });
        var uniqModel = model.filter(function (w, i) { return model.indexOf(w) === i; });
        var set = {};
        words.forEach(function (w) { set[w] = true; });
        var hit = uniqModel.filter(function (w) { return set[w]; }).length;
        res.coverage = uniqModel.length ? Math.round(hit / uniqModel.length * 100) : null;
        var conn = CONNECTORS.filter(function (c) { return transcript.toLowerCase().indexOf(c) !== -1; });
        if (conn.length >= 3) res.feedback.push('🔗 연결어 ' + conn.length + '개 사용 (' + esc(conn.slice(0, 5).join(', ')) + ') — 좋아요!');
        else res.feedback.push('🔗 연결어가 부족해요. because / so / when / actually 를 더 넣어보세요. (만능 문법 #5, #6)');
        if (q.questionType === 'past' || q.questionType === 'roleplay_past') {
          var past = PAST_WORDS.filter(function (w) { return set[w]; });
          if (past.length >= 3) res.feedback.push('⏪ 과거형 동사 ' + past.length + '개 확인 (' + esc(past.slice(0, 5).join(', ')) + ') — 시제 전환 OK!');
          else res.feedback.push('⏪ 과거 경험 질문인데 과거형 동사가 적어요. went / saw / felt 등을 확실히 쓰세요. (만능 문법 #2)');
        }
        if (q.questionType === 'comparison' && transcript.toLowerCase().indexOf('used to') === -1) {
          res.feedback.push('↔️ 비교 질문에서는 "used to ~, but nowadays ~"를 꼭 넣어보세요. (만능 문법 #3)');
        }
        if (q.questionType === 'roleplay_ask') {
          var qCount = (transcript.toLowerCase().match(/\b(do you|can i|could you|is there|are there|how much|what time|how long|when|where)\b/g) || []).length;
          res.feedback.push(qCount >= 3 ? '❓ 질문 표현 ' + qCount + '개 확인 — Q11 조건(3~4개) 충족!' : '❓ 질문 표현이 ' + qCount + '개뿐이에요. 3~4개를 꼭 물어보세요. (만능 문법 #10)');
        }
        if (res.coverage !== null && res.coverage >= 60) res.feedback.push('📄 모범답안 핵심 단어의 ' + res.coverage + '%를 말했어요. 거의 외웠습니다!');
      }
      res.feedback.push('<small class="kx-muted">※ 발화량 기준과 피드백은 연습용 참고치이며 실제 OPIc 채점 기준이 아닙니다. 자동 인식은 발음에 따라 정확도가 달라요.</small>');
    }
    return res;
  }

  // 빈칸 비교용: 대소문자·따옴표 모양·앞뒤 구두점·공백 차이는 무시
  function normBlank(t) {
    return String(t || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/^'+|'+$/g, '').replace(/\s+/g, ' ').trim();
  }
  function gradeCloze() {
    var inputs = doc.querySelectorAll('#panel-speak .kx-blank');
    var values = [];
    var results = [];
    var correct = 0;
    for (var i = 0; i < inputs.length; i++) {
      var v = inputs[i].value.trim();
      var ans = inputs[i].getAttribute('data-answer');
      var ok = normBlank(v) === normBlank(ans);
      values.push(v);
      results.push(ok);
      if (ok) correct += 1;
    }
    var total = inputs.length;
    var pct = total ? Math.round(correct / total * 100) : 100;
    speakState.clozeGraded = { qid: speakState.qid, values: values, results: results, correct: correct, total: total, pct: pct };
    store.cloze[speakState.qid] = Math.max(store.cloze[speakState.qid] || 0, pct);
    save();
    markStudied();
    if (pct >= 80 && !isMastered(speakState.qid)) app().toggleMastered(speakState.qid);
    renderSpeak();
  }

  function bindSpeak(panel) {
    panel.addEventListener('change', function (e) {
      var kx = e.target.getAttribute('data-kx');
      if (!kx) return;
      if (kx === 'qselect') { cancelRecording(); stopAll(); speakState.autoRunning = false; speakState.qid = e.target.value; speakState.clozeGraded = null; speakState.stepStage = null; speakState.stepResult = null; speakState.viewIdx = null; speakState.analysis = null; speakState.transcript = ''; speakState.current = -1; renderSpeak(); }
      else if (kx === 'rate') speakState.rate = Number(e.target.value);
      else if (kx === 'gap') speakState.gapFactor = Number(e.target.value);
      else if (kx === 'blind') { speakState.blind = e.target.checked; renderSpeak(); }
      else if (kx === 'showko') { speakState.showKo = e.target.checked; renderSpeak(); }
      else if (kx === 'opt-sr') { store.recOpts.sr = e.target.checked; speakState.srError = ''; save(); renderSpeak(); }
      else if (kx === 'opt-audio') { store.recOpts.audio = e.target.checked; speakState.srError = ''; save(); renderSpeak(); }
      else if (kx === 'sleep-q') {
        var cur = sleepQids().slice();
        var v = e.target.value;
        if (e.target.checked) { if (cur.indexOf(v) < 0) cur.push(v); } else cur = cur.filter(function (x) { return x !== v; });
        sleepState.sel = cur; renderSpeak();
        var dt = panel.querySelector('.kx-sleep-sel details'); if (dt) dt.open = true;
      }
      else if (kx === 'sleep-min') sleepState.minutes = Number(e.target.value);
      else if (kx === 'sleep-vol') sleepState.volume = Number(e.target.value);
      else if (kx === 'sleep-recall') sleepState.recallSec = Number(e.target.value);
      else if (kx === 'cloze-level') { speakState.clozeLevel = e.target.value; speakState.clozeGraded = null; renderSpeak(); }
    });
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('kx-blank')) {
        var inputs = Array.prototype.slice.call(panel.querySelectorAll('.kx-blank'));
        var i = inputs.indexOf(e.target);
        if (inputs[i + 1]) inputs[i + 1].focus();
        else gradeCloze();
      }
    });
    panel.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-kx]');
      if (!btn || btn.tagName === 'SELECT' || btn.tagName === 'INPUT') return;
      var kx = btn.getAttribute('data-kx');
      var q = currentQuestion();
      if (kx === 'sleep-recall-start') { if (speakState.recorder) return; startRecall(); return; }
      if (kx === 'sleep-night-start') { if (speakState.recorder) return; startNight(); return; }
      if (kx === 'sleep-skip') { if (sleepState.skip) sleepState.skip(); return; }
      if (kx === 'sleep-stop') { stopSleep(); return; }
      if (kx === 'sleep-check') {
        var cq = btn.getAttribute('data-qid');
        if (btn.getAttribute('data-mode') === 'cloze') goSpeak(cq, 'cloze');
        else { goSpeak(cq, 'steps'); speakState.stepStage = 5; speakState.stepResult = null; }
        renderSpeak(); return;
      }
      if (kx === 'smode') {
        stopSleep();
        if (speakState.recorder) stopRecording();
        stopAll(); speakState.autoRunning = false; speakState.current = -1;
        speakState.mode = btn.getAttribute('data-mode'); renderSpeak();
      }
      else if (kx === 'lvl') { cancelRecording(); stopAll(); speakState.autoRunning = false; speakState.level = btn.getAttribute('data-lvl'); speakState.clozeGraded = null; speakState.stepResult = null; speakState.viewIdx = null; renderSpeak(); }
      else if (kx === 'master') { app().toggleMastered(q.id); renderSpeak(); }
      else if (kx === 'say-question') { if (isRecordingNow()) { toast('녹음 중에는 재생할 수 없어요.'); return; } stopAll(); say(q.evaQuestion, { rate: speakState.rate }); }
      else if (kx === 'say-all') { if (isRecordingNow()) { toast('녹음 중에는 재생할 수 없어요.'); return; } stopAll(); speakState.autoRunning = false; say(answerText(q), { rate: speakState.rate }); }
      else if (kx === 'say-one') { stopAll(); var i1 = Number(btn.getAttribute('data-idx')); highlightSentence(i1); say(sentencesOf(q)[i1], { rate: speakState.rate }); }
      else if (kx === 'say-three') { stopAll(); var i3 = Number(btn.getAttribute('data-idx')); highlightSentence(i3); markStudied(); sayRepeat(sentencesOf(q)[i3], 3); }
      else if (kx === 'auto-start') runAutoShadow();
      else if (kx === 'auto-stop') { stopAll(); speakState.autoRunning = false; speakState.current = -1; renderSpeak(); }
      else if (kx === 'rec-start') startRecording('record');
      else if (kx === 'step-rec') {
        // '다시 녹음'은 방금 채점한 바로 그 부분을 다시 연습한다 (통과해서 진도가 넘어갔어도)
        var lastRes = speakState.stepResult;
        if (lastRes && lastRes.qid === q.id && lastRes.stage === currentStage(q.id)) {
          var progR = stepProg(q.id).unit[lastRes.stage] || 0;
          speakState.viewIdx = lastRes.idx < progR ? lastRes.idx : null;
          speakState.stepStage = lastRes.stage;
        }
        startRecording('steps');
      }
      else if (kx === 'step-listen' || kx === 'step-listen-slow') {
        if (isRecordingNow()) return;
        stopAll();
        var stgL = currentStage(q.id);
        var idxL = Number(btn.getAttribute('data-idx'));
        var su = stageUnits(q, stgL);
        var firstTime = !speakState.listened[listenKey(q.id, stgL, idxL)];
        speakState.listened[listenKey(q.id, stgL, idxL)] = true;
        if (firstTime) renderSpeak();
        say(su[idxL] || answerText(q), { rate: kx === 'step-listen-slow' ? 0.7 : speakState.rate });
      }
      else if (kx === 'say-word') {
        var w = (btn.getAttribute('data-w') || '').replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '');
        if (w) { stopAll(); say(w, { rate: 0.7 }); }
      }
      else if (kx === 'tts-stop') stopAll();
      else if (kx === 'compare') {
        if (isRecordingNow()) return;
        stopAll();
        var suC = stageUnits(q, currentStage(q.id));
        var textC = suC[Number(btn.getAttribute('data-idx'))] || answerText(q);
        say(textC, { rate: speakState.rate, onEnd: function () {
          var au = doc.getElementById('kx-my-audio');
          if (au) { try { au.currentTime = 0; var pr = au.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) { /* ignore */ } }
        } });
      }
      else if (kx === 'step-stage' || kx === 'step-goto') { stopAll(); if (speakState.recorder) return; stopAll(); speakState.stepStage = Math.max(1, Math.min(5, Number(btn.getAttribute('data-stage')))); speakState.stepResult = null; speakState.viewIdx = null; renderSpeak(); }
      else if (kx === 'unit-go' || kx === 'unit-resume') {
        if (speakState.recorder) return;
        stopAll();
        var stgU = currentStage(q.id);
        var unitsU = stageUnits(q, stgU);
        var progU = stepProg(q.id).unit[stgU] || 0;
        var target = kx === 'unit-resume' ? progU : Number(btn.getAttribute('data-idx'));
        target = Math.max(0, Math.min(target, progU, unitsU.length - 1));
        speakState.viewIdx = target < progU ? target : null;
        speakState.stepResult = null;
        renderSpeak();
      }
      else if (kx === 'q-prev' || kx === 'q-next') {
        cancelRecording(); stopAll();
        var qsAll = questionOrder();
        var curQ = -1;
        qsAll.forEach(function (x, i) { if (x.id === q.id) curQ = i; });
        var nq = qsAll[(curQ + (kx === 'q-next' ? 1 : -1) + qsAll.length) % qsAll.length];
        if (nq) {
          speakState.autoRunning = false; speakState.qid = nq.id; speakState.clozeGraded = null; speakState.stepStage = null; speakState.stepResult = null; speakState.viewIdx = null; speakState.analysis = null; speakState.transcript = ''; speakState.current = -1;
          renderSpeak();
          window.scrollTo(0, 0);
        }
      }
      else if (kx === 'step-next') {
        speakState.stepResult = null; speakState.viewIdx = null;
        var stgN = currentStage(q.id);
        var spN = stepProg(q.id);
        var unitsN = stageUnits(q, stgN);
        var idxN = Math.min(spN.unit[stgN] || 0, unitsN.length - 1);
        if (stgN <= 3 && speech() && speech().isSupported()) {
          // 다음 부분은 바로 원어민 발음부터 들려준다
          speakState.listened[listenKey(q.id, stgN, idxN)] = true;
          renderSpeak();
          say(unitsN[idxN], { rate: speakState.rate });
        } else {
          renderSpeak();
        }
      }
      else if (kx === 'step-self') {
        var stg = currentStage(q.id);
        speakState.viewIdx = null;
        completeUnit(q, stg, stageUnits(q, stg).length, true);
        speakState.stepStage = stg;
        speakState.stepResult = null; save(); markStudied(); renderSpeak();
      }
      else if (kx === 'step-redo') { var sp2 = stepProg(q.id); sp2.unit[currentStage(q.id)] = 0; speakState.stepResult = null; speakState.viewIdx = null; save(); renderSpeak(); }
      else if (kx === 'rec-stop') stopRecording();
      else if (kx === 'reload') { releaseMicNow(); global.location.reload(); }
      else if (kx === 'cloze-grade') gradeCloze();
      else if (kx === 'cloze-retry') { speakState.clozeGraded = null; renderSpeak(); }
      else if (kx === 'cloze-shuffle') { speakState.clozeSeed += 1; speakState.clozeGraded = null; renderSpeak(); }
    });
  }

  // ================================================================== public
  function onTabShown(tab) {
    if (tab !== 'speak' && speakState.recorder) stopRecording();
    if (tab !== 'speak') { releaseMicLater(3000); stopSleep(); }
    if (tab !== 'speak') { speakState.autoRunning = false; speakState.current = -1; runToken += 1; }
    if (tab === 'home') renderHome();
    else if (tab === 'killer') renderKiller();
    else if (tab === 'speak') renderSpeak();
  }

  function renderAll() {
    renderHome();
    renderKiller();
    if (!speakState.recorder && !speakState.autoRunning) renderSpeak();
  }

  function init() {
    watchMicPermission();
    checkSyncHash();
    global.addEventListener('hashchange', checkSyncHash);
    var pill = doc.getElementById('overall-progress-badge');
    if (pill && !pill.getAttribute('data-kx-bound')) {
      pill.setAttribute('data-kx-bound', '1');
      pill.style.cursor = 'pointer';
      pill.addEventListener('click', function () { toast('📈 ' + progressInfo().text); });
    }
    if (doc.addEventListener) doc.addEventListener('visibilitychange', function () {
      if (doc.visibilityState === 'hidden' && !speakState.recorder) releaseMicNow();
    });
    var h = doc.getElementById('panel-home');
    var k = doc.getElementById('panel-killer');
    var s = doc.getElementById('panel-speak');
    if (h) bindHome(h);
    if (k) bindKiller(k);
    if (s) bindSpeak(s);
    var dd = doc.getElementById('dday-badge');
    if (dd) dd.addEventListener('click', function () { homeState.editingDiag = !store.diag; if (app()) app().switchTab('home'); });
  }

  global.OPIC_VIEWS_KILLER = {
    init: init,
    renderAll: renderAll,
    onTabShown: onTabShown,
    markStudied: markStudied,
    progressInfo: progressInfo,
    roadmapBanner: roadmapBanner,
    analyzeAnswer: function (q, transcript, seconds, srUsed) { return analyzeAnswer(q, transcript, seconds, srUsed); },
    logAttempt: function (qid, seconds, words) {
      store.records.push({ date: todayStr(), qid: qid, seconds: seconds, words: words, sim: true });
      if (store.records.length > 60) store.records = store.records.slice(-60);
      markStudied(); save();
    }
  };
})(window, document);
