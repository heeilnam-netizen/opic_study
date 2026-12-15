/**
 * artifact/cloud.js — claude.ai 아티팩트용 부트 로더
 *
 * claude.ai 안에서 열릴 때만 쓰는 파일입니다. (GitHub Pages 사이트는 이 파일을 쓰지 않습니다)
 *  1. Claude 로그인 사용자별 저장소(db)에서 학습 기록을 먼저 불러온 뒤 앱 스크립트를 실행
 *  2. 학습 기록이 바뀌면 자동으로 저장 (사용자 본인만 읽을 수 있는 data/users/<id>/ 경로)
 *  3. 막혀 있는 브라우저 음성 인식 대신 Claude 받아쓰기(dictation), 필요하면 Claude 음성(tts) 사용
 */
(function (global, doc) {
  'use strict';

  global.OPIC_ENV = 'artifact';
  var KEYS = ['opic_self_study_v1', 'opic_killer_v1'];
  var META_KEY = 'opic_cloud_meta';
  var APP_SCRIPTS = ['js/opic-data.js', 'js/opic-killer-data.js', 'js/speech-engine.js', 'js/views-guide.js', 'js/views-practice.js', 'js/views-killer.js', 'js/app.js'];

  // ---------- 1. localStorage가 막힌 환경 대비 (메모리 대체)
  var store;
  try {
    store = global.localStorage;
    store.setItem('__opic_t', '1');
    store.removeItem('__opic_t');
  } catch (e) {
    var mem = {};
    store = {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
      setItem: function (k, v) { mem[k] = String(v); },
      removeItem: function (k) { delete mem[k]; },
      clear: function () { mem = {}; }
    };
    try { Object.defineProperty(global, 'localStorage', { value: store, configurable: true }); } catch (e2) { /* ignore */ }
  }

  // ---------- 2. 녹음(MediaRecorder)은 claude.ai 안에서 막혀 있음 → 기능을 끈다 (채점은 받아쓰기로)
  try { Object.defineProperty(global, 'MediaRecorder', { value: undefined, configurable: true }); } catch (e) { /* ignore */ }

  // ---------- 상태 표시
  var cloud = {
    state: 'connecting', // connecting | ready | offline
    lastSaved: null,
    error: '',
    label: function () {
      if (cloud.state === 'connecting') return '☁️ 연결 중…';
      if (cloud.state === 'offline') return '⚠️ 이 브라우저에만 저장';
      if (cloud.error) return '⚠️ 저장 재시도 중';
      if (!cloud.lastSaved) return '☁️ 자동 저장 켜짐';
      var d = new Date(cloud.lastSaved);
      return '☁️ 저장됨 ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2);
    }
  };
  global.OPIC_CLOUD = cloud;
  function paintStatus() {
    var el = doc.getElementById('cloud-pill-value');
    if (el) el.textContent = cloud.label();
    var card = doc.getElementById('kx-cloud-status');
    if (card) card.textContent = cloud.label();
  }

  function readMeta() { try { return JSON.parse(store.getItem(META_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function writeMeta(m) { try { store.setItem(META_KEY, JSON.stringify(m)); } catch (e) { /* ignore */ } }

  function withTimeout(p, ms) {
    return new Promise(function (resolve) {
      var done = false;
      var t = global.setTimeout(function () { if (!done) { done = true; resolve(null); } }, ms);
      Promise.resolve(p).then(function (v) { if (!done) { done = true; global.clearTimeout(t); resolve(v); } }, function () { if (!done) { done = true; global.clearTimeout(t); resolve(null); } });
    });
  }

  // ---------- 3. 앱 스크립트 순서대로 실행
  var booted = false;
  function bootApp() {
    if (booted) return;
    booted = true;
    var i = 0;
    (function next() {
      if (i >= APP_SCRIPTS.length) { paintStatus(); return; }
      var s = doc.createElement('script');
      s.src = APP_SCRIPTS[i++];
      s.onload = next;
      s.onerror = next;
      doc.body.appendChild(s);
    })();
  }

  // ---------- 4. 클라우드 불러오기 → 부팅 → 자동 저장
  var db = null;
  var uid = null;
  var lastSynced = {};
  var saving = false;

  function docRef(key) { return db.doc('data/users/' + uid + '/' + key); }

  function loadCloud() {
    var meta = readMeta();
    return Promise.all(KEYS.map(function (key) {
      return docRef(key).get().then(function (snap) {
        if (!snap || !snap.exists) return;
        var d = snap.data() || {};
        if (typeof d.json !== 'string') return;
        var localSavedAt = meta[key] || 0;
        var local = store.getItem(key);
        // 클라우드가 더 최근이거나 이 기기에 기록이 없으면 클라우드 기록을 쓴다
        if (!local || (d.savedAt || 0) > localSavedAt) {
          store.setItem(key, d.json);
          meta[key] = d.savedAt || Date.now();
        }
        lastSynced[key] = store.getItem(key);
      }).catch(function () { /* 이 키는 건너뜀 */ });
    })).then(function () { writeMeta(meta); });
  }

  function saveChanged() {
    if (!db || !uid || saving) return;
    var changed = KEYS.filter(function (k) { var v = store.getItem(k); return v && v !== lastSynced[k]; });
    if (!changed.length) return;
    saving = true;
    var meta = readMeta();
    var now = Date.now();
    var jobs = changed.map(function (k) {
      var v = store.getItem(k);
      return docRef(k).set({ json: v, savedAt: now }).then(function () {
        lastSynced[k] = v;
        meta[k] = now;
      });
    });
    Promise.all(jobs).then(function () {
      writeMeta(meta);
      cloud.lastSaved = now;
      cloud.error = '';
    }).catch(function (e) {
      cloud.error = (e && (e.code || e.message)) || 'error';
    }).then(function () {
      saving = false;
      paintStatus();
    });
  }

  function startAutoSave() {
    global.setInterval(saveChanged, 4000);
    doc.addEventListener('visibilitychange', function () { if (doc.visibilityState === 'hidden') saveChanged(); });
    global.addEventListener('pagehide', saveChanged);
  }

  function connect() {
    var c = global.claude;
    if (!c || typeof c.use !== 'function') {
      cloud.state = 'offline';
      bootApp();
      return;
    }
    // 음성 기능은 미리 받아 둔다 (받아쓰기는 버튼을 누른 바로 그 순간 시작해야 하므로)
    c.use('dictation').then(function (d) { dictation = d || null; }, function () { /* ignore */ });
    if (!global.speechSynthesis) {
      c.use('tts').then(function (t) { if (t) installTtsShim(t); }, function () { /* ignore */ });
    }

    withTimeout(Promise.all([c.use('db'), c.use('user')]), 10000).then(function (pair) {
      if (!pair || !pair[0] || !pair[1]) {
        cloud.state = 'offline';
        bootApp();
        return null;
      }
      db = pair[0];
      return withTimeout(pair[1].id(), 8000).then(function (id) {
        if (!id) { cloud.state = 'offline'; bootApp(); return; }
        uid = id;
        return withTimeout(loadCloud(), 10000).then(function () {
          cloud.state = 'ready';
          bootApp();
          startAutoSave();
        });
      });
    });
  }

  // ---------- 5. 받아쓰기(dictation)를 SpeechRecognition 모양으로 감싸기
  var dictation = null;
  var activeRec = null;
  var dictBound = false;
  function bindDictation(d) {
    if (dictBound) return;
    dictBound = true;
    function item(text, isFinal) {
      var r = [{ transcript: text, confidence: 1 }];
      r.isFinal = isFinal;
      return { resultIndex: 0, results: [r] };
    }
    d.onPartial(function (ev) {
      var r = activeRec;
      if (!r || !ev || !ev.text) return;
      if (!r._heard) { r._heard = true; if (r.onspeechstart) r.onspeechstart(); }
      if (r.onresult) r.onresult(item(ev.text, false));
    });
    d.onFinal(function (ev) {
      var r = activeRec;
      if (!r || !ev || !ev.text) return;
      if (!r._heard) { r._heard = true; if (r.onspeechstart) r.onspeechstart(); }
      if (r.onresult) r.onresult(item(ev.text, true));
    });
    d.onState(function (ev) {
      var r = activeRec;
      if (!r || !ev) return;
      if (ev.state === 'listening' && !r._started) { r._started = true; if (r.onstart) r.onstart(); }
      if (ev.state === 'idle' && r._started && !r._stopping) r._finish(); // 사용자가 멈췄거나 화면이 가려짐
    });
  }

  function DictationRecognition() {
    this.lang = 'en-US';
    this.continuous = true;
    this.interimResults = true;
    this.maxAlternatives = 1;
    this._ended = false;
  }
  DictationRecognition.prototype._finish = function () {
    if (this._ended) return;
    this._ended = true;
    if (activeRec === this) activeRec = null;
    var self = this;
    global.setTimeout(function () { if (self.onend) self.onend(); }, 30);
  };
  DictationRecognition.prototype._fail = function (code) {
    var self = this;
    global.setTimeout(function () {
      if (self.onerror) self.onerror({ error: code });
      self._finish();
    }, 0);
  };
  DictationRecognition.prototype.start = function () {
    var d = dictation;
    if (!d) { this._fail('not-allowed'); return; }
    bindDictation(d);
    if (activeRec && activeRec !== this) activeRec._finish();
    activeRec = this;
    var self = this;
    var p;
    try { p = d.start(); } catch (e) { this._fail('not-allowed'); return; }
    Promise.resolve(p).then(function () {
      if (!self._started) { self._started = true; if (self.onstart) self.onstart(); }
    }, function (err) {
      if (activeRec === self) activeRec = null;
      self._fail('not-allowed'); // 권한 거부·취소: 녹음하는 척하지 않고 멈춘다
    });
  };
  DictationRecognition.prototype.stop = function () {
    var self = this;
    if (self._ended) return;
    self._stopping = true;
    var d = dictation;
    if (!d) { self._finish(); return; }
    Promise.resolve(d.stop()).catch(function () { /* ignore */ }).then(function () { self._finish(); });
  };
  DictationRecognition.prototype.abort = function () {
    this._stopping = true;
    var d = dictation;
    if (d) { try { Promise.resolve(d.stop()).catch(function () { /* ignore */ }); } catch (e) { /* ignore */ } }
    this._finish();
  };
  try {
    Object.defineProperty(global, 'SpeechRecognition', { value: DictationRecognition, configurable: true, writable: true });
    Object.defineProperty(global, 'webkitSpeechRecognition', { value: DictationRecognition, configurable: true, writable: true });
  } catch (e) { /* ignore */ }

  // ---------- 6. 브라우저 음성 합성이 없을 때만 Claude 음성(tts)으로 대체
  function installTtsShim(t) {
    var current = null;
    var synth = {
      speaking: false,
      pending: false,
      getVoices: function () { return [{ name: 'Claude', lang: 'en-US', localService: false, default: true }]; },
      onvoiceschanged: null,
      speak: function (u) {
        current = u;
        synth.speaking = true;
        global.setTimeout(function () { if (current === u && u.onstart) u.onstart(); }, 0);
        t.speak(String(u.text || ''), { rate: Math.max(0.7, Math.min(1.5, u.rate || 1)), language: 'en' }).then(function () {
          if (current !== u) return;
          current = null; synth.speaking = false;
          if (u.onend) u.onend();
        }, function (err) {
          if (current !== u) return;
          current = null; synth.speaking = false;
          if (u.onerror) u.onerror({ error: (err && err.code) || 'synthesis-failed' });
        });
      },
      cancel: function () {
        var u = current;
        current = null; synth.speaking = false;
        try { t.stop(); } catch (e) { /* ignore */ }
        if (u && u.onerror) global.setTimeout(function () { u.onerror({ error: 'interrupted' }); }, 0);
      },
      pause: function () { try { t.pause(); } catch (e) { /* ignore */ } },
      resume: function () { try { t.resume(); } catch (e) { /* ignore */ } }
    };
    try {
      Object.defineProperty(global, 'speechSynthesis', { value: synth, configurable: true });
      // 브라우저 기본 Utterance는 Claude 음성 객체를 voice로 받지 못하므로 같이 바꾼다
      var Utt = function (text) { this.text = text; this.lang = 'en-US'; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; };
      Object.defineProperty(global, 'SpeechSynthesisUtterance', { value: Utt, configurable: true, writable: true });
    } catch (e) { /* ignore */ }
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', connect);
  else connect();
})(window, document);
