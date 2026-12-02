/* YSB Team Prototype Display — page viewer
   Print pages: pages/01.html etc. set <body data-page="01">.
   Other prototypes: pages/other.html?id=locker-room sets <body data-mode="other">. */
(function () {
  var ROOT = "../";
  var params = new URLSearchParams(location.search);
  var isOther = document.body.getAttribute("data-mode") === "other";
  var LIST = (isOther ? (window.ysbAllOthers ? window.ysbAllOthers(true) : window.YSB_OTHER) : window.YSB_PAGES) || [];
  var GROUPS = window.YSB_GROUPS || [];
  function groupOf(p) { return GROUPS.find(function (g) { return g.id === p.group; }) || null; }
  var id = isOther ? params.get("id") || (LIST[0] && LIST[0].id) : document.body.getAttribute("data-page");
  var idx = LIST.findIndex(function (p) { return p.id === id; });
  if (idx < 0) { document.body.textContent = "Unknown page: " + id; return; }
  var page = LIST[idx];

  function pageUrl(p) { return isOther ? ROOT + "pages/other.html?id=" + encodeURIComponent(p.id) : ROOT + "pages/" + p.id + ".html"; }
  function printSrc(p) { return isOther ? "" : ROOT + "print/" + (/^\d+$/.test(p.id) ? "page-" + p.id : p.id) + ".jpg"; }
  function fix(s) { s = (s || "").trim(); return !s ? "" : /^(https?:)?\/\//i.test(s) ? s : ROOT + s.replace(/^\/+/, ""); }
  // Every page's prototypes as a list of versions: { name, by, src } (in this site) or { name, by, link } (hosted elsewhere)
  function versions(p) {
    var v = p.prototype, out = [];
    if (typeof v === "string" && v.trim()) out.push({ name: "", src: fix(v) });
    else if (Array.isArray(v)) out = v.map(function (x) { return { name: x.name || "", by: x.by || "", src: fix(x.src), link: (x.link || "").trim() }; });
    if (!out.length && p.link) out.push({ name: "", link: p.link.trim() });
    return out;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var vers = versions(page);
  var hasProto = vers.length > 0;
  var vi = Math.min(Math.max(parseInt(params.get("v"), 10) || 0, 0), Math.max(vers.length - 1, 0));
  var view = hasProto && !(params.get("view") === "print" && !isOther) ? "proto" : "print";
  var num = isOther ? page.title : /^\d+$/.test(page.id) ? String(parseInt(page.id, 10)) : page.label;

  var savedFrame = store("ysbFrame");
  var framed = savedFrame === null ? window.innerWidth >= 700 : savedFrame === "1";
  var hlOn = store("ysbNewText") === "1";
  var notesOpen = store("ysbNotesOpen") !== "0";

  document.title = (isOther ? page.title : page.label + " · " + page.title) + " — YSB Team Prototype Display";

  var icon = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>',
    other: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    marker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.5l4 4L10 18H6v-4z"/><path d="M13 7l4 4"/><path d="M4 21h16"/></svg>',
    open: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M19 14v6H4V5h6"/></svg>'
  };

  var prev = LIST[idx - 1], next = LIST[idx + 1];
  function opt(p, i) {
    var mark = !isOther && (p.prototype || p.link) ? " ●" : "";
    var label = isOther ? p.title : p.label + " · " + p.title;
    return '<option value="' + i + '"' + (i === idx ? " selected" : "") + ">" + esc(label + mark) + "</option>";
  }
  var options = !isOther ? LIST.map(opt).join("") : GROUPS.map(function (g) {
    var inG = []; LIST.forEach(function (p, i) { if (p.group === g.id) inG.push(opt(p, i)); });
    return inG.length ? '<optgroup label="' + esc(g.title) + '">' + inG.join("") + "</optgroup>" : "";
  }).join("");

  if (isOther) {
    var g = groupOf(page);
    page = Object.assign({}, page, { note: [page.cat, page.note, (g ? g.title + ". " : "") + "Not counted in the 56 pages."].filter(Boolean).join(" · ") });
  }
  var notesHtml = page.note ?
    '<div class="notes' + (notesOpen ? " open" : "") + '" id="notes"><button class="notes-head" id="notesBtn" aria-expanded="' + notesOpen + '">' +
      '<span class="notes-k">Notes</span><span class="notes-text">' + esc(page.note) + '</span><span class="notes-chev" aria-hidden="true">▾</span></button></div>' : "";

  document.body.innerHTML =
    '<header class="topbar">' +
      '<div class="tags" id="tags"></div>' +
      '<div class="actions" id="actions"></div>' +
    "</header>" + notesHtml +
    '<main class="stage" id="stage"><div class="hl-pill" id="hlPill" hidden></div><div class="device-wrap"><div class="device" id="device"><div class="screen" id="screen">' +
      (isOther ? "" : '<div class="layer" id="printLayer" hidden><img class="print" id="printImg" alt="' + esc(page.label + " print version: " + page.title) + '" src="' + printSrc(page) + '"></div>') +
      '<div class="layer" id="protoLayer" hidden><iframe id="protoFrame" title="' + esc(page.title + " prototype") + '" allow="autoplay; fullscreen; accelerometer; gyroscope; clipboard-write; web-share" allowfullscreen></iframe></div>' +
      '<div class="layer linkpanel" id="linkLayer" hidden>' + (isOther ? (page.thumb ? '<img class="print dim" alt="" src="' + ROOT + esc(page.thumb) + '">' : "") : '<img class="print dim" alt="" src="' + printSrc(page) + '">') + '<div class="lp-card" id="lpCard"></div></div>' +
    "</div></div></div></main>" +
    '<nav class="bottombar" aria-label="Page navigation">' +
      '<a class="nav-btn" href="' + ROOT + 'index.html" title="All pages">' + icon.home + "</a>" +
      '<a class="nav-btn" id="prevBtn" ' + (prev ? 'href="' + pageUrl(prev) + '"' : 'aria-disabled="true"') + ' title="Previous">' + icon.prev + '<span class="nav-label">Prev</span></a>' +
      '<select class="page-select" id="pageSelect" aria-label="Jump to page">' + options + "</select>" +
      '<a class="nav-btn" id="nextBtn" ' + (next ? 'href="' + pageUrl(next) + '"' : 'aria-disabled="true"') + ' title="Next"><span class="nav-label">Next</span>' + icon.next + "</a>" +
      '<a class="nav-btn' + (isOther ? " active" : "") + '" href="' + ROOT + 'other.html" title="Other prototypes">' + icon.other + '<span class="nav-label">Other</span></a>' +
      '<span class="hl-wrap"><span class="hl-note" id="hlNote" hidden></span><button class="nav-btn toggle hl" id="hlBtn" aria-pressed="' + hlOn + '" title="Highlight text that isn’t in the print page">' + icon.marker + '<span class="nav-label">New text</span></button></span>' +
      '<button class="nav-btn toggle" id="frameBtn" aria-pressed="' + framed + '" title="Show in phone frame">' + icon.phone + '<span class="nav-label">Frame</span></button>' +
    "</nav>";

  var tagsEl = document.getElementById("tags");
  var actionsEl = document.getElementById("actions");
  var frame = document.getElementById("protoFrame");
  var cur = function () { return vers[vi]; };

  function renderBar() {
    var isMain = view === "proto";
    var kind = isOther ? "Other prototype" : isMain ? "Prototype" : "Print version";
    var who = isMain && cur() && cur().by ? cur().by : page.assigned || (isOther && groupOf(page) ? groupOf(page).title.replace(/^From /, "") : "");
    var tags =
      '<span class="tag ' + (isMain ? "tag-proto" : "tag-print") + '">' +
        '<span class="kind">' + kind + "</span>" +
        '<span class="num">' + esc(num) + "</span>" +
      "</span>";
    if (who) tags += '<span class="tag tag-name"><span>' + esc(who) + "</span></span>";
    tagsEl.innerHTML = tags;

    var acts = "";
    if (isMain && vers.length > 1) {
      acts += '<div class="seg" role="group" aria-label="Alternate versions">' + vers.map(function (v, i) {
        return '<button data-v="' + i + '" aria-pressed="' + (i === vi) + '">' + esc(v.name || "V" + (i + 1)) + "</button>";
      }).join("") + "</div>";
    }
    if (isMain && !isOther) acts += '<button class="btn" id="toPrint"><span class="wide">View </span>print version</button>';
    if (isMain && cur().src) acts += '<a class="btn icon" href="' + esc(cur().src) + '" target="_blank" rel="noopener" title="Open prototype in a new tab">' + icon.open + "</a>";
    if (isOther && page.download) acts += '<a class="btn" href="' + esc(ROOT + page.download) + '" download>' + esc(page.downloadLabel || "Download") + "</a>";
    if (!isMain && hasProto) acts += '<button class="btn btn-back" id="toMain">← Back to prototype</button>';
    actionsEl.innerHTML = acts;

    var a = document.getElementById("toPrint"); if (a) a.onclick = function () { setView("print"); };
    var b = document.getElementById("toMain"); if (b) b.onclick = function () { setView("proto"); };
    Array.prototype.forEach.call(actionsEl.querySelectorAll(".seg button"), function (btn) {
      btn.onclick = function () { setVersion(+btn.getAttribute("data-v")); };
    });
  }

  function renderLinkCard() {
    var v = cur();
    var by = v.by || page.assigned;
    var onClaude = /claude\.ai/.test(v.link);
    if (!onClaude) {
      document.getElementById("lpCard").innerHTML =
        '<div class="lp-k">' + esc(page.kind || "Opens in a new tab") + "</div>" +
        '<div class="lp-t">' + esc(page.title) + "</div>" +
        '<a class="lp-btn" href="' + esc(v.link) + '" target="_blank" rel="noopener">Open ' + icon.open + "</a>" +
        '<p class="lp-note">This one lives on its own site, so it opens in a new tab.</p>';
      return;
    }
    document.getElementById("lpCard").innerHTML =
      '<div class="lp-k">Prototype on Claude</div>' +
      '<div class="lp-t">' + esc(page.title) + "</div>" +
      (by ? '<div class="lp-by">by ' + esc(by) + (v.name && v.name !== by ? " · " + esc(v.name) : "") + "</div>" : "") +
      '<a class="lp-btn" href="' + esc(v.link) + '" target="_blank" rel="noopener">Open prototype ' + icon.open + "</a>" +
      '<p class="lp-note">' + (by ? esc(by) + "’s prototype" : "This prototype") + " hasn’t been copied into this site yet, so it opens in Claude in a new tab.</p>";
  }

  function show(elId, on) { var el = document.getElementById(elId); if (el) el.hidden = !on; }
  function applyLayers() {
    var v = hasProto ? cur() : null;
    var local = view === "proto" && v && v.src;
    show("printLayer", view === "print");
    show("protoLayer", !!local);
    show("linkLayer", view === "proto" && v && !v.src && !!v.link);
    if (local && frame.getAttribute("src") !== v.src) frame.setAttribute("src", v.src);
    if (view === "proto" && v && !v.src && v.link) renderLinkCard();
  }
  function syncUrl() {
    var u = new URL(location.href);
    if (view === "print" && hasProto) u.searchParams.set("view", "print"); else u.searchParams.delete("view");
    if (vers.length > 1 && vi > 0) u.searchParams.set("v", vi); else u.searchParams.delete("v");
    history.replaceState(null, "", u);
  }
  function setView(v) { view = v; applyLayers(); syncUrl(); renderBar(); refreshHighlight(); }
  function setVersion(i) { if (i === vi) return; vi = i; applyLayers(); syncUrl(); renderBar(); refreshHighlight(); }

  // ---- notes box ----
  var nb = document.getElementById("notesBtn");
  if (nb) nb.onclick = function () {
    notesOpen = !notesOpen; store("ysbNotesOpen", notesOpen ? "1" : "0");
    document.getElementById("notes").classList.toggle("open", notesOpen);
    nb.setAttribute("aria-expanded", String(notesOpen));
  };

  // ---- phone frame ----
  var device = document.getElementById("device");
  var stage = document.getElementById("stage");
  var frameBtn = document.getElementById("frameBtn");
  function fit() {
    if (!framed) { device.style.transform = ""; return; }
    var pad = 20;
    var s = Math.min((stage.clientHeight - pad * 2) / 868, (stage.clientWidth - pad * 2) / 414, 1.15);
    device.style.transform = "scale(" + Math.max(s, 0.2) + ")";
  }
  function applyFrame() {
    document.body.classList.toggle("framed", framed);
    frameBtn.setAttribute("aria-pressed", String(framed));
    frameBtn.title = framed ? "Remove phone frame" : "Show in phone frame";
    fit();
  }
  frameBtn.onclick = function () { framed = !framed; store("ysbFrame", framed ? "1" : "0"); applyFrame(); };
  window.addEventListener("resize", fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);

  /* ---- New text highlighter ----
     Compares the words in a prototype (in this site) with the text of the print page
     and highlights runs of words that don't appear there in the same order.
     Uses the CSS Custom Highlight API, so the prototype's own DOM is never changed. */
  var PT = window.YSB_PRINT_TEXT || {};
  var WORD = /[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu;
  function norm(w) { return w.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/’/g, "'"); }
  var ref = (function () {
    var txt = [page.id].concat(page.compareWith || []).map(function (k) { return PT[k] || ""; }).join(" \n ");
    var t = (txt.match(WORD) || []).map(norm), words = new Set(t), bi = new Set(), tri = new Set();
    for (var i = 0; i < t.length; i++) {
      if (i + 1 < t.length) bi.add(t[i] + " " + t[i + 1]);
      if (i + 2 < t.length) tri.add(t[i] + " " + t[i + 1] + " " + t[i + 2]);
    }
    return { n: t.length, words: words, bi: bi, tri: tri };
  })();
  var hlBtn = document.getElementById("hlBtn"), pill = document.getElementById("hlPill");
  var observer = null, timer = null, observedDoc = null;
  var hlNote;
  function setNote(text, kind) {
    hlNote = hlNote || document.getElementById("hlNote");
    if (!hlOn || !text) { hlNote.hidden = true; return; }
    hlNote.hidden = false; hlNote.className = "hl-note" + (kind ? " " + kind : ""); hlNote.textContent = text;
  }
  function setPill(msg, kind) {
    if (!hlOn || !msg) { pill.hidden = true; return; }
    pill.hidden = false; pill.className = "hl-pill" + (kind ? " " + kind : ""); pill.innerHTML = msg;
  }
  function clearHighlight() {
    try { var W = frame.contentWindow; if (W && W.CSS && W.CSS.highlights) W.CSS.highlights.delete("ysb-new"); } catch (e) {}
    if (observer) { observer.disconnect(); observer = null; observedDoc = null; }
  }
  function scan(doc) {
    var toks = [], perNode = new Map();
    var walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest("script,style,noscript,template,textarea,title") || !/\S/.test(n.data)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = walker.nextNode())) {
      var m; WORD.lastIndex = 0; var c = 0;
      while ((m = WORD.exec(n.data))) { toks.push({ node: n, s: m.index, e: m.index + m[0].length, w: norm(m[0]) }); c++; }
      perNode.set(n, c);
    }
    var W = function (i) { return toks[i] ? toks[i].w : null; };
    var ranges = [], visible = 0, run = null;
    function flush() {
      if (!run) return;
      var r = doc.createRange(); r.setStart(run.node, run.s); r.setEnd(run.node, run.e); ranges.push(r);
      if (r.getClientRects().length) visible++;
      run = null;
    }
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], w = t.w, ok = false;
      for (var k = -2; k <= 0 && !ok; k++) { var a = W(i + k), b = W(i + k + 1), c2 = W(i + k + 2); if (a && b && c2 && ref.tri.has(a + " " + b + " " + c2)) ok = true; }
      if (!ok) { var p = W(i - 1), q = W(i + 1);
        if (p && ref.bi.has(p + " " + w) && (p.length > 3 || w.length > 3)) ok = true;
        else if (q && ref.bi.has(w + " " + q) && (q.length > 3 || w.length > 3)) ok = true; }
      if (!ok && perNode.get(t.node) <= 2 && ref.words.has(w)) ok = true;
      if (/^\d+$/.test(w) && ref.words.has(w)) ok = true;
      if (ok) { flush(); continue; }
      if (run && run.node === t.node) run.e = t.e; else { flush(); run = { node: t.node, s: t.s, e: t.e }; }
    }
    flush();
    return { ranges: ranges, visible: visible, words: toks.length };
  }
  function applyHighlight() {
    if (!hlOn) return;
    var v = hasProto ? cur() : null;
    if (view !== "proto" || !v) { setNote(hasProto ? "Print page" : "No prototype yet", "muted"); setPill(hasProto ? "You’re looking at the print page. Go back to the prototype to see new text." : "No prototype yet, so there’s nothing to compare.", "muted"); return; }
    if (!v.src) { setNote("Can’t check", "muted"); setPill("Can’t check prototypes hosted on Claude. Once the files are copied in, new text will show here.", "muted"); return; }
    var crossSite = false;
    try { crossSite = /^https?:/i.test(v.src) && new URL(v.src, location.href).origin !== location.origin; } catch (e) {}
    if (crossSite) { setNote("Can’t check", "muted"); setPill("Can’t check prototypes hosted on another site. Copy the files into this site to check new text.", "muted"); return; }
    if (!isOther && ref.n < 5) { setNote("Can’t check", "muted"); setPill("There’s no print text for this page to compare against.", "muted"); return; }
    if (isOther) { setNote("No print page", "muted"); setPill("Other prototypes have no print page to compare against.", "muted"); return; }
    var doc, Win;
    try { doc = frame.contentDocument; Win = frame.contentWindow; } catch (e) { doc = null; }
    if (!doc || !doc.body) { setNote("Checking…", "muted"); setPill(""); return; }
    if (!Win.CSS || !Win.CSS.highlights || !Win.Highlight) { setNote("Can’t check", "muted"); setPill("This browser can’t highlight inside prototypes. Try a current Chrome, Edge or Safari.", "muted"); return; }
    if (!doc.getElementById("ysb-hl-style")) {
      var st = doc.createElement("style"); st.id = "ysb-hl-style";
      st.textContent = "::highlight(ysb-new){background-color:#ffd60a;color:#111;}";
      (doc.head || doc.documentElement).appendChild(st);
    }
    var res = scan(doc);
    var hl = new Win.Highlight(); res.ranges.forEach(function (r) { hl.add(r); }); Win.CSS.highlights.set("ysb-new", hl);
    var n = res.ranges.length;
    if (res.words === 0) {
      setNote("Can’t check", "muted");
      setPill("No readable text found. Words drawn in 3D, on a canvas or in images can’t be checked.", "muted");
    } else if (n === 0) {
      setNote("No text changed", "same");
      setPill("No text changed: every word here is on the print page. (Text in images or 3D isn’t checked.)", "same");
    } else {
      setNote(n + " new " + (n === 1 ? "bit" : "bits"), "");
      setPill('<span class="sw"></span> <b>' + n + "</b> new " + (n === 1 ? "bit" : "bits") + " of text not in print" + (res.visible < n ? " (" + res.visible + " on screen now)" : "") + ' <span class="dim">· approx. · images &amp; 3D not checked</span>');
    }
    if (observedDoc !== doc) {
      if (observer) observer.disconnect();
      observer = new Win.MutationObserver(function () { clearTimeout(timer); timer = setTimeout(applyHighlight, 450); });
      observer.observe(doc.body, { childList: true, subtree: true, characterData: true });
      observedDoc = doc;
    }
  }
  function refreshHighlight() {
    hlBtn.setAttribute("aria-pressed", String(hlOn));
    if (!hlOn) { clearHighlight(); setPill(""); setNote(""); return; }
    applyHighlight();
  }
  hlBtn.onclick = function () { hlOn = !hlOn; store("ysbNewText", hlOn ? "1" : "0"); refreshHighlight(); };
  frame.addEventListener("load", function () { observedDoc = null; if (observer) { observer.disconnect(); observer = null; } if (hlOn) setTimeout(applyHighlight, 300); });
  // scrolling inside the prototype changes what's on screen, so recount now and then
  setInterval(function () { if (hlOn && view === "proto" && cur() && cur().src) applyHighlight(); }, 4000);

  // ---- navigation ----
  document.getElementById("pageSelect").onchange = function (e) { location.href = pageUrl(LIST[+e.target.value]); };
  document.addEventListener("keydown", function (e) {
    if (e.target.tagName === "SELECT" || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft" && prev) location.href = pageUrl(prev);
    if (e.key === "ArrowRight" && next) location.href = pageUrl(next);
  });
  var img = document.getElementById("printImg"), sx = 0, sy = 0;
  if (img) {
    img.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    img.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0 && next) location.href = pageUrl(next);
        if (dx > 0 && prev) location.href = pageUrl(prev);
      }
    });
  }
  if (!isOther) [prev, next].forEach(function (p) { if (p) { var i = new Image(); i.src = printSrc(p); } });

  applyLayers();
  renderBar();
  applyFrame();
  refreshHighlight();
})();
