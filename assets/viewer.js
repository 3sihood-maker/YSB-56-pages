/* YSB Team Prototype Display — page viewer
   Each page file (pages/01.html etc.) sets <body data-page="01"> and loads this. */
(function () {
  var ROOT = "../";
  var PAGES = window.YSB_PAGES || [];
  var id = document.body.getAttribute("data-page");
  var idx = PAGES.findIndex(function (p) { return p.id === id; });
  if (idx < 0) { document.body.textContent = "Unknown page: " + id; return; }
  var page = PAGES[idx];

  function pageUrl(p) { return ROOT + "pages/" + p.id + ".html"; }
  function printSrc(p) { return ROOT + "print/" + (/^\d+$/.test(p.id) ? "page-" + p.id : p.id) + ".jpg"; }
  function protoSrc(p) {
    var s = (p.prototype || "").trim();
    if (!s) return "";
    return /^(https?:)?\/\//i.test(s) ? s : ROOT + s.replace(/^\/+/, "");
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var proto = protoSrc(page);
  var num = /^\d+$/.test(page.id) ? String(parseInt(page.id, 10)) : page.label;
  var params = new URLSearchParams(location.search);
  var view = proto && params.get("view") !== "print" ? "proto" : "print";

  var savedFrame = store("ysbFrame");
  var framed = savedFrame === null ? window.innerWidth >= 700 : savedFrame === "1";

  document.title = page.label + " · " + page.title + " — YSB Team Prototype Display";

  var icon = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>',
    open: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M19 14v6H4V5h6"/></svg>'
  };

  var prev = PAGES[idx - 1], next = PAGES[idx + 1];
  var options = PAGES.map(function (p, i) {
    var mark = p.prototype ? " ●" : "";
    return '<option value="' + i + '"' + (i === idx ? " selected" : "") + ">" + esc(p.label + " · " + p.title + mark) + "</option>";
  }).join("");

  document.body.innerHTML =
    '<header class="topbar">' +
      '<div class="tags" id="tags"></div>' +
      '<div class="actions" id="actions"></div>' +
    "</header>" +
    '<main class="stage" id="stage"><div class="device-wrap"><div class="device" id="device"><div class="screen" id="screen">' +
      '<div class="layer" id="printLayer"' + (view === "print" ? "" : " hidden") + '><img class="print" id="printImg" alt="' + esc(page.label + " print version: " + page.title) + '" src="' + printSrc(page) + '"></div>' +
      (proto ? '<div class="layer" id="protoLayer"' + (view === "proto" ? "" : " hidden") + '><iframe id="protoFrame" title="' + esc(page.label + " prototype") + '" src="' + esc(proto) + '" allow="autoplay; fullscreen; accelerometer; gyroscope; clipboard-write" allowfullscreen></iframe></div>' : "") +
    "</div></div></div></main>" +
    '<nav class="bottombar" aria-label="Page navigation">' +
      '<a class="nav-btn" href="' + ROOT + 'index.html" title="All pages">' + icon.home + "</a>" +
      '<a class="nav-btn" id="prevBtn" ' + (prev ? 'href="' + pageUrl(prev) + '" title="' + esc(prev.label) + '"' : 'aria-disabled="true"') + ">" + icon.prev + '<span class="nav-label">Prev</span></a>' +
      '<select class="page-select" id="pageSelect" aria-label="Jump to page">' + options + "</select>" +
      '<a class="nav-btn" id="nextBtn" ' + (next ? 'href="' + pageUrl(next) + '" title="' + esc(next.label) + '"' : 'aria-disabled="true"') + '><span class="nav-label">Next</span>' + icon.next + "</a>" +
      '<button class="nav-btn toggle" id="frameBtn" aria-pressed="' + framed + '" title="Show in phone frame">' + icon.phone + '<span class="nav-label">Frame</span></button>' +
    "</nav>";

  var tagsEl = document.getElementById("tags");
  var actionsEl = document.getElementById("actions");

  function renderBar() {
    var isProto = view === "proto";
    var tags =
      '<span class="tag ' + (isProto ? "tag-proto" : "tag-print") + '">' +
        '<span class="kind">' + (isProto ? "Prototype" : "Print version") + "</span>" +
        '<span class="num">' + esc(num) + "</span>" +
      "</span>";
    if (page.assigned) tags += '<span class="tag tag-name"><span>' + esc(page.assigned) + "</span></span>";
    tagsEl.innerHTML = tags;

    var acts = "";
    if (proto && isProto) {
      acts += '<button class="btn" id="toPrint"><span class="wide">View </span>print version</button>' +
              '<a class="btn icon" href="' + esc(proto) + '" target="_blank" rel="noopener" title="Open prototype in a new tab">' + icon.open + "</a>";
    } else if (proto) {
      acts += '<button class="btn btn-back" id="toProto">← Back to prototype</button>';
    }
    actionsEl.innerHTML = acts;
    var a = document.getElementById("toPrint"); if (a) a.onclick = function () { setView("print"); };
    var b = document.getElementById("toProto"); if (b) b.onclick = function () { setView("proto"); };
  }

  function setView(v) {
    view = v;
    document.getElementById("printLayer").hidden = v !== "print";
    var pl = document.getElementById("protoLayer"); if (pl) pl.hidden = v !== "proto";
    var u = new URL(location.href);
    if (v === "print" && proto) u.searchParams.set("view", "print"); else u.searchParams.delete("view");
    history.replaceState(null, "", u);
    renderBar();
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
  document.getElementById("pageSelect").onchange = function (e) { location.href = pageUrl(PAGES[+e.target.value]); };
  document.addEventListener("keydown", function (e) {
    if (e.target.tagName === "SELECT" || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft" && prev) location.href = pageUrl(prev);
    if (e.key === "ArrowRight" && next) location.href = pageUrl(next);
  });
  // swipe on the print page
  var img = document.getElementById("printImg"), sx = 0, sy = 0;
  img.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  img.addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0 && next) location.href = pageUrl(next);
      if (dx > 0 && prev) location.href = pageUrl(prev);
    }
  });
  // preload neighbours' print images
  [prev, next].forEach(function (p) { if (p) { var i = new Image(); i.src = printSrc(p); } });

  renderBar();
  applyFrame();
})();
