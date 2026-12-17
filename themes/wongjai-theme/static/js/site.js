/* Wongjai Earnings 前端（2026-11-28 改版）。全部是漸進增強：沒有 JavaScript 時內容照樣讀得到。
   - 深淺色切換（初始值在 baseof.html <head> 的 inline script 設定，避免換頁閃白）
   - 語言選單：點外面或按 Esc 關閉
   - 文章：表格對齊與手機凍結首欄（table-align.js）、手機點評欄改成每列下方一行、KPI 超過 4 張手機收合、口徑說明收合、章節導覽（桌機側欄＋手機）
   - 財報列表：只展開最近 2 個月，搜尋或篩選時全部展開
   - 列表／首頁：市場、產業、搜尋、只看已翻譯；首頁手機分頁 */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function track(name, params) { try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {} }

  /* ---------- 深淺色 ---------- */
  var tbtn = $('.theme-toggle');
  if (tbtn) tbtn.addEventListener('click', function () {
    var next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    try { localStorage.setItem('wj-theme', next); } catch (e) {}
  });
  // 沒有手動選過時，跟著系統設定變
  try {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onMq = function (e) { var s = null; try { s = localStorage.getItem('wj-theme'); } catch (x) {} if (s !== 'light' && s !== 'dark') html.dataset.theme = e.matches ? 'dark' : 'light'; };
    if (mq.addEventListener) mq.addEventListener('change', onMq);
  } catch (e) {}

  /* ---------- 語言選單 ---------- */
  var ls = $('details.lang-switch');
  if (ls) {
    doc.addEventListener('click', function (e) { if (ls.open && !ls.contains(e.target)) ls.open = false; });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ls.open) { ls.open = false; var s = $('summary', ls); if (s) s.focus(); } });
  }

  /* ---------- 手機表格：最後一欄是「點評」時，改成每列下方一行（Steve E1、Challenger D 節，2026-12-17）----------
     只處理最後一欄表頭含 點評／点评／评／Comment／コメント／코멘트、而且是文字欄（不是靠右的數字欄）的表；有 rowspan／colspan 的表跳過。
     複製一份到下方的說明列（.note-row），CSS 只在 ≤600px 顯示說明列、藏原本那一欄；桌機與列印不變。 */
  var NOTE_HEAD = /點評|点评|评|comment|コメント|코멘트/i;
  // 財報文章由建置時從繁中原文判定（article-content 的 data-note-tables＝第幾張表），各語言一致；其他頁照表頭判定
  var noteList = null;
  function noteRows(t, idx) {
    var rows = t.rows; if (!rows.length || !t.tHead) return;
    if (noteList && noteList.indexOf(idx) === -1) return;
    for (var r = 0; r < rows.length; r++) for (var i = 0; i < rows[r].cells.length; i++) {
      if (rows[r].cells[i].rowSpan > 1 || rows[r].cells[i].colSpan > 1) return;
    }
    var hr = t.tHead.rows[t.tHead.rows.length - 1], n = hr.cells.length;
    if (n < 3) return;
    if (!noteList && (!NOTE_HEAD.test(hr.cells[n - 1].textContent) || hr.cells[n - 1].classList.contains('num'))) return;
    t.classList.add('has-notes');
    hr.cells[n - 1].classList.add('note-col');
    Array.prototype.forEach.call(t.tBodies, function (tb) {
      Array.prototype.slice.call(tb.rows).forEach(function (tr) {
        if (tr.cells.length !== n) return;
        var last = tr.cells[n - 1]; last.classList.add('note-col');
        if (/^[\s\u2014\u2013\u2212\-~\uFF5E\/\uFF0F]*$/.test(last.textContent)) return;   // 點評是「—」：手機不留空的說明列（驗收第八輪）
        var nr = doc.createElement('tr'); nr.className = 'note-row';
        var td = doc.createElement('td'); td.colSpan = n - 1;
        ['good', 'warn', 'bad'].forEach(function (c) { if (last.classList.contains(c)) td.classList.add(c); });
        var box = doc.createElement('div'); box.className = 'note-box';
        box.innerHTML = last.innerHTML;
        td.appendChild(box); nr.appendChild(td);
        tr.classList.add('has-note');
        tr.parentNode.insertBefore(nr, tr.nextSibling);
      });
    });
  }

  /* ---------- 正負號不和數字拆成兩行（驗收第五、七輪，2026-12-17）----------
     Safari 會在「-」和「$11,033」之間換行，看起來變成正數。整頁（內文、KPI 卡、表格、摘要、目錄、列表卡片）的文字節點裡，
     正負號與後面的幣別或數字之間插入 U+2060（不可換行、看不見）。前面是數字、英文字母或 % 的是範圍（2026-27、Q1-Q3、31%–33%），不插。
     正負號緊接在中日韓文字、全形符號、箭頭這類非拉丁字元後面時（約-$105M、→-$452），Safari 不理會 U+2060；
     在正負號前再放一個 U+200B（可換行點），正負號就會和數字一起換到下一行。
     前面是開括號（「（-$9.07」）時放 U+200B 會讓括號落單在行尾，改用 <span class="nw"> 包住；「± 1.5%」中間有空格，也用它。
     日期 2026-11-05 的連字號後面同樣插 U+2060。程式碼和寫出來的網址（含 ://）不處理。
     韓文頁是 keep-all，「654,539.4＝…」這種沒有空格的算式和區間會從數字中間切開，在運算符號前、區間號後放 U+200B（表格除外）。
     複製時看不見的字元都先拿掉、複製完放回，貼到試算表的數字才不會夾著它們。 */
  var WJ = '\u2060', ZW = '\u200B', HIDDEN = /[\u2060\u200B\u00AD]/;
  var NONLATIN = /[^\u0000-\u00FF]/, OPENER = '\u2018\u201C\u3008\u300A\u300C\u300E\u3010\u3014\uFF08\uFF3B';
  var NUM = '(?:(?:NT|US|HK|RMB|CN|C|A)?[$\u20AC\u00A3\u00A5\u20A9]|(?:RMB|CNY|NTD|TWD|USD|JPY|KRW|EUR|HKD)(?= ?\\d)|\\.?\\d)';
  var PLUSMINUS = '[-\u2212\u2013+\u00B1\u25B2\u25BC]';
  var SIGN = new RegExp('(^|[^0-9A-Za-z%.,)\uFF09\\]])(' + PLUSMINUS + ')(?=' + NUM + ')', 'g');
  var KEEP = new RegExp('([' + OPENER + '])(?=' + PLUSMINUS + NUM + ')|(?=\u00B1\\s' + NUM + ')');          // 要用 span 包住的起點
  var KEEP_LEN = new RegExp('^' + PLUSMINUS + '\\s?' + NUM + '[ \\d.,]*%?');
  var PM = new RegExp('\u00B1(?=' + NUM + ')', 'g');   // $10.7B±$300M：± 不會是範圍，前面是英數字也要黏住
  var DAY = /(^|[^\d-])(\d{4}-)(\d{2}-)(?=\d{2}(?!\d))/g;
  var MONTH = /(^|[^\d-])(\d{4}-)(?=(?:0[1-9]|1[0-2])(?![\d-]))/g;   // 年月 2026-04（驗收第八輪）；2026-27 這種年度區間不動
  var QUICK = new RegExp(PLUSMINUS + '\\s?' + NUM + '|\\d{4}-\\d{2}');
  var KO = /^ko/i.test(html.lang), JOIN = /(\d)([\uFF0B+=\uFF1D])(?=\d)|(\d\u2013)(?=\d)/g;
  var wjNodes = [], nwBoxes = [], nbNodes = [];
  var ARROW_SP = /([\u25B2\u25BC\u25B3\u25BD]) (?=[-+\u2212]?(?:[$\u20AC\u00A3\u00A5\u20A9]|\.?\d))/g;
  function glueSigns(root) {
    var w = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) {
      if ((QUICK.test(n.data) || (KO && /\d[\uFF0B+=\uFF1D\u2013]\d/.test(n.data))) && n.data.indexOf('://') === -1 && !n.parentNode.closest('.nw, code, pre, script, style, textarea')) list.push(n);
    }
    list.forEach(function (t) {
      var rest = t, m;
      while (rest && (m = KEEP.exec(rest.data))) {
        var hit = rest.splitText(m.index + m[0].length), len = KEEP_LEN.exec(hit.data)[0].replace(/[ .,]+$/, '').length;
        glueText(rest);
        rest = len < hit.length ? hit.splitText(len) : null;
        var box = doc.createElement('span'); box.className = 'nw';
        hit.parentNode.insertBefore(box, hit); box.appendChild(hit); nwBoxes.push(box);
      }
      if (rest) glueText(rest);
    });
  }
  function glueText(n) {
    var v = n.data.replace(SIGN, function (m, pre, sign) { return pre + (NONLATIN.test(pre) && pre !== WJ && pre !== ZW ? ZW : '') + sign + WJ; })
      .replace(PM, '\u00B1' + WJ).replace(DAY, '$1$2' + WJ + '$3' + WJ).replace(MONTH, '$1$2' + WJ);
    if (n.parentNode.closest('.kpi-card .change')) {   // KPI 的「▲ 44.7% YoY｜▲ 16.0% QoQ」：▲ 後面的空格改不換行空格，｜後面可以換行（驗收第八輪）
      var k = v.replace(ARROW_SP, '$1\u00A0').replace(/\uFF5C(?!\u200B)/g, '\uFF5C' + ZW);
      if (k !== v) { v = k; if (nbNodes.indexOf(n) === -1) nbNodes.push(n); }
    }
    if (KO && !n.parentNode.closest('table')) v = v.replace(JOIN, function (m, a, op, range) { return range ? range + ZW : a + ZW + op; });
    if (v !== n.data) { n.data = v; wjNodes.push(n); }
  }
  /* 韓文第 1 欄是 keep-all（不在詞中間斷），「Smartphone(스마트폰)」「주가(2026-11-04 종가)」括號前沒有空格就整串連在一起，
     放不下時瀏覽器只好硬切；括號前、／·＋ 後面放 U+200B 當換行點（複製時拿掉）。驗收第八輪 */
  function koParen(t) {
    if (!KO) return;
    $$('.c0', t).forEach(function (c) {
      var w = doc.createTreeWalker(c, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) {
        var v = n.data.replace(/([^\s\u200B(\uFF08])([(\uFF08])/g, '$1' + ZW + '$2')
          .replace(/([^\s\u200B])([\u00B7\uFF0F\uFF0B+\/])(?=[^\s\u200B\u2060\d$.,)\uFF09])/g, '$1$2' + ZW);   // 「GAAP／Non-GAAP」「현금·단기투자」：連接符號後面也可以換行
        if (v !== n.data) { n.data = v; if (wjNodes.indexOf(n) === -1) wjNodes.push(n); }
      }
    });
  }
  /* ---------- 第 1 欄的英文長字用連字號斷開（驗收第六輪，2026-12-17）----------
     手機欄窄時 Consolidated 會被硬切成「Consolidat／ed」。縮字之後還跨行的字，才照這張表插入 U+00AD（斷在這裡時會顯示「-」）。
     不用 hyphens: auto：實測被拆開的字反而變多。重量寬度前先用 unHyphen 拿掉。 */
  var SHY = '\u00AD', SPLIT = {};
  ('Consoli-dated Stock-holders Share-holders Subscrip-tions Subscrip-tion expendi-tures Inter-segment adminis-trative prepay-ments ' +
   'infra-structure semi-conductors semi-conductor Inter-national Connec-tivity amorti-zation partner-ships Manage-ment perfor-mance ' +
   'inter-connection radio-chemistry moneti-zation Accumu-lated develop-ment Super-charger market-able Inven-tories Elimina-tions di-luted ' +
   'ad-justed Deprecia-tion Auto-motive Produc-tion Diagnos-tics Mobil-eye')
    .split(' ').forEach(function (x) { SPLIT[x.replace('-', '').toLowerCase()] = x.indexOf('-'); });
  function unHyphen(nodes) {
    nodes.forEach(function (n) { for (var i = n.data.length - 1; i >= 0; i--) if (n.data[i] === SHY) n.deleteData(i, 1); });
    nodes.length = 0;
  }
  function hyphenate(t, nodes) {
    var r = doc.createRange(), hits = [];
    $$('.c0', t).forEach(function (c) {
      var w = doc.createTreeWalker(c, NodeFilter.SHOW_TEXT), n, m, re = /[A-Za-z]{4,}/g;
      while ((n = w.nextNode())) {
        re.lastIndex = 0;
        while ((m = re.exec(n.data))) {
          var at = SPLIT[m[0].toLowerCase()];
          if (!at) continue;
          r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
          var y = Array.prototype.filter.call(r.getClientRects(), function (q) { return q.width > 0.5; }).map(function (q) { return q.top; });
          if (y.length > 1 && Math.max.apply(null, y) - Math.min.apply(null, y) > 4) hits.push([n, m.index + at]);
        }
      }
    });
    hits.reverse().forEach(function (h) {   // 先量完再一起改；由後往前插，前面的位置才不會跑掉
      h[0].insertData(h[1], SHY);
      if (nodes.indexOf(h[0]) === -1) nodes.push(h[0]);
      if (wjNodes.indexOf(h[0]) === -1) wjNodes.push(h[0]);
    });
  }
  doc.addEventListener('copy', function () {
    var sel = window.getSelection && window.getSelection();
    if (!(wjNodes.length || nwBoxes.length) || !sel || sel.isCollapsed) return;
    var cut = [], moved = [];
    wjNodes.forEach(function (n) {
      if (!sel.containsNode(n, true)) return;
      var nb = nbNodes.indexOf(n) !== -1;
      for (var i = n.data.length - 1; i >= 0; i--) {
        if (HIDDEN.test(n.data[i])) { cut.push([n, i, n.data[i]]); n.deleteData(i, 1); }
        else if (nb && n.data[i] === '\u00A0') { cut.push([n, i, '\u00A0', 1]); n.replaceData(i, 1, ' '); }   // 我們加的不換行空格複製成一般空格
      }
    });
    // Safari 貼富文字時，.nw 後面剛好換行的空格會不見（+14% YoY 變 +14%YoY）：複製的瞬間先把空格移進 .nw
    nwBoxes.forEach(function (b) {
      var x = b.nextSibling, y = b.lastChild;
      if (!x || x.nodeType !== 3 || x.data.charAt(0) !== ' ' || !sel.containsNode(b, true) || !sel.containsNode(x, true)) return;
      x.deleteData(0, 1); y.appendData(' '); moved.push([x, y]);
    });
    if (cut.length || moved.length) setTimeout(function () { moved.forEach(function (c) { c[1].deleteData(c[1].length - 1, 1); c[0].insertData(0, ' '); }); cut.reverse().forEach(function (c) { if (c[3]) c[0].replaceData(c[1], 1, c[2]); else c[0].insertData(c[1], c[2]); }); }, 0);
  });

  /* ---------- 文章內文 ---------- */
  var content = $('.article-content');
  if (content) {
    if (content.hasAttribute('data-note-tables')) {
      noteList = (content.getAttribute('data-note-tables') || '').split(',').filter(function (x) { return x !== ''; }).map(Number);
    }
    // 表格：補外框、對齊、可鍵盤捲動、右側還有內容時的提示
    $$('table', content).forEach(function (t, ti) {
      var wrap = t.parentNode;
      if (!wrap.classList || !(wrap.classList.contains('sw') || wrap.classList.contains('table-wrapper'))) {
        var w = doc.createElement('div'); w.className = 'table-wrapper';
        wrap.insertBefore(w, t); w.appendChild(t); wrap = w;
      }
      if (window.WJTable) { try { window.WJTable.apply(t); } catch (e) {} }
      noteRows(t, ti);
      glueSigns(t);   // 要在下面量寬度之前
      koParen(t);
      wrap.tabIndex = 0;
      wrap.setAttribute('role', 'region');
      var h = wrap.previousElementSibling;
      if (h && /^H[2-4]$/.test(h.tagName)) wrap.setAttribute('aria-label', h.textContent.trim());
      var shy = [], fitW = 0;
      var fit = function () {
        var notes = t.classList.contains('has-notes');
        fitW = window.innerWidth;
        unHyphen(shy);
        t.classList.remove('tight', 'tighter', 'tightest', 'desk-fit');
        var mm = function (q) { return !!window.matchMedia && window.matchMedia(q).matches; };
        var small = mm('(max-width: 600px)');
        var over = function () { return t.getBoundingClientRect().width > wrap.clientWidth + 1; };
        if (small) { if (notes) ['tight', 'tighter', 'tightest'].some(function (c) { if (!over()) return true; t.classList.add(c); return false; }); }
        else if (mm('(min-width: 1101px)') && over()) t.classList.add('desk-fit');   // 桌機超寬（所有表格，驗收第八輪）：縮一級、表頭與數字格可換行
        if (notes) hyphenate(t, shy);
      };
      fit();
      window.addEventListener('resize', function () { if (window.innerWidth !== fitW) fit(); });   // 手機捲動時網址列收合也會觸發 resize，寬度沒變就不重算
      try { if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { fit(); upd(); }); } catch (e) {}   // 網頁字型載入後寬度會變，再量一次
      var upd = function () { wrap.classList.toggle('more-right', wrap.scrollWidth - wrap.clientWidth - wrap.scrollLeft > 16); };
      wrap.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd);
      upd();
    });

    // KPI：第一組超過 4 張時，手機先顯示 4 張（CSS 只在 ≤640px 收合）
    var grid = $('.kpi-grid', content);
    if (grid) {
      var n = $$('.kpi-card', grid).length;
      if (n > 4) {
        grid.classList.add('kpi-collapsible');
        var btn = doc.createElement('button');
        btn.type = 'button'; btn.className = 'kpi-more';
        var more = (content.dataset.kpiMore || 'Show %d more').replace('%d', n - 4), less = content.dataset.kpiLess || 'Show less';
        btn.textContent = more + ' ▾'; btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', function () {
          var open = grid.classList.toggle('expanded');
          btn.textContent = open ? less + ' ▴' : more + ' ▾';
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        grid.parentNode.insertBefore(btn, grid.nextSibling);
      }
    }

    // 第一個 h2 前的「📌 口徑說明」收成一行（Steve E5，2026-12-17）：手機預設收起、桌機預設展開
    var firstH2 = $('h2', content);
    $$('blockquote', content).some(function (bq) {
      if (firstH2 && (bq.compareDocumentPosition(firstH2) & Node.DOCUMENT_POSITION_PRECEDING)) return true;
      var b = bq.querySelector('strong, b');
      if (!/^\s*📌/.test(bq.textContent) || !b) return false;
      var det = doc.createElement('details'); det.className = 'basis';
      var sum = doc.createElement('summary'); sum.textContent = b.textContent.replace(/[:：]\s*$/, '').trim();
      det.appendChild(sum);
      bq.parentNode.insertBefore(det, bq); det.appendChild(bq);
      var after = b.nextSibling;
      if (after && after.nodeType === 3) after.nodeValue = after.nodeValue.replace(/^\s*[:：]\s*/, '');
      var walk = doc.createTreeWalker(bq, NodeFilter.SHOW_TEXT), tn;
      while ((tn = walk.nextNode())) { if (tn.nodeValue.trim()) { tn.nodeValue = tn.nodeValue.replace(/^\s*📌\s*/, ''); break; } }
      b.parentNode.removeChild(b);
      try { if (window.matchMedia('(min-width: 641px)').matches) det.open = true; } catch (e) {}
      return true;
    });

    // 章節導覽（桌機側欄＋手機的 #tocMobile）：抓 h2，拿掉裝飾用的 Emoji
    var tocBox = $('#tocBox'), tocList = $('#tocList');
    var heads = $$('h2', content);
    var tocM = $('#tocMobile'), tocMList = tocM ? $('ol', tocM) : null, tocMCur = tocM ? $('.toc-m-cur', tocM) : null, mLinks = [];
    if (tocM && tocMList && heads.length >= 2) {
      heads[0].parentNode.insertBefore(tocM, heads[0]);
      tocM.hidden = false;
      tocM.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) tocM.open = false; });
    }
    if (tocBox && tocList && heads.length >= 2) {
      var links = [];
      heads.forEach(function (h, i) {
        if (!h.id) h.id = 'sec-' + (i + 1);
        var label = h.textContent.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}️‍]/gu, '').replace(/\s+/g, ' ').trim();
        var li = doc.createElement('li'), a = doc.createElement('a');
        a.href = '#' + h.id; a.textContent = label; li.appendChild(a); tocList.appendChild(li); links.push(a);
        if (tocMList) { var li2 = li.cloneNode(true); tocMList.appendChild(li2); mLinks.push(li2.firstChild); }
      });
      tocBox.hidden = false;
      if ('IntersectionObserver' in window) {
        var cur = -1;
        var setActive = function (i) {
          if (i === cur) return; cur = i;
          links.forEach(function (a, k) { a.classList.toggle('active', k === i); });
          mLinks.forEach(function (a, k) { a.classList.toggle('active', k === i); });
          if (tocMCur) tocMCur.textContent = i >= 0 ? (i + 1) + '/' + heads.length + ' ' + links[i].textContent.replace(/^\d+[.、．]\s*/, '') : '';
        };
        var onScroll = function () {
          var y = window.scrollY + 120, idx = -1;
          for (var i = 0; i < heads.length; i++) if (heads[i].getBoundingClientRect().top + window.scrollY <= y) idx = i;
          setActive(idx);
          if (tocM) tocM.classList.toggle('stuck', !!tocM.parentNode && tocM.getBoundingClientRect().top <= (parseFloat(getComputedStyle(html).getPropertyValue('--nav-h')) || 56) + 1);
        };
        window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
      }
    }
  }

  /* ---------- 首頁手機分頁、顯示更多 ---------- */
  var home = $('.home');
  if (home) {
    $$('.home-tabs button', home).forEach(function (b) {
      b.addEventListener('click', function () {
        home.dataset.tab = b.dataset.tab;
        $$('.home-tabs button', home).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        track('home_tab', { tab: b.dataset.tab });
      });
    });
    var mb = $('.home-latest .more-btn', home), lg = $('.home-latest .earnings-grid', home);
    if (mb && lg) mb.addEventListener('click', function () { lg.classList.add('expanded'); });
    home.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null; if (!a) return;
      if (a.classList.contains('earning-card')) track('latest_card_click', { ticker: a.dataset.ticker || '' });
      else if (a.classList.contains('company-card')) track('company_card_click', { ticker: a.dataset.ticker || '' });
    });
  }

  /* ---------- 篩選：市場、產業、搜尋、只看已翻譯 ---------- */
  $$('[data-filter-scope]').forEach(function (scope) {
    var state = { market: '', industry: '', q: '', translated: false };
    var items = $$('[data-item]', scope);
    var empty = $('.no-results', scope);
    var groups = $$('.month-group', scope);
    var timer = null;
    // 財報列表只展開最近 2 個月，更早的收合（Steve E3／Challenger C6，2026-12-17）；搜尋或篩選時全部展開
    groups.forEach(function (g, i) {
      var h = $('.month-head', g); if (!h) return;
      var grid = $('.earnings-grid', g); if (grid && !grid.id) grid.id = 'mg-' + i;
      var b = doc.createElement('button'); b.type = 'button'; b.className = 'month-toggle';
      b.setAttribute('aria-controls', grid ? grid.id : '');
      while (h.firstChild) b.appendChild(h.firstChild);
      var arrow = doc.createElement('span'); arrow.className = 'mt-arrow'; arrow.setAttribute('aria-hidden', 'true'); b.appendChild(arrow);
      h.appendChild(b);
      var set = function (open) { g.classList.toggle('collapsed', !open); b.setAttribute('aria-expanded', open ? 'true' : 'false'); };
      set(i < 2);
      b.addEventListener('click', function () {
        if (scope.classList.contains('filtering')) return;   // 搜尋／篩選中全部展開，點了不偷改清除後的狀態
        set(g.classList.contains('collapsed'));
      });
    });
    function syncToggles() {
      var f = scope.classList.contains('filtering');
      groups.forEach(function (g) {
        var b = $('.month-toggle', g); if (!b) return;
        b.setAttribute('aria-expanded', (f || !g.classList.contains('collapsed')) ? 'true' : 'false');
        if (f) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
      });
    }
    function applyFilter() {
      var q = state.q.trim().toLowerCase(), shown = 0;
      scope.classList.toggle('filtering', !!(q || state.market || state.industry || state.translated));
      syncToggles();
      items.forEach(function (el) {
        var ok = (!state.market || el.dataset.market === state.market)
          && (!state.industry || el.dataset.industry === state.industry)
          && (!state.translated || el.dataset.fallback !== '1')
          && (!q || (el.dataset.search || '').indexOf(q) !== -1);
        el.hidden = !ok; if (ok) shown++;
      });
      groups.forEach(function (g) { g.hidden = !$$('[data-item]', g).some(function (el) { return !el.hidden; }); });
      if (empty) empty.hidden = shown > 0;
    }
    $$('[data-filter]', scope).forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.dataset.filter, val = b.dataset.value || '';
        if (key === 'translated') state.translated = val === '1'; else state[key] = val;
        $$('[data-filter="' + key + '"]', scope).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        applyFilter();
      });
    });
    var input = $('.search-input', scope);
    if (input) input.addEventListener('input', function () {
      state.q = input.value; applyFilter();
      clearTimeout(timer); timer = setTimeout(function () { if (state.q.trim()) track('site_search', { search_term: state.q.trim().slice(0, 40) }); }, 1200);
    });
  });

  // 表格以外的內文、KPI、摘要、目錄、列表卡片；放在最後，目錄與標籤文字才不會帶到看不見的字元
  if ($('main')) glueSigns($('main'));
})();
