/* ============================================================
   مِرقاة — منطق التطبيق (بدون أي مكتبات خارجية، يعمل محليًا)
   يعتمد على window.SUBJECT_BANK القادم من js/subjects-data.js
   ============================================================ */
(function () {
  'use strict';

  var BANK = (window.SUBJECT_BANK && Array.isArray(window.SUBJECT_BANK.subjects)) ? window.SUBJECT_BANK : { subjects: [] };
  /* بنوك القوانين: سجل عام window.LAW_BANKS (مفتاحه subjectId)، مع توافق خلفي مع window.PHYSICS_LAWS */
  var LAW_BANKS = (function () {
    var out = [], seen = {};
    function add(bank, key) {
      if (!bank || !Array.isArray(bank.laws) || !bank.laws.length) return;
      var sid = bank.subjectId || key || 'physics';
      if (seen[sid]) return;
      seen[sid] = 1;
      bank.subjectId = sid;
      out.push(bank);
    }
    var reg = window.LAW_BANKS;
    if (reg && typeof reg === 'object' && !Array.isArray(reg)) {
      Object.keys(reg).forEach(function (k) { add(reg[k], k); });
    } else if (Array.isArray(reg)) {
      reg.forEach(function (b) { add(b, b && b.subjectId); });
    }
    add(window.PHYSICS_LAWS, 'physics');
    return out;
  })();
  LAW_BANKS.forEach(function (bank) {
    BANK.subjects.forEach(function (s) {
      if (s.id === bank.subjectId && !(s.laws && s.laws.length)) {
        s.laws = bank.laws;
        s.lawQuestions = bank.questions || [];
        s.lawSource = bank.source || {};
      }
    });
  });
  var LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز'];
  var SOL_TAGS = ['القانون', 'التعويض', 'الناتج'];
  var ICONS = {
    check: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    checkCircle: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    xCircle: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',
    arrowLeft: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
  };
  var KEYS = {
    settings: 'mirqah:settings',
    history: 'mirqah:history',
    bookmarks: 'mirqah:bookmarks',
    theme: 'mirqah:theme'
  };

  /* ---------- تخزين آمن ---------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* وضع التصفح الخاص */ }
  }
  function removeKey(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtClock(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return h > 0 ? h + ':' + pad(m) + ':' + pad(sec) : pad(m) + ':' + pad(sec);
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function shuffleArr(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- الحالة ---------- */
  var state = {
    subjects: BANK.subjects,
    subject: null,
    mode: 'practice',
    selectedTopics: {},
    count: 20,
    countAll: false,
    minutes: 30,
    shuffle: true,
    quiz: null,
    reviewFilter: 'all',
    history: load(KEYS.history, []),
    bookmarks: {},
    homeTab: 'bank',
    confirmCb: null
  };
  if (!Array.isArray(state.history)) state.history = [];
  var bm = load(KEYS.bookmarks, {});
  state.bookmarks = (bm && typeof bm === 'object' && !Array.isArray(bm)) ? bm : {};

  function activeSubjects() { return state.subjects.filter(function (s) { return !s.comingSoon && s.questions && s.questions.length; }); }
  function topicTitle(subject, id) {
    for (var i = 0; i < subject.topics.length; i++) if (subject.topics[i].id === id) return subject.topics[i].title;
    return id;
  }
  function unitOfTopic(subject, topicId) {
    for (var i = 0; i < subject.units.length; i++) if (subject.units[i].topics.indexOf(topicId) !== -1) return subject.units[i].title;
    return '';
  }
  function bookmarkSet(subjectId) {
    var o = state.bookmarks[subjectId];
    if (!o || typeof o !== 'object') o = {};
    return o;
  }
  function isBookmarked(subjectId, qid) { return !!bookmarkSet(subjectId)[qid]; }
  function toggleBookmark(subjectId, qid) {
    var o = bookmarkSet(subjectId);
    if (o[qid]) delete o[qid]; else o[qid] = 1;
    state.bookmarks[subjectId] = o;
    save(KEYS.bookmarks, state.bookmarks);
    return !!o[qid];
  }
  function hasLaws(subj) { return !!(subj && subj.laws && subj.laws.length); }
  function lawById(subj, id) {
    if (!hasLaws(subj)) return null;
    for (var i = 0; i < subj.laws.length; i++) if (subj.laws[i].id === id) return subj.laws[i];
    return null;
  }
  function lawTitle(subj, id) { var l = lawById(subj, id); return l ? l.name : 'قانون'; }
  function lawsLabel(subj) { return 'قوانين ' + (subj && subj.title ? subj.title : ''); }
  function lawOrigin(subj) { return (subj && subj.lawSource && subj.lawSource.origin) ? subj.lawSource.origin : 'كتاب 1448'; }
  function subjectById(id) {
    for (var i = 0; i < state.subjects.length; i++) if (state.subjects[i].id === id) return state.subjects[i];
    return null;
  }

  /* ---------- رسم الصيغ الرياضية (KaTeX محلي) ---------- */
  function renderMath(tex, display) {
    if (window.katex && window.katex.renderToString) {
      try {
        return window.katex.renderToString(String(tex == null ? '' : tex), {
          displayMode: !!display,
          throwOnError: false,
          strict: 'ignore',
          trust: false
        });
      } catch (e) {}
    }
    return '<span class="math-fallback">' + esc(tex) + '</span>';
  }
  function renderRich(text) {
    var s = String(text == null ? '' : text);
    var out = '', last = 0, m;
    var re = /\$([^$]+)\$/g;
    while ((m = re.exec(s))) {
      out += esc(s.slice(last, m.index)) + '<span class="math-inline" dir="ltr">' + renderMath(m[1], false) + '</span>';
      last = m.index + m[0].length;
    }
    out += esc(s.slice(last));
    return out;
  }
  function isMathText(q) { return !!(q && (q.prompt || q.options)); }
  function optionCount(q) {
    if (isMathText(q)) return Math.max(2, Math.min((q.options || []).length, LETTERS.length));
    return Math.max(2, Math.min(q.choices || 4, LETTERS.length));
  }
  function questionTopicTitle(subj, q) {
    if (q.lawId) return lawTitle(subj, q.lawId);
    return topicTitle(subj, q.topic);
  }
  function renderSolution(q) {
    if (!q || !q.solution || !q.solution.length) return '';
    var steps = q.solution.map(function (line, i) {
      return '<div class="solution-step"><span class="sol-tag">' + (SOL_TAGS[i] || 'خطوة') + '</span><span>' + renderRich(line) + '</span></div>';
    }).join('');
    return '<div class="solution" aria-label="الحل المختصر"><p class="solution-title">الحل المختصر</p>' + steps + '</div>';
  }

  /* ---------- الإعدادات المحفوظة ---------- */
  function loadSettings() {
    var s = load(KEYS.settings, {}) || {};
    var act = activeSubjects();
    var subj = null;
    if (s.subjectId) subj = state.subjects.filter(function (x) { return x.id === s.subjectId && !x.comingSoon && x.questions.length; })[0] || null;
    if (!subj) subj = act[0] || state.subjects[0] || null;
    state.subject = subj;
    state.mode = (s.mode === 'exam') ? 'exam' : 'practice';
    state.minutes = clampInt(s.minutes, 1, 300, 30);
    state.shuffle = s.shuffle !== false;
    state.countAll = s.countAll === true;
    state.count = clampInt(s.count, 1, 500, 20);
    state.homeTab = s.homeTab === 'laws' ? 'laws' : 'bank';
    state.selectedTopics = {};
    if (subj) {
      var validIds = subj.topics.map(function (t) { return t.id; });
      var saved = Array.isArray(s.topicsBySubject && s.topicsBySubject[subj.id]) ? s.topicsBySubject[subj.id] : null;
      if (saved) state.selectedTopics[subj.id] = saved.filter(function (id) { return validIds.indexOf(id) !== -1; });
      else state.selectedTopics[subj.id] = validIds.slice();
      if (!state.selectedTopics[subj.id].length) state.selectedTopics[subj.id] = validIds.slice();
    }
  }
  function saveSettings() {
    save(KEYS.settings, {
      subjectId: state.subject ? state.subject.id : null,
      mode: state.mode,
      count: state.count,
      countAll: state.countAll,
      minutes: state.minutes,
      shuffle: state.shuffle,
      homeTab: state.homeTab,
      topicsBySubject: state.selectedTopics
    });
  }
  function clampInt(v, min, max, fallback) {
    v = parseInt(v, 10);
    if (isNaN(v)) v = fallback;
    return Math.min(max, Math.max(min, v));
  }
  function selectedTopicsFor(subject) {
    if (!state.selectedTopics[subject.id]) state.selectedTopics[subject.id] = subject.topics.map(function (t) { return t.id; });
    return state.selectedTopics[subject.id];
  }
  function availableQuestions() {
    var subj = state.subject;
    if (!subj) return [];
    var sel = selectedTopicsFor(subj);
    return subj.questions.filter(function (q) { return sel.indexOf(q.topic) !== -1; });
  }

  /* ---------- المظهر ---------- */
  function applyTheme(theme) {
    var dark = theme === 'dark';
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    var btn = $('themeBtn');
    if (btn) {
      btn.setAttribute('aria-label', dark ? 'تبديل الوضع النهاري' : 'تبديل الوضع الليلي');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0f1513' : '#f1ece2');
  }

  /* ---------- التنقل بين الشاشات ---------- */
  function showView(id) {
    ['homeView', 'quizView', 'resultView'].forEach(function (v) {
      var el = $(v);
      if (el) el.hidden = (v !== id);
    });
    var fbtn = $('focusBtn');
    if (fbtn) fbtn.hidden = (id !== 'quizView');
    if (id !== 'quizView') closeFocus(false);
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ---------- الصفحة الرئيسية ---------- */
  function renderHome() {
    var subj = state.subject;
    if (!subj) return;
    if (!hasLaws(subj)) state.homeTab = 'bank';
    $('heroTitle').innerHTML = 'اختبر نفسك في <span class="hero-accent">' + esc(subj.title) + '</span>';
    var kicker = $('heroKicker');
    if (kicker) kicker.textContent = subj.subtitle || '';
    $('heroDesc').textContent = subj.description || '';
    var heroLaws = $('heroLaws');
    if (heroLaws) heroLaws.hidden = !hasLaws(subj);
    renderHeroPreview(subj);
    var topicCount = subj.topics.length;
    var qCount = subj.questions.length;
    var unitCount = subj.units.length;
    $('heroStats').innerHTML =
      '<div class="hero-stat"><b>' + qCount + '</b><span>سؤالًا مصوّرًا</span></div>' +
      '<div class="hero-stat"><b>' + unitCount + '</b><span>وحدات</span></div>' +
      '<div class="hero-stat"><b>' + topicCount + '</b><span>درسًا</span></div>';
    var fsrc = $('footerSource');
    if (fsrc) fsrc.textContent = (subj.source && subj.source.label) ? subj.source.label : subj.title;

    // الوضع
    var mp = $('modePractice'), me = $('modeExam');
    mp.classList.toggle('active', state.mode === 'practice');
    me.classList.toggle('active', state.mode === 'exam');
    mp.setAttribute('aria-selected', state.mode === 'practice' ? 'true' : 'false');
    me.setAttribute('aria-selected', state.mode === 'exam' ? 'true' : 'false');

    // الوحدات والدروس
    var sel = selectedTopicsFor(subj);
    var counts = {};
    subj.questions.forEach(function (q) { counts[q.topic] = (counts[q.topic] || 0) + 1; });
    var html = '';
    var placed = {};
    subj.units.forEach(function (unit) {
      var topics = unit.topics.filter(function (tid) { return subj.topics.some(function (t) { return t.id === tid; }); });
      if (!topics.length) return;
      var unitTotal = 0;
      var chips = '';
      topics.forEach(function (tid) {
        placed[tid] = true;
        var n = counts[tid] || 0;
        unitTotal += n;
        var checked = sel.indexOf(tid) !== -1;
        chips += '<label class="topic-chip"><input type="checkbox" data-topic="' + esc(tid) + '"' + (checked ? ' checked' : '') + (n ? '' : ' disabled') + '>' +
          '<span>' + esc(topicTitle(subj, tid)) + '<em>' + n + '</em></span></label>';
      });
      html += '<div class="unit"><div class="unit-head"><h4>' + esc(unit.title) + '</h4><span class="unit-count">' + unitTotal + ' سؤالًا</span></div>' +
        '<div class="topic-list">' + chips + '</div></div>';
    });
    // أي درس غير مصنّف داخل وحدة
    var orphans = subj.topics.filter(function (t) { return !placed[t.id]; });
    if (orphans.length) {
      var chips2 = '';
      orphans.forEach(function (t) {
        var n = counts[t.id] || 0;
        chips2 += '<label class="topic-chip"><input type="checkbox" data-topic="' + esc(t.id) + '"' + (sel.indexOf(t.id) !== -1 ? ' checked' : '') + (n ? '' : ' disabled') + '>' +
          '<span>' + esc(t.title) + '<em>' + n + '</em></span></label>';
      });
      html += '<div class="unit"><div class="unit-head"><h4>دروس أخرى</h4></div><div class="topic-list">' + chips2 + '</div></div>';
    }
    $('unitList').innerHTML = html;

    // الإعدادات الرقمية
    $('shuffleQuestions').checked = state.shuffle;
    $('minutesInput').value = state.minutes;
    syncCounters();

    // المواد
    var sl = '';
    state.subjects.forEach(function (s) {
      var isActive = subj && s.id === subj.id;
      var soon = !!s.comingSoon || !s.questions || !s.questions.length;
      sl += '<button type="button" class="subject-item' + (isActive ? ' active' : '') + '" data-subject="' + esc(s.id) + '"' + (soon ? ' disabled' : '') + ' aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
        '<span class="subj-dot" style="background:' + esc(s.accent || '#0f766e') + '">' + esc(String(s.title || '؟').charAt(0)) + '</span>' +
        '<span style="flex:1;min-width:0"><strong>' + esc(s.title) + '</strong><small>' + esc(soon ? (s.subtitle || 'قريبًا') : (s.questions.length + ' سؤالًا · ' + s.topics.length + ' درسًا')) + '</small></span>' +
        (soon ? '<span class="soon">قريبًا</span>' : (isActive ? '<span class="pill">مفعّل</span>' : '')) +
        '</button>';
    });
    $('subjectList').innerHTML = sl;

    renderSubjectStrip();
    renderStats();
    renderLaws();
    syncHomeTabs();
  }

  /* ---------- شريط المواد (hub الاختيار أعلى الصفحة) ---------- */
  function renderSubjectStrip() {
    var wrap = $('subjectStrip');
    if (!wrap) return;
    if (!state.subjects || state.subjects.length < 2) { wrap.hidden = true; wrap.innerHTML = ''; return; }
    var cur = state.subject;
    var html = '';
    state.subjects.forEach(function (s) {
      var isActive = cur && s.id === cur.id;
      var soon = !!s.comingSoon || !s.questions || !s.questions.length;
      html += '<button type="button" class="subject-pill' + (isActive ? ' active' : '') + '" data-subject="' + esc(s.id) + '"' +
        (soon ? ' disabled' : '') + ' aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
        '<span class="subj-dot" style="background:' + esc(s.accent || '#1c5e4b') + '" aria-hidden="true"></span>' +
        '<span class="subject-pill-name">' + esc(s.title) + '</span>' +
        (soon ? '<small class="soon">قريبًا</small>' : '<small>' + s.questions.length + ' سؤالًا</small>') +
        '</button>';
    });
    wrap.innerHTML = html;
    wrap.hidden = false;
  }

  function switchSubject(id) {
    var subj = state.subjects.filter(function (s) { return s.id === id && !s.comingSoon && s.questions && s.questions.length; })[0];
    if (!subj || subj === state.subject) return;
    state.subject = subj;
    selectedTopicsFor(subj);
    saveSettings();
    renderHome();
  }

  /* ---------- معاينة حقيقية في السبّورة ---------- */
  function renderHeroPreview(subj) {
    var box = $('heroPreview');
    if (!box) return;
    /* مادة لها قوانين: صيغة قانون حقيقية + سؤال تدريب منه */
    if (hasLaws(subj) && (subj.lawQuestions || []).length) {
      var law = lawById(subj, 'coulomb') || subj.laws[0];
      var qs = (subj.lawQuestions || []).filter(function (q) { return q.lawId === law.id; });
      if (!qs.length) { box.innerHTML = ''; return; }
      var q = qs.filter(function (x) { return x.id === 'law-coulomb-2'; })[0] || qs[0];
      var opts = (q.options || []).map(function (o, i) {
        var correct = i === q.answer;
        return '<div class="pp-opt' + (correct ? ' is-correct' : '') + '">' +
          '<span class="opt-letter">' + LETTERS[i] + '</span>' +
          '<span class="opt-text">' + renderRich(o) + '</span>' +
          (correct ? ICONS.check : '') + '</div>';
      }).join('');
      var caption = (law.symbols && law.symbols[0] && law.symbols[0].desc) ? law.symbols[0].desc : law.chapter;
      box.innerHTML =
        '<div class="board">' +
          '<div class="board-top"><span class="board-label">' + esc(law.name) + '</span>' +
            '<span class="page-tab">ص <bdi>' + esc(String(law.page)) + '</bdi></span></div>' +
          '<div class="board-formula" dir="ltr">' + renderMath(law.formula, true) + '</div>' +
          '<p class="board-caption">' + renderRich(caption) + '</p>' +
        '</div>' +
        '<div class="paper-preview">' +
          '<div class="pp-head"><span>سؤال تدريب · ' + esc(law.name) + '</span>' +
            '<span class="page-tab">ص <bdi>' + esc(String(q.page)) + '</bdi></span></div>' +
          '<p class="pp-prompt">' + renderRich(q.prompt) + '</p>' +
          '<div class="pp-options">' + opts + '</div>' +
          '<p class="pp-answer">' + ICONS.checkCircle + 'الإجابة الصحيحة: ' + LETTERS[q.answer] + '</p>' +
        '</div>';
      return;
    }
    /* مادة بلا قوانين: اسم المادة وعدد أسئلتها على السبّورة + أول سؤال حقيقي من بنكها */
    if (!subj.questions || !subj.questions.length) { box.innerHTML = ''; return; }
    var all = subj.questions;
    var fq = all.filter(function (x) { return x.image; })[0] || all[0];
    var mathQ = isMathText(fq);
    var body;
    if (mathQ) {
      var fopts = (fq.options || []).map(function (o, i) {
        var okc = i === fq.answer;
        return '<div class="pp-opt' + (okc ? ' is-correct' : '') + '">' +
          '<span class="opt-letter">' + LETTERS[i] + '</span>' +
          '<span class="opt-text">' + renderRich(o) + '</span>' +
          (okc ? ICONS.check : '') + '</div>';
      }).join('');
      body = '<p class="pp-prompt">' + renderRich(fq.prompt) + '</p><div class="pp-options">' + fopts + '</div>';
    } else {
      body = '<div class="pp-image"><img src="' + esc(fq.image) + '" alt="سؤال من بنك ' + esc(subj.title) + '" loading="lazy"></div>';
    }
    box.innerHTML =
      '<div class="board">' +
        '<div class="board-top"><span class="board-label">بنك الأسئلة</span>' +
          '<span class="page-tab">' + esc(String(all.length)) + ' سؤالًا</span></div>' +
        '<div class="board-title">' + esc(subj.title) + '</div>' +
        '<p class="board-caption">' + esc(subj.subtitle || '') + '</p>' +
      '</div>' +
      '<div class="paper-preview">' +
        '<div class="pp-head"><span>سؤال من بنك ' + esc(subj.title) + '</span>' +
          '<span class="page-tab">ص <bdi>' + esc(String(fq.page)) + '</bdi></span></div>' +
        body +
        '<p class="pp-answer">' + ICONS.checkCircle + 'الإجابة الصحيحة: ' + LETTERS[fq.answer] + '</p>' +
      '</div>';
  }

  function syncCounters() {
    var subj = state.subject;
    if (!subj) return;
    var avail = availableQuestions().length;
    var range = $('countRange');
    range.max = Math.max(1, avail);
    if (state.countAll) state.count = avail;
    if (state.count > avail) state.count = avail;
    if (state.count < 1) state.count = 1;
    state.count = Math.min(state.count, Math.max(1, avail));
    range.value = Math.min(state.count, Math.max(1, avail));
    range.disabled = avail === 0;
    $('countOut').textContent = avail === 0 ? 0 : (state.countAll ? avail : Math.min(state.count, avail));
    var effective = state.countAll ? avail : Math.min(state.count, avail);
    $('availablePill').textContent = avail === 0 ? 'لا أسئلة محددة' : (effective + ' من ' + avail + ' سؤالًا');
    Array.prototype.forEach.call($('countPresets').children, function (b) {
      var v = b.getAttribute('data-count');
      var on = v === 'all' ? (state.countAll && avail > 0) : (!state.countAll && parseInt(v, 10) === effective && avail > 0);
      b.classList.toggle('active', on);
    });
    Array.prototype.forEach.call($('minPresets').children, function (b) {
      b.classList.toggle('active', parseInt(b.getAttribute('data-min'), 10) === state.minutes);
    });
    $('startBtn').disabled = avail === 0;
    $('minutesInput').value = state.minutes;
  }

  function renderStats() {
    var subj = state.subject;
    var all = state.history;
    var subjHist = all.filter(function (h) { return h.subjectId === (subj && subj.id) && h.track !== 'laws'; });
    $('statAttempts').textContent = subjHist.length;
    var best = null;
    subjHist.forEach(function (h) { if (best === null || h.pct > best) best = h.pct; });
    $('statBest').textContent = best === null ? '—' : best + '%';
    var bs = bookmarkSet(subj ? subj.id : '');
    var valid = {};
    if (subj) subj.questions.forEach(function (q) { valid[q.id] = 1; });
    var bcount = Object.keys(bs).filter(function (k) { return valid[k]; }).length;
    $('statBookmarks').textContent = bcount;
    if (!subjHist.length) {
      $('recentList').innerHTML = '<div class="recent-empty">لا توجد جلسات بعد. ابدأ أول اختبار.</div>';
    } else {
      $('recentList').innerHTML = subjHist.slice(0, 3).map(function (h) {
        return '<div class="recent-item"><div><b>' + h.pct + '%</b> · ' + h.correct + '/' + h.total +
          '<small>' + (h.mode === 'exam' ? 'اختبار موقوت' : 'تدريب') + ' · ' + fmtDate(h.ts) + '</small></div>' +
          '<span class="pill soft">' + h.correct + ' صحيحة</span></div>';
      }).join('');
    }
  }

  /* ---------- قسم القوانين ---------- */
  function syncHomeTabs() {
    var subj = state.subject;
    var tabs = $('subjectTabs'), bank = $('bankPane'), laws = $('lawsPane');
    if (!tabs || !bank || !laws) return;
    var has = hasLaws(subj);
    tabs.hidden = !has;
    if (!has) state.homeTab = 'bank';
    var showLaws = has && state.homeTab === 'laws';
    bank.hidden = showLaws;
    laws.hidden = !showLaws;
    var bankTab = tabs.querySelector('[data-home-tab="bank"]');
    var lawsTab = tabs.querySelector('[data-home-tab="laws"]');
    if (bankTab && subj) {
      var bsm = bankTab.querySelector('small');
      if (bsm) bsm.textContent = subj.questions.length + ' سؤالًا';
    }
    if (lawsTab && has) {
      var lsm = lawsTab.querySelector('small');
      if (lsm) lsm.textContent = subj.laws.length + ' قوانين · ' + (subj.lawQuestions || []).length + ' سؤالًا';
    }
    Array.prototype.forEach.call(tabs.querySelectorAll('[data-home-tab]'), function (b) {
      var on = b.getAttribute('data-home-tab') === (showLaws ? 'laws' : 'bank');
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function renderLawStats() {
    var subj = state.subject;
    if (!hasLaws(subj)) return;
    var box = $('lawStats');
    if (!box) return;
    var hist = state.history.filter(function (h) { return h.track === 'laws' && h.subjectId === subj.id; });
    var best = null;
    hist.forEach(function (h) { if (best === null || h.pct > best) best = h.pct; });
    var valid = {};
    (subj.lawQuestions || []).forEach(function (q) { valid[q.id] = 1; });
    var bs = bookmarkSet(subj.id);
    var bc = Object.keys(bs).filter(function (k) { return valid[k]; }).length;
    var recent = '';
    if (!hist.length) {
      recent = '<div class="law-recent-empty">لا توجد جلسات قوانين بعد — ابدأ التدريب على أي قانون.</div>';
    } else {
      recent = hist.slice(0, 2).map(function (h) {
        return '<div class="law-recent-item"><span><b>' + h.pct + '%</b> · ' + esc(h.scopeTitle || 'تدريب شامل') +
          ' <small>(' + h.correct + '/' + h.total + ')</small></span><small>' + fmtDate(h.ts) + '</small></div>';
      }).join('');
    }
    box.innerHTML =
      '<div class="law-stat-tiles">' +
        '<div class="law-stat-tile"><b>' + hist.length + '</b><small>جلسة قوانين</small></div>' +
        '<div class="law-stat-tile"><b>' + (best === null ? '—' : best + '%') + '</b><small>أفضل نتيجة</small></div>' +
        '<div class="law-stat-tile"><b>' + bc + '</b><small>أسئلة محفوظة</small></div>' +
      '</div>' +
      '<div class="law-recent"><span class="law-recent-title">آخر جلسات القوانين</span>' + recent + '</div>';
  }

  function renderLaws() {
    var subj = state.subject;
    if (!hasLaws(subj)) return;
    var laws = subj.laws;
    var qs = subj.lawQuestions || [];
    var source = subj.lawSource || {};
    var origin = lawOrigin(subj);
    var per = laws.length ? Math.round(qs.length / laws.length) : 0;
    var eb = $('lawsEyebrow');
    if (eb) eb.textContent = source.eyebrow || subj.title;
    var lt = $('lawsTitle');
    if (lt) lt.textContent = lawsLabel(subj);
    var ll = $('lawsLede');
    if (ll) ll.textContent = source.lede || 'قوانين المادة بصيغها الرياضية وحدودها، ومع كل قانون ' + per + ' أسئلة تدريب نصية بحلول مختصرة.';
    var stats = $('lawHeroStats');
    if (stats) {
      stats.innerHTML =
        '<div class="hero-stat"><b>' + laws.length + '</b><span>قوانين</span></div>' +
        '<div class="hero-stat"><b>' + qs.length + '</b><span>سؤال تدريب</span></div>' +
        '<div class="hero-stat"><b>' + per + '</b><span>أسئلة لكل قانون</span></div>';
    }
    var countEl = $('allLawsCount');
    if (countEl) countEl.textContent = '(' + qs.length + ' سؤالًا)';
    var src = $('lawsSource');
    if (src) {
      src.innerHTML = 'المصدر: <strong>' + esc(source.label || subj.title) + '</strong> — ' +
        esc(source.note || 'تم التحقق من الصيغ وأرقام الصفحات وفق المصدر الرسمي.');
    }
    var html = '';
    laws.forEach(function (law, idx) {
      var count = qs.filter(function (q) { return q.lawId === law.id; }).length;
      var syms = (law.symbols || []).map(function (s) {
        return '<li><span class="law-sym">' + renderMath(s.sym, false) + '</span><span>' +
          renderRich(s.desc) + (s.unit ? ' <em>(' + esc(s.unit) + ')</em>' : '') + '</span></li>';
      }).join('');
      html += '<article class="law-card" data-law="' + esc(law.id) + '">' +
        '<div class="law-card-head">' +
          '<div class="law-title-wrap"><span class="law-index" aria-hidden="true">' + (idx + 1) + '</span>' +
            '<div><h3>' + esc(law.name) + '</h3><span class="law-chapter">' + esc(law.chapter) + '</span></div>' +
          '</div>' +
          '<span class="law-page" title="صفحة الكتاب" aria-label="صفحة الكتاب ' + esc(String(law.page)) + '"><small>ص</small><bdi>' + esc(String(law.page)) + '</bdi></span>' +
        '</div>' +
        '<div class="law-formula" dir="ltr">' + renderMath(law.formula, true) + '</div>' +
        '<ul class="law-symbols">' + syms + '</ul>' +
        (law.note ? '<p class="law-note">' + renderRich(law.note) + '</p>' : '') +
        '<div class="law-card-foot">' +
          '<span class="law-meta"><span class="verified">' + ICONS.check + 'متحقَّق من ' + esc(origin) + '</span> · ' + count + ' أسئلة</span>' +
          '<button type="button" class="primary-btn law-start-btn" data-law-start="' + esc(law.id) + '">تدرّب على هذا القانون</button>' +
        '</div>' +
      '</article>';
    });
    var grid = $('lawsGrid');
    if (grid) grid.innerHTML = html;
    renderLawStats();
  }

  /* ---------- بدء الجلسة ---------- */
  function filterQuestions() {
    var list = availableQuestions();
    if (state.shuffle) list = shuffleArr(list);
    var avail = availableQuestions().length;
    var n = state.countAll ? avail : Math.min(state.count, avail);
    return list.slice(0, Math.max(0, n));
  }

  function startQuiz(questions, modeOverride, ctx) {
    var subj = state.subject;
    if (!subj || !questions.length) return;
    var mode = modeOverride || state.mode;
    var items = questions.map(function (q) {
      return { q: q, chosen: null, marked: isBookmarked(subj.id, q.id), correct: null };
    });
    var track = (ctx && ctx.track === 'laws') ? 'laws' : 'bank';
    var scope = (track === 'laws' && ctx && ctx.scope) ? ctx.scope : null;
    var scopeTitle = (track === 'laws' && ctx && ctx.scopeTitle) ? ctx.scopeTitle : null;
    state.quiz = {
      subjectId: subj.id,
      subject: subj,
      track: track,
      scope: scope,
      scopeTitle: scopeTitle,
      title: track === 'laws' ? (lawsLabel(subj) + ' · ' + (scopeTitle || 'تدريب شامل')) : subj.title,
      mode: mode,
      items: items,
      idx: 0,
      startedAt: Date.now(),
      durationMs: state.minutes * 60000,
      endsAt: mode === 'exam' ? Date.now() + state.minutes * 60000 : null,
      timerId: null,
      submitted: false
    };
    state.reviewFilter = 'all';
    showView('quizView');
    renderQuestion();
    startTimer();
  }

  function startLawQuiz(scope) {
    var subj = state.subject;
    if (!hasLaws(subj)) return;
    var qs;
    if (scope === 'all') qs = shuffleArr(subj.lawQuestions || []);
    else qs = (subj.lawQuestions || []).filter(function (q) { return q.lawId === scope; });
    if (!qs.length) return;
    var law = scope === 'all' ? null : lawById(subj, scope);
    state.homeTab = 'laws';
    saveSettings();
    startQuiz(qs, 'practice', {
      track: 'laws',
      scope: scope,
      scopeTitle: law ? law.name : 'تدريب شامل'
    });
  }

  function startTimer() {
    stopTimer();
    var quiz = state.quiz;
    if (!quiz) return;
    tickTimer();
    quiz.timerId = setInterval(tickTimer, 500);
  }
  function stopTimer() {
    if (state.quiz && state.quiz.timerId) clearInterval(state.quiz.timerId);
    if (state.quiz) state.quiz.timerId = null;
  }
  function tickTimer() {
    var quiz = state.quiz;
    if (!quiz || quiz.submitted) return;
    var now = Date.now();
    var box = $('timerBox'), txt = $('timerText');
    if (quiz.mode === 'exam') {
      var rem = Math.max(0, quiz.endsAt - now);
      txt.textContent = fmtClock(rem);
      box.classList.toggle('warn', rem <= 60000);
      if (rem <= 0) { finishQuiz(true); }
    } else {
      txt.textContent = fmtClock(now - quiz.startedAt);
      box.classList.remove('warn');
    }
  }

  /* ---------- عرض السؤال ---------- */
  function currentItem() {
    var quiz = state.quiz;
    return quiz ? quiz.items[quiz.idx] : null;
  }

  function renderQuestion() {
    var quiz = state.quiz;
    if (!quiz) return;
    var subj = quiz.subject;
    var item = currentItem();
    var q = item.q;
    var total = quiz.items.length;
    var last = quiz.idx === total - 1;
    var answered = item.chosen !== null;
    var revealed = quiz.mode === 'practice' && answered;

    $('quizModePill').textContent = quiz.mode === 'exam' ? 'اختبار موقوت' : 'تدريب';
    $('qCurrent').textContent = quiz.idx + 1;
    $('qTotal').textContent = total;
    $('progressFill').style.width = (((quiz.idx + 1) / total) * 100) + '%';

    var tTitle = questionTopicTitle(subj, q);
    var uTitle = q.lawId ? lawsLabel(subj) : unitOfTopic(subj, q.topic);
    $('questionTopic').textContent = uTitle ? (tTitle + ' · ' + uTitle) : tTitle;
    $('questionOrigin').textContent = (q.lawId ? (lawOrigin(subj) + ' · صفحة ') : ((q.origin || 'الملخص') + ' · صفحة ')) + q.page;

    var mathQ = isMathText(q);
    var qText = $('questionText'), fig = $('questionFigure'), zh = $('zoomHint');
    if (qText) { qText.hidden = !mathQ; if (mathQ) qText.innerHTML = renderRich(q.prompt); }
    if (fig) {
      fig.hidden = mathQ;
      if (!mathQ) {
        var img = $('questionImage');
        img.src = q.image;
        img.alt = 'السؤال ' + (quiz.idx + 1) + ' — ' + tTitle;
      }
    }
    if (zh) zh.hidden = mathQ;

    // الحفظ
    var bbtn = $('bookmarkBtn');
    bbtn.setAttribute('aria-pressed', item.marked ? 'true' : 'false');
    $('bookmarkLabel').textContent = item.marked ? 'محفوظ' : 'حفظ السؤال';

    // الاختيارات
    var n = optionCount(q);
    var cb = '';
    for (var i = 0; i < n; i++) {
      var cls = 'choice-btn';
      var disabled = false;
      if (revealed) {
        disabled = true;
        if (i === q.answer) cls += ' correct';
        else if (i === item.chosen) cls += ' wrong';
        else cls += ' dim';
        if (i === q.answer && i === item.chosen) cls += ' selected';
      } else if (item.chosen === i) {
        cls += ' selected';
      }
      cb += '<button type="button" class="' + cls + '" data-choice="' + i + '"' + (disabled ? ' disabled' : '') +
        ' aria-label="الاختيار ' + LETTERS[i] + '"' + ((revealed || item.chosen === i) ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' +
        '<span class="letter">' + LETTERS[i] + '</span>' +
        '<span class="choice-text' + (mathQ ? ' is-math' : '') + '">' + (mathQ ? renderRich(q.options[i]) : ('الاختيار ' + LETTERS[i])) + '</span></button>';
    }
    $('choiceButtons').className = 'choice-buttons' + (mathQ ? ' math-choices' : '');
    $('choiceButtons').innerHTML = cb;

    // التغذية الراجعة
    var fb = $('feedback');
    if (quiz.mode === 'practice' && answered) {
      fb.hidden = false;
      if (item.correct) {
        fb.className = 'feedback ok';
        fb.innerHTML = '<span class="fb-line">' + ICONS.checkCircle + 'الإجابة صحيحة</span>' + renderSolution(q);
      } else {
        fb.className = 'feedback bad';
        fb.innerHTML = '<span class="fb-line">' + ICONS.xCircle + 'الإجابة غير صحيحة · الصحيح: ' + LETTERS[q.answer] + '</span>' + renderSolution(q);
      }
    } else {
      fb.hidden = true;
      fb.className = 'feedback';
      fb.innerHTML = '';
    }

    $('answerLabel').textContent = revealed
      ? (item.correct ? 'إجابتك صحيحة' : 'إجابتك غير صحيحة')
      : (quiz.mode === 'exam' ? 'اختر الإجابة الصحيحة (يمكنك تغييرها قبل التسليم)' : 'اختر الإجابة الصحيحة');

    // الأزرار
    $('prevBtn').disabled = quiz.idx === 0;
    $('prevBtnM').disabled = quiz.idx === 0;
    $('nextBtn').hidden = (quiz.mode === 'exam' && last);
    $('submitBtn').hidden = !(quiz.mode === 'exam' && last);
    if (quiz.mode === 'practice') {
      $('nextBtn').innerHTML = '<span>' + (last ? 'عرض النتيجة' : 'السؤال التالي') + '</span>' + ICONS.arrowLeft;
      $('nextBtnM').textContent = last ? 'عرض النتيجة' : 'التالي';
    } else {
      $('nextBtn').innerHTML = '<span>السؤال التالي</span>' + ICONS.arrowLeft;
      $('nextBtnM').textContent = last ? 'تسليم الاختبار' : 'التالي';
    }

    renderPalette();
    if (isFocusOpen()) renderFocus();
  }

  /* ---------- وضع التركيز: صورة/نص السؤال + الاختيارات + السابق/التالي فقط ---------- */
  function isFocusOpen() {
    var o = $('focusOverlay');
    return !!(o && !o.hidden);
  }

  function openFocus() {
    var quiz = state.quiz, o = $('focusOverlay');
    if (!quiz || quiz.submitted || !o) return;
    o.hidden = false;
    o.setAttribute('tabindex', '-1');
    document.body.classList.add('focus-on');
    var btn = $('focusBtn');
    if (btn) btn.setAttribute('aria-pressed', 'true');
    renderFocus();
    try { o.focus({ preventScroll: true }); } catch (e) { try { o.focus(); } catch (e2) {} }
  }

  function closeFocus(restore) {
    var o = $('focusOverlay');
    if (!o || o.hidden) return;
    o.hidden = true;
    document.body.classList.remove('focus-on');
    var btn = $('focusBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      if (restore !== false) { try { btn.focus({ preventScroll: true }); } catch (e) {} }
    }
  }

  function toggleFocus() {
    if (isFocusOpen()) closeFocus(); else openFocus();
  }

  function renderFocus() {
    var quiz = state.quiz, o = $('focusOverlay');
    if (!quiz || !o || o.hidden) return;
    var subj = quiz.subject;
    var item = currentItem();
    if (!item) return;
    var q = item.q;
    var total = quiz.items.length;
    var last = quiz.idx === total - 1;
    var answered = item.chosen !== null;
    var revealed = quiz.mode === 'practice' && answered;
    var mathQ = isMathText(q);

    $('focusCurrent').textContent = quiz.idx + 1;
    $('focusTotal').textContent = total;

    // السؤال: صورة مقصوصة أو نص (القوانين)
    var fig = $('focusFigure'), img = $('focusImage'), txt = $('focusText');
    if (mathQ) {
      if (fig) fig.hidden = true;
      if (img) { img.removeAttribute('src'); img.alt = ''; }
      if (txt) { txt.hidden = false; txt.innerHTML = '<div class="focus-prompt">' + renderRich(q.prompt) + '</div>'; }
    } else {
      if (txt) { txt.hidden = true; txt.innerHTML = ''; }
      if (fig) fig.hidden = false;
      if (img) {
        img.src = q.image;
        img.alt = 'السؤال ' + (quiz.idx + 1) + ' — ' + questionTopicTitle(subj, q);
      }
    }

    // الاختيارات
    var n = optionCount(q);
    var cb = '';
    for (var i = 0; i < n; i++) {
      var cls = 'focus-choice';
      var disabled = false;
      if (revealed) {
        disabled = true;
        if (i === q.answer) cls += ' correct';
        else if (i === item.chosen) cls += ' wrong';
        else cls += ' dim';
        if (i === q.answer && i === item.chosen) cls += ' selected';
      } else if (item.chosen === i) {
        cls += ' selected';
      }
      cb += '<button type="button" class="' + cls + '" data-focus-choice="' + i + '"' + (disabled ? ' disabled' : '') +
        ' aria-label="الاختيار ' + LETTERS[i] + '" aria-pressed="' + ((revealed || item.chosen === i) ? 'true' : 'false') + '">' +
        '<span class="letter">' + LETTERS[i] + '</span>' +
        (mathQ ? '<span class="choice-text">' + renderRich(q.options[i]) + '</span>' : '') + '</button>';
    }
    var fc = $('focusChoices');
    if (fc) {
      fc.className = 'focus-choices' + (mathQ ? ' is-math' : '');
      fc.innerHTML = cb;
    }

    // التغذية الراجعة في التدريب (بدون الحل، حتى لا يتشتت التركيز)
    var ffb = $('focusFeedback');
    if (ffb) {
      if (revealed) {
        ffb.hidden = false;
        if (item.correct) {
          ffb.className = 'focus-feedback ok';
          ffb.innerHTML = ICONS.checkCircle + 'الإجابة صحيحة';
        } else {
          ffb.className = 'focus-feedback bad';
          ffb.innerHTML = ICONS.xCircle + 'الإجابة غير صحيحة · الصحيح: ' + LETTERS[q.answer];
        }
      } else {
        ffb.hidden = true;
        ffb.className = 'focus-feedback';
        ffb.innerHTML = '';
      }
    }

    // أزرار التنقل
    var fp = $('focusPrev');
    if (fp) fp.disabled = quiz.idx === 0;
    var fn = $('focusNext'), fs = $('focusSubmit');
    if (fn) {
      fn.hidden = (quiz.mode === 'exam' && last);
      fn.innerHTML = quiz.mode === 'practice'
        ? '<span>' + (last ? 'عرض النتيجة' : 'السؤال التالي') + '</span>' + ICONS.arrowLeft
        : '<span>السؤال التالي</span>' + ICONS.arrowLeft;
    }
    if (fs) fs.hidden = !(quiz.mode === 'exam' && last);
  }

  function renderPalette() {
    var quiz = state.quiz;
    if (!quiz) return;
    var html = '';
    quiz.items.forEach(function (it, i) {
      var cls = 'palette-btn';
      if (it.chosen !== null) cls += ' answered';
      if (it.marked) cls += ' marked';
      if (quiz.mode === 'practice' && it.chosen !== null) cls += it.correct ? ' correct' : ' wrong';
      if (i === quiz.idx) cls += ' current';
      html += '<button type="button" class="' + cls + '" data-goto="' + i + '" aria-label="السؤال ' + (i + 1) + (it.chosen !== null ? ' — تمت الإجابة' : ' — بدون إجابة') + (it.marked ? ' — محفوظ' : '') + '"' + (i === quiz.idx ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button>';
    });
    $('palette').innerHTML = html;
  }

  /* ---------- التفاعل داخل الاختبار ---------- */
  function chooseOption(i) {
    var quiz = state.quiz;
    if (!quiz || quiz.submitted) return;
    var item = currentItem();
    if (!item) return;
    var n = optionCount(item.q);
    if (i < 0 || i >= n) return;
    if (quiz.mode === 'practice' && item.chosen !== null) return; // لا تغيير بعد كشف الإجابة
    if (item.chosen === i) return;
    item.chosen = i;
    item.correct = (i === item.q.answer);
    renderQuestion();
  }

  function goTo(idx) {
    var quiz = state.quiz;
    if (!quiz) return;
    if (idx < 0 || idx >= quiz.items.length) return;
    quiz.idx = idx;
    renderQuestion();
  }

  function goNext() {
    var quiz = state.quiz;
    if (!quiz) return;
    var last = quiz.idx === quiz.items.length - 1;
    if (quiz.mode === 'exam') {
      if (last) askSubmit(); else goTo(quiz.idx + 1);
    } else {
      if (last) finishQuiz(); else goTo(quiz.idx + 1);
    }
  }
  function goPrev() { var quiz = state.quiz; if (quiz) goTo(quiz.idx - 1); }

  function askSubmit() {
    var quiz = state.quiz;
    if (!quiz || quiz.submitted) return;
    var blank = quiz.items.filter(function (it) { return it.chosen === null; }).length;
    if (blank > 0) {
      askConfirm({
        title: 'تسليم الاختبار؟',
        text: 'لديك ' + blank + ' سؤالًا دون إجابة. ستُحتسب هذه الأسئلة متروكة، ولن تتمكن من تعديل إجاباتك بعد التسليم.',
        okLabel: 'تسليم الاختبار',
        danger: false,
        onOk: function () { finishQuiz(); }
      });
    } else {
      finishQuiz();
    }
  }

  function toggleMark() {
    var quiz = state.quiz;
    if (!quiz) return;
    var item = currentItem();
    item.marked = !item.marked;
    var on = toggleBookmark(quiz.subjectId, item.q.id);
    item.marked = on;
    var bbtn = $('bookmarkBtn');
    bbtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    $('bookmarkLabel').textContent = on ? 'محفوظ' : 'حفظ السؤال';
    renderPalette();
  }

  /* ---------- إنهاء الجلسة والنتيجة ---------- */
  function finishQuiz(auto) {
    var quiz = state.quiz;
    if (!quiz || quiz.submitted) return;
    quiz.submitted = true;
    stopTimer();
    var now = Date.now();
    var elapsedMs;
    if (quiz.mode === 'exam') elapsedMs = auto ? quiz.durationMs : Math.min(quiz.durationMs, Math.max(0, now - quiz.startedAt));
    else elapsedMs = Math.max(0, now - quiz.startedAt);

    var correct = 0, wrong = 0, skipped = 0;
    quiz.items.forEach(function (it) {
      if (it.chosen === null) skipped++;
      else if (it.chosen === it.q.answer) correct++;
      else wrong++;
    });
    var total = quiz.items.length;
    var pct = total ? Math.round((correct / total) * 100) : 0;
    quiz.result = { correct: correct, wrong: wrong, skipped: skipped, total: total, pct: pct, elapsedMs: elapsedMs };

    // حفظ في السجل
    var histRec = {
      ts: now,
      subjectId: quiz.subjectId,
      subjectTitle: quiz.track === 'laws' ? (quiz.scopeTitle || 'تدريب شامل') : quiz.subject.title,
      track: quiz.track || 'bank',
      scope: quiz.scope || null,
      scopeTitle: quiz.scopeTitle || null,
      mode: quiz.mode,
      total: total,
      correct: correct,
      pct: pct,
      seconds: Math.round(elapsedMs / 1000)
    };
    state.history.unshift(histRec);
    if (state.history.length > 100) state.history.length = 100;
    save(KEYS.history, state.history);

    state.reviewFilter = 'all';
    renderResult();
    showView('resultView');
  }

  function renderResult() {
    var quiz = state.quiz;
    if (!quiz || !quiz.result) return;
    var r = quiz.result;
    var ring = $('scoreRing');
    ring.style.setProperty('--pct', r.pct);
    ring.classList.toggle('low', r.pct >= 50 && r.pct < 80);
    ring.classList.toggle('fail', r.pct < 50);
    $('scorePct').textContent = r.pct + '%';

    $('resultEyebrow').textContent = quiz.track === 'laws'
      ? (lawsLabel(quiz.subject) + ' · ' + (quiz.scopeTitle || 'تدريب شامل'))
      : (quiz.mode === 'exam' ? ('اختبار موقوت · ' + quiz.subject.title) : ('جلسة تدريب · ' + quiz.subject.title));
    var title;
    if (r.skipped === 0 && r.wrong === 0 && r.total > 0) title = 'علامة كاملة';
    else if (r.pct >= 90) title = 'نتيجة ممتازة';
    else if (r.pct >= 75) title = 'نتيجة جيدة';
    else if (r.pct >= 50) title = 'تحتاج إلى مراجعة';
    else title = 'راجع الدرس من جديد';
    $('resultTitle').textContent = title;
    $('resultSummary').textContent = 'أجبت عن ' + r.correct + ' من ' + r.total + ' سؤالًا إجابة صحيحة. ' +
      (r.wrong + r.skipped === 0 ? 'راجع الأسئلة أدناه لتثبيت المعلومة.' : 'راجع الأسئلة أدناه، ثم أعد المحاولة على الأخطاء فقط.');
    $('resCorrect').textContent = r.correct;
    $('resWrong').textContent = r.wrong;
    $('resSkipped').textContent = r.skipped;
    $('resTime').textContent = fmtClock(r.elapsedMs);

    var wrongCount = r.wrong + r.skipped;
    var rw = $('retryWrongBtn');
    if (wrongCount > 0) {
      rw.disabled = false;
      rw.textContent = 'تدريب الأخطاء (' + wrongCount + ')';
    } else {
      rw.disabled = true;
      rw.textContent = 'لا توجد أخطاء';
    }

    // أزرار التصفية
    Array.prototype.forEach.call($('reviewFilter').children, function (b) {
      var on = b.getAttribute('data-filter') === state.reviewFilter;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderReview();
  }

  function renderReview() {
    var quiz = state.quiz;
    if (!quiz) return;
    var wrap = $('reviewList');
    var subj = quiz.subject;
    var filter = state.reviewFilter;
    var list = [];
    quiz.items.forEach(function (it, i) {
      if (filter === 'wrong' && !(it.chosen !== null && it.chosen !== it.q.answer)) return;
      if (filter === 'marked' && !it.marked) return;
      list.push({ it: it, i: i });
    });
    if (!list.length) {
      var msg = filter === 'wrong' ? 'لا توجد إجابات خاطئة.' : (filter === 'marked' ? 'لم تحفظ أي سؤال في هذه الجلسة. اضغط «حفظ السؤال» أثناء الحل.' : 'لا توجد أسئلة.');
      wrap.innerHTML = '<div class="review-empty">' + msg + '</div>';
      return;
    }
    var html = '';
    list.forEach(function (entry) {
      var it = entry.it, q = it.q;
      var status, chip;
      if (it.chosen === null) { status = 'skip'; chip = 'متروكة'; }
      else if (it.chosen === q.answer) { status = 'ok'; chip = 'صحيحة'; }
      else { status = 'bad'; chip = 'خاطئة'; }
      var tTitle = questionTopicTitle(subj, q);
      var ansHtml = '';
      if (it.chosen !== null) {
        ansHtml += '<span class="' + (status === 'ok' ? 'good' : 'poor') + '">إجابتك: ' + LETTERS[it.chosen] + '</span>';
      } else {
        ansHtml += '<span class="skip">لم تُجب</span>';
      }
      if (status !== 'ok') ansHtml += '<span class="good">الإجابة الصحيحة: ' + LETTERS[q.answer] + '</span>';
      var bodyHtml;
      if (isMathText(q)) {
        var opts = (q.options || []).map(function (o, oi) {
          var oc = 'review-opt';
          if (oi === q.answer) oc += ' correct';
          if (oi === it.chosen && oi !== q.answer) oc += ' chosen-wrong';
          return '<li class="' + oc + '"><span class="letter">' + LETTERS[oi] + '</span><span>' + renderRich(o) + '</span></li>';
        }).join('');
        bodyHtml = '<div class="review-question-text">' + renderRich(q.prompt) + '</div>' +
          '<ul class="review-options">' + opts + '</ul>' + renderSolution(q);
      } else {
        bodyHtml = '<div class="review-img-wrap" data-zoom="' + entry.i + '" role="button" tabindex="0" aria-label="تكبير صورة السؤال">' +
          '<img src="' + esc(q.image) + '" alt="السؤال ' + (entry.i + 1) + ' — ' + esc(tTitle) + '" loading="lazy">' +
        '</div>';
      }
      html += '<article class="review-item' + (it.marked ? ' marked-item' : '') + '" data-idx="' + entry.i + '">' +
        '<div class="review-head-row">' +
          '<div class="review-title"><span class="num">' + (entry.i + 1) + '</span><span>' + esc(tTitle) + '</span>' +
            '<span class="chip">' + (q.origin ? esc(q.origin) + ' · ' : '') + 'صفحة ' + q.page + '</span>' +
            (it.marked ? '<span class="chip skip">محفوظة</span>' : '') +
          '</div>' +
          '<span class="chip ' + status + '">' + chip + '</span>' +
        '</div>' +
        bodyHtml +
        '<div class="review-answers">' + ansHtml + '</div>' +
        (q.imageError ? '' : '') +
      '</article>';
    });
    wrap.innerHTML = html;
  }

  /* ---------- الصور المكبّرة ---------- */
  function openLightbox(src, alt) {
    var dlg = $('lightbox');
    $('lightboxImg').src = src;
    $('lightboxImg').alt = alt || 'عرض مكبّر';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeLightbox() {
    var dlg = $('lightbox');
    if (dlg.close) { try { dlg.close(); } catch (e) {} } else dlg.removeAttribute('open');
  }

  /* ---------- تأكيد ---------- */
  function askConfirm(opts) {
    $('confirmTitle').textContent = opts.title || 'تأكيد';
    $('confirmText').textContent = opts.text || '';
    var ok = $('confirmOk');
    ok.textContent = opts.okLabel || 'تأكيد';
    ok.className = opts.danger === false ? 'primary-btn' : 'danger-btn';
    $('confirmCancel').hidden = !!opts.hideCancel;
    state.confirmCb = opts.onOk || null;
    var dlg = $('confirmDialog');
    if (dlg.showModal) { try { dlg.showModal(); } catch (e) {} } else dlg.setAttribute('open', '');
  }
  function closeConfirm() {
    var dlg = $('confirmDialog');
    state.confirmCb = null;
    if (dlg.close) { try { dlg.close(); } catch (e) {} } else dlg.removeAttribute('open');
  }

  /* ---------- سجل الجلسات ---------- */
  function renderHistory() {
    var body = $('historyBody');
    if (!state.history.length) {
      body.innerHTML = '<div class="history-empty">لا توجد جلسات محفوظة بعد. أكمل أول اختبار ليظهر هنا.</div>';
      return;
    }
    body.innerHTML = state.history.map(function (h) {
      return '<div class="history-row">' +
        '<div>' + (h.track === 'laws' ? '<span class="law-tag">' + esc(lawsLabel(subjectById(h.subjectId))) + '</span> ' : '') +
          '<strong>' + esc(h.subjectTitle || '') + '</strong> · <b>' + h.correct + '/' + h.total + ' (' + h.pct + '%)</b>' +
          '<small>' + fmtDate(h.ts) + ' · المدة ' + fmtClock((h.seconds || 0) * 1000) + '</small></div>' +
        '<span class="mode-tag' + (h.mode === 'exam' ? ' exam' : '') + '">' + (h.mode === 'exam' ? 'اختبار موقوت' : 'تدريب') + '</span>' +
        '<b>' + h.pct + '%</b>' +
      '</div>';
    }).join('');
  }

  /* ---------- العودة للرئيسية ---------- */
  function goHome(discard) {
    if (discard) {
      stopTimer();
      state.quiz = null;
    } else if (state.quiz && state.quiz.submitted) {
      state.quiz = null;
    }
    renderHome();
    showView('homeView');
  }

  /* ---------- ربط الأحداث ---------- */
  function bind() {
    // المظهر
    $('themeBtn').addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      var next = dark ? 'light' : 'dark';
      try { localStorage.setItem(KEYS.theme, next); } catch (e) {}
      applyTheme(next);
    });
    // الشعار
    $('brandLink').addEventListener('click', function (e) {
      e.preventDefault();
      if (state.quiz && !state.quiz.submitted) {
        askConfirm({
          title: 'مغادرة الجلسة؟',
          text: 'لديك جلسة جارية. إذا غادرت الآن فستفقد إجاباتك دون احتساب نتيجة.',
          okLabel: 'مغادرة',
          onOk: function () { goHome(true); }
        });
      } else {
        goHome(false);
      }
    });
    // سجل الجلسات
    $('historyBtn').addEventListener('click', function () {
      renderHistory();
      var dlg = $('historyDialog');
      if (dlg.showModal) { try { dlg.showModal(); } catch (e) {} } else dlg.setAttribute('open', '');
    });
    $('historyClose').addEventListener('click', function () {
      var dlg = $('historyDialog');
      if (dlg.close) { try { dlg.close(); } catch (e) {} } else dlg.removeAttribute('open');
    });
    $('clearHistory').addEventListener('click', function () {
      if (!state.history.length) return;
      askConfirm({
        title: 'مسح السجل؟',
        text: 'سيُحذف سجل جميع الجلسات السابقة من هذا المتصفح، ولا يمكن التراجع.',
        okLabel: 'مسح السجل',
        onOk: function () {
          state.history = [];
          removeKey(KEYS.history);
          renderHistory();
          renderStats();
          if ($('homeView').hidden === false) renderHome();
        }
      });
    });

    // نوع الجلسة
    Array.prototype.forEach.call(document.querySelectorAll('.mode-btn'), function (b) {
      b.addEventListener('click', function () {
        state.mode = b.getAttribute('data-mode') === 'exam' ? 'exam' : 'practice';
        saveSettings();
        var mp = $('modePractice'), me = $('modeExam');
        mp.classList.toggle('active', state.mode === 'practice');
        me.classList.toggle('active', state.mode === 'exam');
        mp.setAttribute('aria-selected', state.mode === 'practice' ? 'true' : 'false');
        me.setAttribute('aria-selected', state.mode === 'exam' ? 'true' : 'false');
      });
    });

    // الدروس
    $('unitList').addEventListener('change', function (e) {
      var t = e.target;
      if (!t || !t.getAttribute || !t.getAttribute('data-topic')) return;
      var subj = state.subject;
      var id = t.getAttribute('data-topic');
      var sel = selectedTopicsFor(subj);
      var pos = sel.indexOf(id);
      if (t.checked && pos === -1) sel.push(id);
      if (!t.checked && pos !== -1) sel.splice(pos, 1);
      saveSettings();
      syncCounters();
    });
    $('selectAllTopics').addEventListener('click', function () {
      var subj = state.subject;
      if (!subj) return;
      state.selectedTopics[subj.id] = subj.topics.map(function (t) { return t.id; });
      saveSettings();
      renderHome();
    });
    $('clearTopics').addEventListener('click', function () {
      var subj = state.subject;
      if (!subj) return;
      state.selectedTopics[subj.id] = [];
      saveSettings();
      renderHome();
    });

    // عدد الأسئلة
    $('countRange').addEventListener('input', function () {
      state.count = clampInt(this.value, 1, 100000, 20);
      state.countAll = false;
      saveSettings();
      syncCounters();
    });
    $('countPresets').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var v = b.getAttribute('data-count');
      var avail = availableQuestions().length;
      if (!avail) return;
      if (v === 'all') { state.countAll = true; state.count = avail; }
      else { state.countAll = false; state.count = Math.min(parseInt(v, 10) || 5, avail); }
      saveSettings();
      syncCounters();
    });

    // المدة
    function setMinutes(v) {
      state.minutes = clampInt(v, 1, 300, 30);
      saveSettings();
      syncCounters();
    }
    $('minMinus').addEventListener('click', function () {
      var v = parseInt($('minutesInput').value, 10);
      setMinutes((isNaN(v) ? state.minutes : v) - 5 < 1 ? 1 : (isNaN(v) ? state.minutes : v) - 5);
    });
    $('minPlus').addEventListener('click', function () {
      var v = parseInt($('minutesInput').value, 10);
      setMinutes((isNaN(v) ? state.minutes : v) + 5 > 300 ? 300 : (isNaN(v) ? state.minutes : v) + 5);
    });
    $('minutesInput').addEventListener('input', function () {
      var v = parseInt(this.value, 10);
      if (!isNaN(v)) { state.minutes = Math.min(300, Math.max(1, v)); saveSettings(); }
    });
    $('minutesInput').addEventListener('blur', function () { setMinutes(this.value); });
    $('minPresets').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      setMinutes(b.getAttribute('data-min'));
    });

    // العشوائية
    $('shuffleQuestions').addEventListener('change', function () {
      state.shuffle = this.checked;
      saveSettings();
    });

    // بدء الجلسة
    $('startBtn').addEventListener('click', function () {
      var qs = filterQuestions();
      if (!qs.length) return;
      startQuiz(qs);
    });
    var heroStart = $('heroStart');
    if (heroStart) heroStart.addEventListener('click', function () {
      var panel = document.querySelector('.setup-panel');
      if (panel && panel.scrollIntoView) { try { panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
    });
    var heroLaws = $('heroLaws');
    if (heroLaws) heroLaws.addEventListener('click', function () {
      state.homeTab = 'laws';
      saveSettings();
      syncHomeTabs();
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
    });

    // تبويب القوانين
    var stabs = $('subjectTabs');
    if (stabs) stabs.addEventListener('click', function (e) {
      var b = e.target.closest('[data-home-tab]');
      if (!b) return;
      state.homeTab = b.getAttribute('data-home-tab') === 'laws' ? 'laws' : 'bank';
      saveSettings();
      syncHomeTabs();
    });
    var lgrid = $('lawsGrid');
    if (lgrid) lgrid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-law-start]');
      if (b) startLawQuiz(b.getAttribute('data-law-start'));
    });
    var allLaws = $('startAllLawsBtn');
    if (allLaws) allLaws.addEventListener('click', function () { startLawQuiz('all'); });

    // اختيار مادة (شريط المواد أعلى الصفحة + لوحة «المواد المتاحة»)
    ['subjectList', 'subjectStrip'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-subject]');
        if (!b || b.disabled) return;
        switchSubject(b.getAttribute('data-subject'));
      });
    });

    // أزرار الاختبار
    $('choiceButtons').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-choice]');
      if (!b || b.disabled) return;
      chooseOption(parseInt(b.getAttribute('data-choice'), 10));
    });
    $('prevBtn').addEventListener('click', goPrev);
    $('nextBtn').addEventListener('click', goNext);
    $('prevBtnM').addEventListener('click', goPrev);
    $('nextBtnM').addEventListener('click', goNext);
    $('submitBtn').addEventListener('click', askSubmit);
    $('bookmarkBtn').addEventListener('click', toggleMark);

    // وضع التركيز
    $('focusBtn').addEventListener('click', toggleFocus);
    $('focusExit').addEventListener('click', function () { closeFocus(); });
    $('focusChoices').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-focus-choice]');
      if (!b || b.disabled) return;
      chooseOption(parseInt(b.getAttribute('data-focus-choice'), 10));
    });
    $('focusPrev').addEventListener('click', goPrev);
    $('focusNext').addEventListener('click', goNext);
    $('focusSubmit').addEventListener('click', askSubmit);
    document.addEventListener('keydown', function (e) {
      if (!isFocusOpen()) return;
      if (document.querySelector('dialog[open]')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeFocus(); return; }
      if (e.key !== 'Tab') return;
      var o = $('focusOverlay');
      var f = Array.prototype.slice.call(o.querySelectorAll('button')).filter(function (el) {
        return !el.disabled && !el.hidden && el.offsetParent !== null;
      });
      if (!f.length) return;
      var first = f[0], lastEl = f[f.length - 1];
      var inside = o.contains(document.activeElement);
      if (e.shiftKey) {
        if (!inside || document.activeElement === first || document.activeElement === o) { e.preventDefault(); lastEl.focus(); }
      } else if (!inside || document.activeElement === lastEl) {
        e.preventDefault(); first.focus();
      }
    });

    $('palette').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-goto]');
      if (!b) return;
      goTo(parseInt(b.getAttribute('data-goto'), 10));
    });
    $('quitQuiz').addEventListener('click', function () {
      var quiz = state.quiz;
      if (!quiz || quiz.submitted) { goHome(true); return; }
      askConfirm({
        title: quiz.mode === 'exam' ? 'تسليم الاختبار والخروج؟' : 'إنهاء جلسة التدريب؟',
        text: 'سيُحتسب ما أجبت عنه فقط، وستظهر النتيجة والأسئلة المتروكة ضمن المراجعة. لن تتمكن من إكمال بقية الأسئلة.',
        okLabel: quiz.mode === 'exam' ? 'تسليم وعرض النتيجة' : 'إنهاء وعرض النتيجة',
        onOk: function () { finishQuiz(); }
      });
    });

    // تكبير الصورة
    $('questionFigure').addEventListener('click', function () {
      if ($('questionImage').getAttribute('src')) openLightbox($('questionImage').src, $('questionImage').alt);
    });
    $('lightboxClose').addEventListener('click', closeLightbox);
    $('lightbox').addEventListener('click', function (e) { if (e.target === this) closeLightbox(); });

    // نافذة التأكيد
    $('confirmCancel').addEventListener('click', closeConfirm);
    $('confirmOk').addEventListener('click', function () {
      var cb = state.confirmCb;
      closeConfirm();
      if (typeof cb === 'function') cb();
    });
    $('confirmDialog').addEventListener('click', function (e) { if (e.target === this) closeConfirm(); });

    // نتائج: أزرار
    $('reviewFilter').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-filter]');
      if (!b) return;
      state.reviewFilter = b.getAttribute('data-filter');
      Array.prototype.forEach.call($('reviewFilter').children, function (x) {
        var on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      renderReview();
    });
    $('reviewList').addEventListener('click', function (e) {
      var z = e.target.closest('[data-zoom]');
      if (!z) return;
      var idx = parseInt(z.getAttribute('data-zoom'), 10);
      var item = state.quiz && state.quiz.items[idx];
      if (item) openLightbox(item.q.image, 'السؤال ' + (idx + 1));
    });
    $('reviewList').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var z = e.target.closest('[data-zoom]');
      if (!z) return;
      e.preventDefault();
      z.click();
    });
    $('retryWrongBtn').addEventListener('click', function () {
      var quiz = state.quiz;
      if (!quiz) return;
      var wrongQs = quiz.items.filter(function (it) { return it.chosen !== it.q.answer; }).map(function (it) { return it.q; });
      if (!wrongQs.length) return;
      if (quiz.track === 'laws') {
        state.homeTab = 'laws';
        startQuiz(wrongQs, 'practice', {
          track: 'laws',
          scope: quiz.scope,
          scopeTitle: 'تدريب الأخطاء · ' + (quiz.scopeTitle || 'تدريب شامل')
        });
      } else {
        startQuiz(wrongQs, 'practice');
      }
    });
    $('newQuizBtn').addEventListener('click', function () {
      state.quiz = null;
      renderHome();
      showView('homeView');
      var panel = document.querySelector('.setup-panel');
      if (panel && panel.scrollIntoView) { try { panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
    });
    $('homeBtn').addEventListener('click', function () {
      state.quiz = null;
      renderHome();
      showView('homeView');
    });

    // اختصارات لوحة المفاتيح
    document.addEventListener('keydown', function (e) {
      if ($('quizView').hidden) return;
      if (document.querySelector('dialog[open]')) return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key >= '1' && e.key <= '6') { chooseOption(parseInt(e.key, 10) - 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goNext(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goPrev(); }
    });

    // فشل تحميل صورة سؤال
    document.addEventListener('error', function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG' && t.id === 'questionImage') {
        var fb = $('feedback');
        fb.hidden = false;
        fb.className = 'feedback info';
        fb.textContent = 'تعذّر تحميل صورة هذا السؤال. تأكد من وجود ملفات الصور بجوار الموقع.';
      }
    }, true);
  }

  /* ---------- الإقلاع ---------- */
  function init() {
    var savedTheme = null;
    try { savedTheme = localStorage.getItem(KEYS.theme); } catch (e) {}
    if (savedTheme !== 'dark' && savedTheme !== 'light') savedTheme = 'light';
    applyTheme(savedTheme);
    loadSettings();
    bind();
    renderHome();
    showView('homeView');
    // إغلاق نوافذ الحوار عند الضغط على الخلفية
    ['historyDialog', 'confirmDialog'].forEach(function (id) {
      var d = $(id);
      if (d) d.addEventListener('click', function (e) { if (e.target === d) { if (id === 'confirmDialog') closeConfirm(); else if (d.close) d.close(); } });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
