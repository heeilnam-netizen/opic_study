/**
 * js/app.js
 * Application state manager (localStorage), {{slot}} pattern resolver,
 * tab routing, header progress sync, and shared window.OPIC_APP API.
 */
(function (global, doc) {
  'use strict';

  var STORAGE_KEY = 'opic_self_study_v1';

  var DEFAULT_PROFILE = {
    status: 'worker',
    living: 'alone',
    hobby: 'music_cafe',
    target: 'IM3'
  };

  var FALLBACK_TOKENS = {
    statusNoun: 'an office worker',
    statusPlace: 'my workplace',
    statusRoutine: 'handle my daily schedule and responsibilities',
    statusRole: 'working full-time',
    livingDesc: 'living alone in a studio apartment',
    livingWho: 'by myself',
    livingHome: 'my place',
    livingDetail: "It's cozy and comfortable.",
    hobbyPhrase: 'listening to music at cozy cafes',
    hobbyNoun: 'music and cafes',
    hobbyVerb: 'listen to music and relax at a cafe',
    hobbyPlace: 'a quiet neighborhood cafe',
    hobbyPast: 'went to a nice cafe and listened to my favorite playlist'
  };

  var profileListeners = [];
  var activeTab = 'home';

  function loadState() {
    var base = {
      profile: Object.assign({}, DEFAULT_PROFILE),
      progress: {
        completedDays: [],
        completedTasks: [],
        masteredQuestionIds: [],
        mockHistory: []
      }
    };

    try {
      var raw = global.localStorage ? global.localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.profile) {
        base.profile = Object.assign({}, DEFAULT_PROFILE, parsed.profile);
      }
      if (parsed && parsed.progress) {
        base.progress = {
          completedDays: Array.isArray(parsed.progress.completedDays) ? parsed.progress.completedDays : [],
          completedTasks: Array.isArray(parsed.progress.completedTasks) ? parsed.progress.completedTasks : [],
          masteredQuestionIds: Array.isArray(parsed.progress.masteredQuestionIds) ? parsed.progress.masteredQuestionIds : [],
          mockHistory: Array.isArray(parsed.progress.mockHistory) ? parsed.progress.mockHistory : []
        };
      }
    } catch (e) {
      // Ignore storage / parse errors and use defaults
    }
    return base;
  }

  var state = loadState();

  function saveState() {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (e) {
      // Ignore quota / private mode errors
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTokenMap(profileOverride) {
    var profile = profileOverride || state.profile;
    var map = Object.assign({}, FALLBACK_TOKENS);
    var data = global.OPIC_DATA;
    if (!data || !data.profileOptions) return map;

    var groups = ['status', 'living', 'hobby'];
    for (var g = 0; g < groups.length; g++) {
      var groupKey = groups[g];
      var list = data.profileOptions[groupKey];
      if (!Array.isArray(list) || list.length === 0) continue;
      var selectedId = profile[groupKey];
      var found = null;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === selectedId) {
          found = list[i];
          break;
        }
      }
      if (!found) found = list[0];
      if (found && found.tokens) {
        Object.assign(map, found.tokens);
      }
    }
    return map;
  }

  // ===== 한국어 조사 자동 맞춤 =====
  // 템플릿의 '{{slot}}을' 처럼 슬롯 뒤에 붙은 조사를, 실제로 들어간 단어의 받침에 맞게 고친다.
  // (예: '학교 공부' + '을' → '학교 공부를', '직장 생활' + '를' → '직장 생활을')
  var JOSA_RE = /^(으로|이라서|이에요|이고|을|를|이|가|은|는|과|와|로)(?![가-힣])/;
  var JOSA_RE_LOOSE = /^(으로|이라서|이에요|이고|을|를|은|는|과|와|로)/;
  function hangulBatchim(word) {
    var ch = String(word).trim().slice(-1);
    var code = ch.charCodeAt(0) - 0xAC00;
    if (code < 0 || code > 11171) return null; // 한글이 아니면 판단하지 않음
    return code % 28; // 0 = 받침 없음, 8 = ㄹ 받침
  }
  function fitJosa(word, josa) {
    var b = hangulBatchim(word);
    if (b === null) return josa;
    var has = b !== 0;
    var pairs = { '을': ['을', '를'], '를': ['을', '를'], '이': ['이', '가'], '가': ['이', '가'], '은': ['은', '는'], '는': ['은', '는'], '과': ['과', '와'], '와': ['과', '와'], '이고': ['이고', '고'], '이라서': ['이라서', '라서'], '이에요': ['이에요', '예요'] };
    if (josa === '으로' || josa === '로') return has && b !== 8 ? '으로' : '로';
    var pr = pairs[josa];
    return pr ? (has ? pr[0] : pr[1]) : josa;
  }
  function slotJosa(key, val, rest) {
    // 한국어 슬롯(이름이 Ko로 끝남)만 조사를 맞춘다
    if (!/Ko$/.test(key) || !val) return null;
    var m = rest.match(JOSA_RE) || rest.match(JOSA_RE_LOOSE);
    if (!m) return null;
    return { from: m[1], to: fitJosa(val, m[1]) };
  }

  function resolvePattern(templateStr, profileOverride) {
    if (!templateStr) return '';
    var map = getTokenMap(profileOverride);
    var raw = String(templateStr);
    var out = '';
    var lastIdx = 0;
    var regex = /\{\{([a-zA-Z0-9_]+)\}\}/g;
    var match;
    while ((match = regex.exec(raw)) !== null) {
      out += raw.slice(lastIdx, match.index);
      var key = match[1];
      var val = Object.prototype.hasOwnProperty.call(map, key) && map[key] != null ? String(map[key]) : '';
      out += val;
      lastIdx = regex.lastIndex;
      var j = slotJosa(key, val, raw.slice(lastIdx));
      if (j) { out += j.to; lastIdx += j.from.length; regex.lastIndex = lastIdx; }
    }
    return out + raw.slice(lastIdx);
  }

  function resolvePatternHtml(templateStr, profileOverride) {
    if (!templateStr) return '';
    var map = getTokenMap(profileOverride);
    var raw = String(templateStr);
    var result = '';
    var lastIdx = 0;
    var regex = /\{\{([a-zA-Z0-9_]+)\}\}/g;
    var match;

    while ((match = regex.exec(raw)) !== null) {
      result += escapeHtml(raw.slice(lastIdx, match.index));
      var key = match[1];
      var val = Object.prototype.hasOwnProperty.call(map, key) && map[key] != null ? String(map[key]) : '';
      if (val) {
        result += '<span class="slot-highlight">' + escapeHtml(val) + '</span>';
      }
      lastIdx = regex.lastIndex;
      var jh = slotJosa(key, val, raw.slice(lastIdx));
      if (jh) { result += escapeHtml(jh.to); lastIdx += jh.from.length; regex.lastIndex = lastIdx; }
    }
    result += escapeHtml(raw.slice(lastIdx));
    return result;
  }

  function getProfile() {
    return Object.assign({}, state.profile);
  }

  function syncCustomizerControls() {
    var map = {
      'profile-status': state.profile.status,
      'profile-living': state.profile.living,
      'profile-hobby': state.profile.hobby,
      'profile-target': state.profile.target
    };
    var labels = [];
    Object.keys(map).forEach(function (id) {
      var el = doc.getElementById(id);
      if (el && el.value !== map[id]) {
        el.value = map[id];
      }
      if (el && el.selectedIndex >= 0) labels.push(el.options[el.selectedIndex].text);
    });
    var summary = doc.getElementById('customizer-summary');
    if (summary) summary.textContent = labels.join(' · ');
  }

  function notifyProfileChange() {
    var profile = getProfile();
    for (var i = 0; i < profileListeners.length; i++) {
      try {
        profileListeners[i](profile);
      } catch (e) {
        // Keep other listeners running
      }
    }
    if (global.OPIC_VIEWS_GUIDE && typeof global.OPIC_VIEWS_GUIDE.renderAll === 'function') {
      global.OPIC_VIEWS_GUIDE.renderAll();
    }
    if (global.OPIC_VIEWS_PRACTICE && typeof global.OPIC_VIEWS_PRACTICE.render === 'function') {
      global.OPIC_VIEWS_PRACTICE.render();
    }
    if (global.OPIC_VIEWS_KILLER && typeof global.OPIC_VIEWS_KILLER.renderAll === 'function') {
      global.OPIC_VIEWS_KILLER.renderAll();
    }
  }

  function setProfile(partialOrKey, val) {
    var partial = {};
    if (typeof partialOrKey === 'string' && val !== undefined) {
      partial[partialOrKey] = val;
    } else if (partialOrKey && typeof partialOrKey === 'object') {
      partial = partialOrKey;
    } else {
      return getProfile();
    }

    state.profile = Object.assign({}, state.profile, partial);
    saveState();
    syncCustomizerControls();
    notifyProfileChange();
    return getProfile();
  }

  function onProfileChange(cb) {
    if (typeof cb === 'function') {
      profileListeners.push(cb);
    }
  }

  function getProgress() {
    return {
      completedDays: state.progress.completedDays.slice(),
      completedTasks: state.progress.completedTasks.slice(),
      masteredQuestionIds: state.progress.masteredQuestionIds.slice(),
      mockHistory: state.progress.mockHistory.slice()
    };
  }

  function updateHeaderStats() {
    var pctEl = doc.getElementById('header-progress-pct');
    var masteredEl = doc.getElementById('header-mastered-count');

    var data = global.OPIC_DATA;
    var pct = 0;
    if (data && Array.isArray(data.roadmap) && data.roadmap.length > 0) {
      var totalTasks = 0;
      var doneTasks = 0;
      for (var i = 0; i < data.roadmap.length; i++) {
        var day = data.roadmap[i];
        var tasks = Array.isArray(day.tasks) ? day.tasks : [];
        totalTasks += tasks.length;
        for (var j = 0; j < tasks.length; j++) {
          if (state.progress.completedTasks.indexOf(tasks[j].id) !== -1) {
            doneTasks += 1;
          }
        }
      }
      if (totalTasks > 0) {
        pct = Math.round((doneTasks / totalTasks) * 100);
      } else {
        pct = Math.round((state.progress.completedDays.length / data.roadmap.length) * 100);
      }
    }

    var kInfo = global.OPIC_VIEWS_KILLER && global.OPIC_VIEWS_KILLER.progressInfo ? global.OPIC_VIEWS_KILLER.progressInfo() : null;
    if (kInfo) pct = kInfo.pct;
    if (pctEl) pctEl.textContent = pct + '%';
    if (masteredEl) masteredEl.textContent = state.progress.masteredQuestionIds.length + '개';
  }

  function syncDayCompletionFromTasks(dayObj) {
    if (!dayObj || !Array.isArray(dayObj.tasks) || dayObj.tasks.length === 0) return;
    var allDone = dayObj.tasks.every(function (t) {
      return state.progress.completedTasks.indexOf(t.id) !== -1;
    });
    var idx = state.progress.completedDays.indexOf(dayObj.day);
    if (allDone && idx === -1) {
      state.progress.completedDays.push(dayObj.day);
    } else if (!allDone && idx !== -1) {
      state.progress.completedDays.splice(idx, 1);
    }
  }

  function toggleTask(taskId) {
    if (!taskId) return false;
    var idx = state.progress.completedTasks.indexOf(taskId);
    var nowDone = idx === -1;
    if (nowDone) {
      state.progress.completedTasks.push(taskId);
    } else {
      state.progress.completedTasks.splice(idx, 1);
    }

    if (global.OPIC_DATA && Array.isArray(global.OPIC_DATA.roadmap)) {
      for (var i = 0; i < global.OPIC_DATA.roadmap.length; i++) {
        var dayObj = global.OPIC_DATA.roadmap[i];
        if (Array.isArray(dayObj.tasks) && dayObj.tasks.some(function (t) { return t.id === taskId; })) {
          syncDayCompletionFromTasks(dayObj);
        }
      }
    }

    saveState();
    updateHeaderStats();
    return nowDone;
  }

  function isDayDone(dayNum) {
    return state.progress.completedDays.indexOf(Number(dayNum)) !== -1;
  }

  function toggleDayDone(dayNum) {
    var num = Number(dayNum);
    var idx = state.progress.completedDays.indexOf(num);
    var nowDone = idx === -1;

    if (nowDone) {
      state.progress.completedDays.push(num);
    } else {
      state.progress.completedDays.splice(idx, 1);
    }

    if (global.OPIC_DATA && Array.isArray(global.OPIC_DATA.roadmap)) {
      for (var i = 0; i < global.OPIC_DATA.roadmap.length; i++) {
        var dayObj = global.OPIC_DATA.roadmap[i];
        if (dayObj.day === num && Array.isArray(dayObj.tasks)) {
          for (var j = 0; j < dayObj.tasks.length; j++) {
            var tid = dayObj.tasks[j].id;
            var tIdx = state.progress.completedTasks.indexOf(tid);
            if (nowDone && tIdx === -1) {
              state.progress.completedTasks.push(tid);
            } else if (!nowDone && tIdx !== -1) {
              state.progress.completedTasks.splice(tIdx, 1);
            }
          }
        }
      }
    }

    saveState();
    updateHeaderStats();
    return nowDone;
  }

  function isMastered(questionId) {
    return state.progress.masteredQuestionIds.indexOf(questionId) !== -1;
  }

  function toggleMastered(questionId) {
    if (!questionId) return false;
    var idx = state.progress.masteredQuestionIds.indexOf(questionId);
    var nowMastered = idx === -1;
    if (nowMastered) {
      state.progress.masteredQuestionIds.push(questionId);
      toast('암기 완료로 표시했습니다.');
      if (global.OPIC_VIEWS_KILLER) global.OPIC_VIEWS_KILLER.markStudied();
    } else {
      state.progress.masteredQuestionIds.splice(idx, 1);
      toast('암기 완료를 해제했습니다.');
    }
    saveState();
    updateHeaderStats();
    return nowMastered;
  }

  function saveMockResult(result) {
    if (!result) return;
    var entry = Object.assign(
      {
        id: 'mock-' + Date.now(),
        date: new Date().toISOString()
      },
      result
    );
    state.progress.mockHistory.unshift(entry);
    if (state.progress.mockHistory.length > 20) {
      state.progress.mockHistory = state.progress.mockHistory.slice(0, 20);
    }
    saveState();
    return entry;
  }

  function toast(msg, durationMs) {
    var container = doc.getElementById('toast-container');
    if (!container || !msg) return;
    var el = doc.createElement('div');
    el.className = 'toast';
    el.textContent = String(msg);
    container.appendChild(el);
    global.setTimeout(function () {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    }, durationMs || 2400);
  }

  function normalizeTabId(tabId) {
    return String(tabId || 'home').replace(/^tab-/, '');
  }

  function switchTab(tabId, options) {
    var normalized = normalizeTabId(tabId);
    var validTabs = ['home', 'cram', 'killer', 'bank', 'speak', 'practice', 'roadmap'];
    if (validTabs.indexOf(normalized) === -1) normalized = 'home';

    if (activeTab === 'practice' && normalized !== 'practice' && global.OPIC_VIEWS_PRACTICE && global.OPIC_VIEWS_PRACTICE.onLeave) global.OPIC_VIEWS_PRACTICE.onLeave();
    activeTab = normalized;

    if (global.OPIC_SPEECH && typeof global.OPIC_SPEECH.stop === 'function') {
      global.OPIC_SPEECH.stop();
    }

    var buttons = doc.querySelectorAll('.nav-tab[data-tab]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isMatch = btn.getAttribute('data-tab') === normalized;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      if (isMatch && btn.scrollIntoView) {
        try { btn.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { /* ignore */ }
      }
    }

    for (var t = 0; t < validTabs.length; t++) {
      var key = validTabs[t];
      var panel = doc.getElementById('panel-' + key);
      if (!panel) continue;
      var show = key === normalized;
      panel.classList.toggle('is-active', show);
      if (show) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    }

    if (normalized === 'bank' && global.OPIC_VIEWS_GUIDE) {
      if (typeof global.OPIC_VIEWS_GUIDE.renderBank === 'function') {
        global.OPIC_VIEWS_GUIDE.renderBank(options);
      }
    }

    if (normalized === 'practice' && global.OPIC_VIEWS_PRACTICE && typeof global.OPIC_VIEWS_PRACTICE.render === 'function') {
      global.OPIC_VIEWS_PRACTICE.render(options);
    }

    if (normalized === 'roadmap' && global.OPIC_VIEWS_GUIDE && typeof global.OPIC_VIEWS_GUIDE.renderRoadmap === 'function') {
      global.OPIC_VIEWS_GUIDE.renderRoadmap();
    }

    if (global.OPIC_VIEWS_KILLER && typeof global.OPIC_VIEWS_KILLER.onTabShown === 'function') {
      global.OPIC_VIEWS_KILLER.onTabShown(normalized);
    }

    if (!options || !options.questionId) {
      try { global.scrollTo({ top: 0 }); } catch (e) { /* ignore */ }
    }
  }

  function bindEvents() {
    var controls = doc.getElementById('customizer-controls');
    if (controls) {
      controls.addEventListener('change', function (e) {
        var target = e.target;
        if (!target) return;
        var key = target.getAttribute('data-profile-key');
        if (key) {
          var patch = {};
          patch[key] = target.value;
          setProfile(patch);
          toast('내 상황에 맞게 만능패턴이 업데이트되었습니다.');
        }
      });
    }

    var toggle = doc.getElementById('customizer-toggle');
    var bar = doc.getElementById('situation-customizer');
    if (toggle && bar) {
      toggle.addEventListener('click', function () {
        var collapsed = bar.classList.toggle('is-collapsed');
        toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }

    var nav = doc.getElementById('main-nav');
    if (nav) {
      nav.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.nav-tab[data-tab]') : null;
        if (!btn) return;
        switchTab(btn.getAttribute('data-tab'));
      });
    }
  }

  function init() {
    syncCustomizerControls();
    bindEvents();
    updateHeaderStats();

    if (global.OPIC_VIEWS_GUIDE && typeof global.OPIC_VIEWS_GUIDE.renderAll === 'function') {
      global.OPIC_VIEWS_GUIDE.renderAll();
    }
    if (global.OPIC_VIEWS_PRACTICE && typeof global.OPIC_VIEWS_PRACTICE.render === 'function') {
      global.OPIC_VIEWS_PRACTICE.render();
    }
    if (global.OPIC_VIEWS_KILLER) {
      global.OPIC_VIEWS_KILLER.init();
      global.OPIC_VIEWS_KILLER.renderAll();
    }
  }

  global.OPIC_APP = {
    getProfile: getProfile,
    setProfile: setProfile,
    resolvePattern: resolvePattern,
    resolvePatternHtml: resolvePatternHtml,
    renderPatternText: resolvePattern, // alias for convenience
    getProgress: getProgress,
    toggleTask: toggleTask,
    isDayDone: isDayDone,
    toggleDayDone: toggleDayDone,
    isMastered: isMastered,
    toggleMastered: toggleMastered,
    saveMockResult: saveMockResult,
    switchTab: switchTab,
    toast: toast,
    onProfileChange: onProfileChange,
    updateHeaderStats: updateHeaderStats,
    getActiveTab: function () { return activeTab; }
  };

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window, document);
