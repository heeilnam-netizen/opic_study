/**
 * js/speech-engine.js
 * Web Speech API (window.speechSynthesis) TTS engine for OPIc Listening-First training.
 * Supports en-US natural voice selection, 0.75x / 1.0x / 1.15x speed, and 2-listen limit tracking.
 */
(function (global) {
  'use strict';

  var SPEED_PRESETS = [
    { rate: 0.75, label: '0.75x (느리게 - 듣기 연습)', shortLabel: '0.75x' },
    { rate: 1.0, label: '1.0x (실전 속도)', shortLabel: '1.0x' },
    { rate: 1.15, label: '1.15x (빠르게)', shortLabel: '1.15x' }
  ];

  var preferredVoice = null;
  var voicesLoaded = false;
  var currentUtterance = null;
  var intentionalCancel = false;
  var defaultRate = 1.0;

  function isSupported() {
    return (
      typeof global !== 'undefined' &&
      'speechSynthesis' in global &&
      typeof global.SpeechSynthesisUtterance === 'function'
    );
  }

  function scoreVoice(voice) {
    if (!voice || !voice.lang) return -1;
    var lang = voice.lang.toLowerCase();
    var name = (voice.name || '').toLowerCase();

    var score = 0;
    if (lang === 'en-us' || lang === 'en_us') {
      score += 100;
    } else if (lang.indexOf('en-') === 0 || lang.indexOf('en_') === 0) {
      score += 50;
    } else if (lang === 'en') {
      score += 40;
    } else {
      return -1;
    }

    // Prefer natural / neural / well-known clear voices
    if (name.indexOf('natural') !== -1) score += 40;
    if (name.indexOf('google us english') !== -1) score += 35;
    if (name.indexOf('aria') !== -1 || name.indexOf('jenny') !== -1 || name.indexOf('guy') !== -1) score += 30;
    if (name.indexOf('samantha') !== -1 || name.indexOf('ava') !== -1 || name.indexOf('alex') !== -1) score += 25;
    if (name.indexOf('zira') !== -1 || name.indexOf('david') !== -1) score += 15;
    if (voice.localService) score += 5;

    return score;
  }

  function loadVoices() {
    if (!isSupported()) return [];
    var voices = [];
    try {
      voices = global.speechSynthesis.getVoices() || [];
    } catch (e) {
      voices = [];
    }

    if (voices.length > 0) {
      voicesLoaded = true;
      var best = null;
      var bestScore = -1;
      for (var i = 0; i < voices.length; i++) {
        var s = scoreVoice(voices[i]);
        if (s > bestScore) {
          bestScore = s;
          best = voices[i];
        }
      }
      preferredVoice = best;
    }
    return voices;
  }

  if (isSupported()) {
    loadVoices();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = function () {
        loadVoices();
      };
    }
  }

  function getVoicesStatus() {
    if (!isSupported()) {
      return {
        supported: false,
        voicesLoaded: false,
        hasEnglishVoice: false,
        selectedVoiceName: null,
        selectedVoiceLang: null,
        message: '현재 브라우저는 음성 합성(Web Speech API)을 지원하지 않습니다. Chrome 또는 Edge 최신 버전을 권장합니다.'
      };
    }

    var voices = loadVoices();
    var hasEnglish = Boolean(preferredVoice);
    return {
      supported: true,
      voicesLoaded: voicesLoaded || voices.length > 0,
      hasEnglishVoice: hasEnglish,
      selectedVoiceName: preferredVoice ? preferredVoice.name : null,
      selectedVoiceLang: preferredVoice ? preferredVoice.lang : null,
      totalVoices: voices.length,
      message: hasEnglish
        ? '영어 음성 준비됨: ' + preferredVoice.name + ' (' + preferredVoice.lang + ')'
        : '영어 음성을 불러오는 중이거나 기본 en-US 음성을 사용합니다.'
    };
  }

  function stop() {
    if (!isSupported()) return;
    intentionalCancel = true;
    currentUtterance = null;
    try {
      global.speechSynthesis.cancel();
    } catch (e) {
      // Ignore browser cancel errors
    }
  }

  function speak(text, opts) {
    var options = opts || {};
    var onStart = typeof options.onStart === 'function' ? options.onStart : null;
    var onEnd = typeof options.onEnd === 'function' ? options.onEnd : null;
    var onError = typeof options.onError === 'function' ? options.onError : null;

    if (!isSupported()) {
      var unsupportedMsg = '이 브라우저는 음성 재생(TTS)을 지원하지 않습니다. 아래 텍스트 힌트를 확인해 주세요.';
      if (onError) onError(new Error(unsupportedMsg), unsupportedMsg);
      return false;
    }

    var cleanText = String(text || '').trim();
    if (!cleanText) {
      var emptyMsg = '재생할 영어 문장이 없습니다.';
      if (onError) onError(new Error(emptyMsg), emptyMsg);
      return false;
    }

    // Cancel any active speech before starting new utterance
    var wasBusy = false;
    try { wasBusy = global.speechSynthesis.speaking || global.speechSynthesis.pending; } catch (e) { wasBusy = true; }
    stop();
    intentionalCancel = false;

    if (!preferredVoice) {
      loadVoices();
    }

    var rate = typeof options.rate === 'number' ? options.rate : defaultRate;
    if (rate < 0.5 || rate > 2.0) rate = 1.0;

    // Chrome/Edge cut off long utterances (~15s). Split into sentence chunks and chain them.
    var chunks = splitIntoChunks(cleanText);
    var token = {};
    currentUtterance = token;
    var started = false;
    var pitch = typeof options.pitch === 'number' ? options.pitch : 1.0;

    function playChunk(idx) {
      if (currentUtterance !== token) return;
      if (idx >= chunks.length) {
        currentUtterance = null;
        if (onEnd) onEnd();
        return;
      }
      var utterance = new global.SpeechSynthesisUtterance(chunks[idx]);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = typeof options.volume === 'number' ? Math.max(0, Math.min(1, options.volume)) : 1.0;
      if (preferredVoice) utterance.voice = preferredVoice;
      var settled = false;
      utterance.onstart = function () {
        if (!started) {
          started = true;
          if (onStart) onStart();
        }
      };
      utterance.onend = function () {
        if (settled) return;
        settled = true;
        playChunk(idx + 1);
      };
      utterance.onerror = function (event) {
        if (settled) return;
        settled = true;
        var errType = event && event.error ? event.error : 'unknown';
        if (currentUtterance === token) currentUtterance = null;
        if (intentionalCancel || errType === 'interrupted' || errType === 'canceled') return;
        var msg = '음성 재생 중 오류가 발생했습니다 (' + errType + '). 브라우저 소리 설정을 확인해 주세요.';
        if (onError) onError(event, msg);
      };
      try {
        global.speechSynthesis.speak(utterance);
      } catch (err) {
        currentUtterance = null;
        if (onError) onError(err, '음성 엔진을 시작할 수 없습니다.');
      }
    }

    // iOS Safari는 탭(사용자 동작) 안에서 바로 speak()해야 소리가 난다.
    // 재생 중이던 음성을 끊은 직후에만 Chrome/Edge 무음 버그를 피하려고 잠깐 기다린다.
    if (wasBusy) {
      global.setTimeout(function () { playChunk(0); }, 30);
    } else {
      playChunk(0);
    }
    return true;
  }

  function splitIntoChunks(text) {
    var sentences = String(text).match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [text];
    var out = [];
    var buf = '';
    for (var i = 0; i < sentences.length; i++) {
      var s = sentences[i].trim();
      if (!s) continue;
      if (buf && (buf + ' ' + s).length > 180) {
        out.push(buf);
        buf = s;
      } else {
        buf = buf ? buf + ' ' + s : s;
      }
    }
    if (buf) out.push(buf);
    return out.length ? out : [text];
  }

  function splitSentences(text) {
    return (String(text || '').match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [])
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 0; });
  }

  function setDefaultRate(rate) {
    var num = Number(rate);
    if (num === 0.75 || num === 1.0 || num === 1.15) {
      defaultRate = num;
    }
    return defaultRate;
  }

  function getDefaultRate() {
    return defaultRate;
  }

  /**
   * Creates a 2-listen limit tracker for OPIc exam simulation.
   * When limitEnabled is true, maxListens defaults to 2 (1st listen + 1 Replay).
   */
  function createListenTracker(maxListens, limitEnabled) {
    var limit = typeof maxListens === 'number' && maxListens > 0 ? maxListens : 2;
    var enabled = limitEnabled !== false;
    var used = 0;

    return {
      canListen: function () {
        return !enabled || used < limit;
      },
      recordListen: function () {
        used += 1;
        return used;
      },
      getUsed: function () {
        return used;
      },
      getRemaining: function () {
        if (!enabled) return Infinity;
        return Math.max(0, limit - used);
      },
      isLimited: function () {
        return enabled;
      },
      setLimited: function (val) {
        enabled = Boolean(val);
      },
      reset: function () {
        used = 0;
      }
    };
  }

  global.OPIC_SPEECH = {
    SPEED_PRESETS: SPEED_PRESETS,
    isSupported: isSupported,
    speak: speak,
    splitSentences: splitSentences,
    isSpeaking: function () { return currentUtterance !== null; },
    stop: stop,
    getVoicesStatus: getVoicesStatus,
    setDefaultRate: setDefaultRate,
    getDefaultRate: getDefaultRate,
    createListenTracker: createListenTracker
  };
})(window);
