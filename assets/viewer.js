/* YSB Team Prototype Display — page viewer
   Print pages: pages/01.html etc. set <body data-page="01">.
   Other prototypes: pages/other.html?id=locker-room sets <body data-mode="other">. */
(function () {
  var ROOT = "../";
  var params = new URLSearchParams(location.search);
  var isOther = document.body.getAttribute("data-mode") === "other";
  var LIST = (isOther ? window.YSB_OTHER : window.YSB_PAGES) || [];
  var id = isOther ? params.get("id") || (LIST[0] && LIST[0].id) : document.body.getAttribute("data-page");
  var idx = LIST.findIndex(function (p) { return p.id === id; });
  if (idx < 0) { document.body.textContent = "Unknown page: " + id; return; }
  var page = LIST[idx];

  function pageUrl(p) { return isOther ? ROOT + "pages/other.html?id=" + encodeURIComponent(p.id) : ROOT + "pages/" + p.id + ".html"; }
  function printSrc(p) { return isOther ? "" : ROOT + "print/" + (/^\d+$/.test(p.id) ? "page-" + p.id : p.id) + ".jpg"; }
  function fix(s) { s = (s || "").trim(); return !s ? "" : /^(https?:)?\/\//i.test(s) ? s : ROOT + s.replace(/^\/+/, ""); }
  function versions(p) {
    var v = p.prototype;
    if (!v) return [];
    if (typeof v === "string") return [{ name: "", src: fix(v) }];
    return v.map(function (x) { return { name: x.name || "", src: fix(x.src) }; });
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var vers = versions(page);
  var link = (page.link || "").trim();
  var main = vers.length ? "proto" : link ? "link" : "print";
  var vi = Math.min(Math.max(parseInt(params.get("v"), 10) || 0, 0), Math.max(vers.length - 1, 0));
  var view = !isOther && main !== "print" && params.get("view") === "print" ? "print" : main;
  var num = isOther ? page.title : /^\d+$/.test(page.id) ? String(parseInt(page.id, 10)) : page.label;

  var savedFrame = store("ysbFrame");
  var framed = savedFrame === null ? window.innerWidth >= 700 : savedFrame === "1";

  document.title = (isOther ? page.title : page.label + " · " + page.title) + " — YSB Team Prototype Display";

  var icon = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>',
    other: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    open: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M19 14v6H4V5h6"/></svg>'
  };

  var prev = LIST[idx - 1], next = LIST[idx + 1];
  var options = LIST.map(function (p, i) {
    var mark = p.prototype || p.link ? " ●" : "";
    var label = isOther ? p.title : p.label + " · " + p.title;
    return '<option value="' + i + '"' + (i === idx ? " selected" : "") + ">" + esc(label + mark) + "</option>";
  }).join("");

  var who = page.assigned ? esc(page.assigned) + "’s prototype" : "This prototype";
  var linkPanel = link ?
    '<div class="layer linkpanel" id="linkLayer"' + (view === "link" ? "" : " hidden") + '>' +
      (isOther ? "" : '<img class="print dim" alt="" src="' + printSrc(page) + '">') +
      '<div class="lp-card">' +
        '<div class="lp-k">Prototype on Claude</div>' +
        '<div class="lp-t">' + esc(page.title) + "</div>" +
        (page.assigned ? '<div class="lp-by">by ' + esc(page.assigned) + "</div>" : "") +
        '<a class="lp-btn" href="' + esc(link) + '" target="_blank" rel="noopener">Open prototype ' + icon.open + "</a>" +
        '<p class="lp-note">' + who + " hasn’t been copied into this site yet, so it opens in Claude in a new tab.</p>" +
      "</div></div>" : "";

  document.body.innerHTML =
    '<header class="topbar">' +
      '<div class="tags" id="tags"></div>' +
      '<div class="actions" id="actions"></div>' +
    "</header>" +
    '<main class="stage" id="stage"><div class="device-wrap"><div class="device" id="device"><div class="screen" id="screen">' +
      (isOther ? "" : '<div class="layer" id="printLayer"' + (view === "print" ? "" : " hidden") + '><img class="print" id="printImg" alt="' + esc(page.label + " print version: " + page.title) + '" src="' + printSrc(page) + '"></div>') +
      (vers.length ? '<div class="layer" id="protoLayer"' + (view === "proto" ? "" : " hidden") + '><iframe id="protoFrame" title="' + esc(page.title + " prototype") + '" src="' + esc(vers[vi].src) + '" allow="autoplay; fullscreen; accelerometer; gyroscope; clipboard-write; web-share" allowfullscreen></iframe></div>' : "") +
      linkPanel +
    "</div></div></div></main>" +
    '<nav class="bottombar" aria-label="Page navigation">' +
      '<a class="nav-btn" href="' + ROOT + 'index.html" title="All pages">' + icon.home + "</a>" +
      '<a class="nav-btn" id="prevBtn" ' + (prev ? 'href="' + pageUrl(prev) + '"' : 'aria-disabled="true"') + ' title="Previous">' + icon.prev + '<span class="nav-label">Prev</span></a>' +
      '<select class="page-select" id="pageSelect" aria-label="Jump to page">' + options + "</select>" +
      '<a class="nav-btn" id="nextBtn" ' + (next ? 'href="' + pageUrl(next) + '"' : 'aria-disabled="true"') + ' title="Next"><span class="nav-label">Next</span>' + icon.next + "</a>" +
      '<a class="nav-btn' + (isOther ? " active" : "") + '" href="' + ROOT + 'other.html" title="Other prototypes">' + icon.other + '<span class="nav-label">Other</span></a>' +
      '<button class="nav-btn toggle" id="frameBtn" aria-pressed="' + framed + '" title="Show in phone frame">' + icon.phone + '<span class="nav-label">Frame</span></button>' +
    "</nav>";

  var tagsEl = document.getElementById("tags");
  var actionsEl = document.getElementById("actions");

  function renderBar() {
    var isMain = view !== "print";
    var kind = isOther ? "Other prototype" : isMain ? "Prototype" : "Print version";
    var tags =
      '<span class="tag ' + (isMain ? "tag-proto" : "tag-print") + '">' +
        '<span class="kind">' + kind + "</span>" +
        '<span class="num">' + esc(num) + "</span>" +
      "</span>";
    if (page.assigned) tags += '<span class="tag tag-name"><span>' + esc(page.assigned) + "</span></span>";
    tagsEl.innerHTML = tags;

    var acts = "";
    if (view === "proto" && vers.length > 1) {
      acts += '<div class="seg" role="group" aria-label="Versions">' + vers.map(function (v, i) {
        return '<button data-v="' + i + '" aria-pressed="' + (i === vi) + '">' + esc(v.name || "V" + (i + 1)) + "</button>";
      }).join("") + "</div>";
    }
    if (isMain && !isOther) acts += '<button class="btn" id="toPrint"><span class="wide">View </span>print version</button>';
    if (view === "proto") acts += '<a class="btn icon" href="' + esc(vers[vi].src) + '" target="_blank" rel="noopener" title="Open prototype in a new tab">' + icon.open + "</a>";
    if (!isMain) acts += '<button class="btn btn-back" id="toMain">← Back to prototype</button>';
    actionsEl.innerHTML = acts;

    var a = document.getElementById("toPrint"); if (a) a.onclick = function () { setView("print"); };
    var b = document.getElementById("toMain"); if (b) b.onclick = function () { setView(main); };
    Array.prototype.forEach.call(actionsEl.querySelectorAll(".seg button"), function (btn) {
      btn.onclick = function () { setVersion(+btn.getAttribute("data-v")); };
    });
  }

  function syncUrl() {
    var u = new URL(location.href);
    if (view === "print" && main !== "print") u.searchParams.set("view", "print"); else u.searchParams.delete("view");
    if (vers.length > 1 && vi > 0) u.searchParams.set("v", vi); else u.searchParams.delete("v");
    history.replaceState(null, "", u);
  }
  function show(elId, on) { var el = document.getElementById(elId); if (el) el.hidden = !on; }
  function setView(v) {
    view = v;
    show("printLayer", v === "print"); show("protoLayer", v === "proto"); show("linkLayer", v === "link");
    syncUrl(); renderBar();
  }
  function setVersion(i) {
    if (i === vi) return;
    vi = i;
    document.getElementById("protoFrame").src = vers[vi].src;
    syncUrl(); renderBar();
  }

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

  // ---- navigation ----
  document.getElementById("pageSelect").onchange = function (e) { location.href = pageUrl(LIST[+e.target.value]); };
  document.addEventListener("keydown", function (e) {
    if (e.target.tagName === "SELECT" || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft" && prev) location.href = pageUrl(prev);
    if (e.key === "ArrowRight" && next) location.href = pageUrl(next);
  });
  // swipe across a print page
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

  renderBar();
  applyFrame();
})();
