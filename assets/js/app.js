(function () {
  'use strict';
  var CATS = window.CATEGORIES || [];
  var ALL = [];
  CATS.forEach(function (c) { c.items.forEach(function (i) { i.cat = c; ALL.push(i); }); });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var main = $('#main'), sidebar = $('#sidebar'), search = $('#search');
  var BASE = 'components/';
  var ic = function (n, cls) { return '<span class="ms' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + n + '</span>'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var openGroups = {};
  var state = { tab: 'preview', device: 'desktop', id: null };

  function renderNav(filter) {
    var q = (filter || '').trim().toLowerCase(), html = '', any = false;
    html += '<a class="nav-home' + (state.id ? '' : ' active') + '" href="#/">' + ic('home') + 'All components</a>';
    CATS.forEach(function (c) {
      var items = c.items.filter(function (i) {
        return !q || (i.title + ' ' + i.desc + ' ' + i.sections.join(' ')).toLowerCase().indexOf(q) > -1;
      });
      if (!items.length) return;
      any = true;
      var hasActive = items.some(function (i) { return i.id === state.id; });
      var open = q || openGroups[c.id] || hasActive;
      html += '<div class="nav-group' + (open ? ' open' : '') + '" data-cat="' + c.id + '">' +
        '<button type="button" aria-expanded="' + (open ? 'true' : 'false') + '">' + ic(c.icon) + esc(c.title) +
        '<span class="count">' + items.length + '</span>' + ic('expand_more', 'chev') + '</button><ul class="nav-list">';
      items.forEach(function (i) {
        html += '<li><a class="nav-link' + (i.id === state.id ? ' active' : '') + '" href="#/' + i.id + '"' +
          (i.id === state.id ? ' aria-current="page"' : '') + '>' + esc(i.title) + '</a></li>';
      });
      html += '</ul></div>';
    });
    if (!any) html += '<p class="nav-empty">No components match “' + esc(filter) + '”.</p>';
    sidebar.innerHTML = html;
    var a = sidebar.querySelector('.nav-link.active');
    if (a && a.scrollIntoView && !q) a.scrollIntoView({ block: 'nearest' });
  }
  sidebar.addEventListener('click', function (e) {
    var b = e.target.closest('.nav-group > button');
    if (b) {
      var g = b.parentNode, id = g.dataset.cat;
      openGroups[id] = !g.classList.contains('open');
      g.classList.toggle('open', openGroups[id]);
      b.setAttribute('aria-expanded', openGroups[id]);
      return;
    }
    if (e.target.closest('a')) closeNav();
  });
  search.addEventListener('input', function () { renderNav(search.value); });
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement || {}).tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); openNav(); search.focus(); }
    if (e.key === 'Escape') { closeNav(); if (document.activeElement === search) search.blur(); }
  });

  var menuBtn = $('#menuBtn');
  function openNav() { document.body.classList.add('nav-open'); menuBtn.setAttribute('aria-expanded', 'true'); }
  function closeNav() { document.body.classList.remove('nav-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () { document.body.classList.contains('nav-open') ? closeNav() : openNav(); });
  $('#scrim').addEventListener('click', closeNav);
  window.addEventListener('resize', function () { if (innerWidth > 860) closeNav(); });

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    $('#themeIcon').textContent = t === 'dark' ? 'light_mode' : 'dark_mode';
    try { localStorage.setItem('vuc-theme', t); } catch (e) {}
  }
  $('#themeBtn').addEventListener('click', function () {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  setTheme(document.documentElement.dataset.theme || 'light');

  var tt;
  function toast(msg) {
    $('#toastText').textContent = msg; var t = $('#toast'); t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  function home() {
    state.id = null; document.title = 'Vanilla UI Components';
    var h = '<section class="hero"><h1>Pick a component. See it live.</h1>' +
      '<p>' + ALL.length + ' ready-made UI components written in plain HTML, CSS and JavaScript. Choose one from the menu, preview it, then copy the code.</p>' +
      '<div class="stats"><div class="stat"><b>' + ALL.length + '</b><span>Component pages</span></div>' +
      '<div class="stat"><b>' + CATS.length + '</b><span>Categories</span></div>' +
      '<div class="stat"><b>' + ALL.reduce(function (n, i) { return n + i.sections.length; }, 0) + '</b><span>Demo sections</span></div>' +
      '<div class="stat"><b>0</b><span>Dependencies*</span></div></div>' + ic('widgets', 'ghost') + '</section>';
    CATS.forEach(function (c) {
      h += '<section class="cat-block" id="cat-' + c.id + '"><h2>' + ic(c.icon) + esc(c.title) + '</h2><div class="grid">';
      c.items.forEach(function (i) {
        h += '<a class="card" href="#/' + i.id + '"><span class="ci">' + ic(i.icon) + '</span><h3>' + esc(i.title) + '</h3><p>' + esc(i.desc) +
          '</p><small>' + (i.sections.length ? i.sections.length + ' demo' + (i.sections.length > 1 ? 's' : '') : 'Full page demo') + '</small></a>';
      });
      h += '</div></section>';
    });
    h += footer('* Login, Registration, Form and Navbar load Bootstrap / Font Awesome from a CDN.');
    main.innerHTML = h; renderNav(search.value); window.scrollTo(0, 0);
  }
  function footer(note) {
    return '<footer class="footer"><span>' + (note || '') + '</span><a href="https://github.com/Ashish22Gupta/Vanilla-UI-Components" target="_blank" rel="noopener">GitHub repository</a></footer>';
  }

  function show(id) {
    var i = ALL.filter(function (x) { return x.id === id; })[0];
    if (!i) return home();
    state.id = id; state.tab = 'preview'; state.device = 'desktop'; state.lang = 'html';
    document.title = i.title + ' · Vanilla UI Components';
    var idx = ALL.indexOf(i), prev = ALL[idx - 1], next = ALL[idx + 1], src = BASE + i.file;
    var h = '<div class="crumbs"><a href="#/">Components</a>' + ic('chevron_right') + '<span>' + esc(i.cat.title) + '</span></div>' +
      '<div class="page-head"><h1>' + esc(i.title) + '</h1><p>' + esc(i.desc) + '</p>';
    if (i.sections.length) {
      h += '<div class="chips-label">Included demos</div><div class="chips">' + i.sections.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '</div>';
    }
    h += '</div><div class="panel" id="panel"><div class="toolbar">' +
      '<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true" data-tab="preview">' + ic('visibility') + 'Preview</button>' +
      '<button class="tab" role="tab" aria-selected="false" data-tab="code">' + ic('code') + 'Code</button></div>' +
      '<div class="tool-spacer"></div>' +
      '<div class="devices" role="group" aria-label="Preview width">' +
      '<button class="icon-btn" data-device="desktop" aria-pressed="true" aria-label="Desktop width" title="Desktop">' + ic('desktop_windows') + '</button>' +
      '<button class="icon-btn" data-device="tablet" aria-pressed="false" aria-label="Tablet width (768px)" title="Tablet">' + ic('tablet_mac') + '</button>' +
      '<button class="icon-btn" data-device="mobile" aria-pressed="false" aria-label="Mobile width (375px)" title="Mobile">' + ic('smartphone') + '</button></div>' +
      '<button class="tool-btn" id="copyBtn">' + ic('content_copy') + '<span class="lbl">Copy code</span></button>' +
      '<a class="tool-btn" href="' + src + '" target="_blank" rel="noopener">' + ic('open_in_new') + '<span class="lbl">Open</span></a></div>' +
      '<div class="stage" id="stage"><div class="frame-wrap" id="frameWrap"><iframe id="frame" title="' + esc(i.title) + ' preview" src="' + src + '" loading="eager"></iframe></div>' +
      '<div class="loader" id="loader">' + ic('progress_activity', 'spin') + '</div></div>' +
      '<div class="code-view" id="codeView"></div></div>' +
      '<nav class="pager" aria-label="Previous and next component">' +
      (prev ? '<a href="#/' + prev.id + '"><small>' + ic('chevron_left') + 'Previous</small><strong>' + esc(prev.title) + '</strong></a>' : '<span></span>') +
      (next ? '<a class="next" href="#/' + next.id + '"><small>Next' + ic('chevron_right') + '</small><strong>' + esc(next.title) + '</strong></a>' : '<span></span>') +
      '</nav>' + footer('Source file: components/' + i.file);
    main.innerHTML = h;
    var fr = $('#frame');
    fr.addEventListener('load', function () { $('#loader').classList.add('hide'); });
    renderNav(search.value); window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  var SRC = window.SOURCES || {};
  function dedent(t) {
    var m = t.match(/^[ \t]*(?=\S)/gm); if (!m) return t;
    var min = Math.min.apply(null, m.map(function (x) { return x.length; }));
    return min ? t.replace(new RegExp('^[ \\t]{0,' + min + '}', 'gm'), '') : t;
  }
  function splitSource(t) {
    var css = [], js = [];
    var html = t.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, function (m, c) { css.push(c.replace(/^\n+|\s+$/g, '')); return '<!-- CSS: see the CSS tab -->'; })
      .replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, function (m, a, c) {
        if (/\bsrc\s*=/i.test(a) || !c.trim()) return m;
        js.push(c.replace(/^\n+|\s+$/g, '')); return '<!-- JavaScript: see the JS tab -->';
      });
    return { html: html, css: dedent(css.join('\n\n')), js: dedent(js.join('\n\n')), full: t };
  }
  function hl(code, lang) {
    var rx, cls;
    if (lang === 'html') {
      rx = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z][\w:-]*)|("[^"]*"|'[^']*')|(\s[\w:@-]+(?==))|(\/?>)/g; cls = ['c', 't', 's', 'a', 't'];
    } else if (lang === 'css') {
      rx = /(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(@[\w-]+)|([\w-]+(?=\s*:))|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|em|rem|%|vh|vw|s|ms|deg)?\b)/g; cls = ['c', 's', 'k', 'a', 'n'];
    } else {
      rx = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|new|this|true|false|null|undefined|typeof|switch|case|break|continue|try|catch|throw|async|await|class|in|of|do)\b|\b(\d+\.?\d*)\b/g; cls = ['c', 's', 'k', 'n'];
    }
    var out = '', last = 0, m;
    while ((m = rx.exec(code))) {
      out += esc(code.slice(last, m.index));
      for (var g = 1; g < m.length; g++) if (m[g] !== undefined) { out += m[g].split('\n').map(function (ln) { return '<span class="hl-' + cls[g - 1] + '">' + esc(ln) + '</span>'; }).join('\n'); break; }
      last = m.index + m[0].length;
      if (m[0] === '') rx.lastIndex++;
    }
    return out + esc(code.slice(last));
  }
  function currentItem() { return ALL.filter(function (x) { return x.id === state.id; })[0]; }
  function paintCode() {
    var view = $('#codeView'), it = currentItem(), raw = SRC[it.file];
    if (raw == null) { view.innerHTML = '<p class="code-msg">Source not found. Run build-sources.py.</p>'; return; }
    var parts = splitSource(raw), tabs = [['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript'], ['full', 'Full file']], body = parts[state.lang] || '';
    var bar = '<div class="code-tabs" role="tablist">' + tabs.map(function (t) {
      var n = parts[t[0]] ? parts[t[0]].split('\n').length : 0;
      return '<button role="tab" data-lang="' + t[0] + '" aria-selected="' + (t[0] === state.lang) + '"' + (n ? '' : ' disabled') + '>' + t[1] + '<small>' + n + ' lines</small></button>';
    }).join('') + '</div>';
    var lines = (body || '// none in this file').split('\n'), out = '';
    var lang = state.lang === 'full' ? 'html' : state.lang;
    var html = hl(body, lang).split('\n');
    for (var n = 0; n < html.length; n++) out += '<span class="l"><span class="ln">' + (n + 1) + '</span>' + html[n] + '</span>';
    view.innerHTML = bar + '<div class="code-scroll"><pre><code>' + out + '</code></pre></div>';
  }
  state.lang = 'html';

  main.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tab]');
    if (t) {
      state.tab = t.dataset.tab;
      main.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b === t); });
      $('#panel').classList.toggle('show-code', state.tab === 'code');
      if (state.tab === 'code') paintCode();
      return;
    }
    var lg = e.target.closest('[data-lang]');
    if (lg && !lg.disabled) { state.lang = lg.dataset.lang; paintCode(); return; }
    var d = e.target.closest('[data-device]');
    if (d) {
      state.device = d.dataset.device;
      main.querySelectorAll('[data-device]').forEach(function (b) { b.setAttribute('aria-pressed', b === d); });
      $('#frameWrap').style.width = { desktop: '100%', tablet: '768px', mobile: '375px' }[state.device];
      $('#stage').classList.toggle('is-device', state.device !== 'desktop');
      return;
    }
    if (e.target.closest('#copyBtn')) {
      var raw = SRC[currentItem().file] || '';
      var txt = state.tab === 'code' ? (splitSource(raw)[state.lang] || '') : raw;
      var ok = function () { toast(state.tab === 'code' && state.lang !== 'full' ? state.lang.toUpperCase() + ' code copied' : 'Full file copied'); };
      var fallback = function () { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (x) { toast('Copy failed'); } ta.remove(); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
    }
  });

  function route() {
    var id = decodeURIComponent((location.hash || '').replace(/^#\/?/, ''));
    id ? show(id) : home();
  }
  window.addEventListener('hashchange', route);
  route();
})();