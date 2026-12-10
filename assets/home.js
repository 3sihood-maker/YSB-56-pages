/* YSB Team Prototype Display — home page and Other Prototypes page */
(function () {
  var isOtherPage = document.body.getAttribute("data-mode") === "other";
  var PAGES = window.YSB_PAGES || [];
  var GROUPS = window.YSB_GROUPS || [];
  var OTHERS = window.ysbAllOthers ? window.ysbAllOthers() : [];
  var OTHER_PROTOS = window.ysbAllOthers ? window.ysbAllOthers(true) : [];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function thumb(p) { return "thumbs/" + (/^\d+$/.test(p.id) ? "page-" + p.id : p.id) + ".jpg"; }
  function status(p) { return p.prototype || p.link ? "proto" : p.assigned ? "assigned" : "open"; }

  // ---------- counts ----------
  var total = PAGES.length;
  var nProto = PAGES.filter(function (p) { return status(p) === "proto"; }).length;
  var nAssignedOnly = PAGES.filter(function (p) { return status(p) === "assigned"; }).length;
  Array.prototype.forEach.call(document.querySelectorAll("[data-count=other]"), function (el) { el.textContent = OTHER_PROTOS.length; });

  var statsEl = document.getElementById("stats");
  if (statsEl) {
    statsEl.innerHTML =
      '<div class="stat"><div class="n">' + total + '</div><div class="l">Pages + covers</div></div>' +
      '<div class="stat assigned"><div class="n">' + PAGES.filter(function (p) { return p.assigned; }).length + '</div><div class="l">Assigned</div></div>' +
      '<div class="stat proto"><div class="n">' + nProto + '</div><div class="l">Prototypes in</div></div>' +
      '<a class="stat other" href="#other"><div class="n">' + OTHER_PROTOS.length + '</div><div class="l">Other prototypes made</div></a>';
    document.getElementById("progress").innerHTML =
      '<i class="p" style="width:' + (nProto / total * 100) + '%"></i>' +
      '<i class="a" style="width:' + (nAssignedOnly / total * 100) + '%"></i>';
  }

  // ---------- feedback rounds, by page ----------
  var FB = {};
  (window.YSB_FEEDBACK || []).forEach(function (r) {
    (r.pages || []).forEach(function (id) { (FB[id] = FB[id] || []).push(r); });
  });

  // ---------- the 56 pages ----------
  var grid = document.getElementById("grid");
  var filter = "all";
  function pageCard(p) {
    var s = status(p);
    var nv = Array.isArray(p.prototype) ? p.prototype.length : 0;
    var isLink = (!p.prototype && p.link) || (nv > 0 && p.prototype.every(function (v) { return !v.src && v.link; }));
    return '<a class="card ' + (s === "proto" ? "is-proto " : "") + (isLink ? "is-link" : "") + '" href="pages/' + p.id + '.html">' +
      '<div class="thumb"><img loading="lazy" src="' + thumb(p) + '" alt="">' +
        '<span class="badge">' + (s === "proto" ? (isLink ? "On Claude ↗" : "Prototype") : "Print") + "</span>" +
        (nv > 1 ? '<span class="badge multi">' + nv + " versions</span>" : "") +
      "</div>" +
      (FB[p.id] ? '<span class="fb-tab" role="button" tabindex="0" data-fb="' + esc(p.id) + '" aria-label="Read Si\u2019s feedback on ' + esc(p.label) + '">Feedback</span>' : "") +
      '<div class="meta">' +
        '<div class="pg">' + esc(p.label) + "</div>" +
        '<div class="tt">' + esc(p.title) + "</div>" +
        (p.note ? '<div class="note">' + esc(p.note) + "</div>" : "") +
        (p.assigned ? '<span class="who">' + esc(p.assigned) + "</span>" : '<span class="who none">Not assigned</span>') +
      "</div></a>";
  }
  function renderPages() {
    if (!grid) return;
    var list = PAGES.filter(function (p) {
      var s = status(p);
      return filter === "all" || (filter === "feedback" ? !!FB[p.id] : filter === "assigned" ? !!p.assigned : s === filter);
    });
    grid.innerHTML = list.length ? list.map(pageCard).join("") : '<p class="empty">Nothing here yet.</p>';
  }
  Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (b) {
    b.onclick = function () {
      filter = b.getAttribute("data-f");
      Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      renderPages();
    };
  });
  renderPages();

  // ---------- feedback sheet (pops up beside the page card) ----------
  var fbLayer = null, fbCard = null, fbLastFocus = null;
  function protoLink(p, r) {
    if (r.prototype) return r.prototype;
    var v = Array.isArray(p.prototype) ? p.prototype[0] : null;
    var u = v ? (v.link || v.src) : (p.prototype || p.link || "");
    if (u && !/^https?:/.test(u)) u = new URL(u, location.href).href;
    return u || new URL("pages/" + p.id + ".html", location.href).href;
  }
  // a comment is "text" (by the round's from/on) or { text, by, on }
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || ""); if (!m) return iso || "";
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()];
  }
  function norm(c, r, i) {
    return typeof c === "string" ? { text: c, by: r.from || "", on: r.on || "", i: i } : { text: c.text, by: c.by || r.from || "", on: c.on || r.on || "", i: i };
  }
  // all the rounds for one page, merged into one sheet, newest comments first
  function mergeRounds(p, rounds) {
    var m = { good: [], push: [], notes: [] }, k = 0;
    rounds.forEach(function (r) {
      ["label", "title", "who", "prototype"].forEach(function (f) { if (r[f] && !m[f]) m[f] = r[f]; });
      r.good.forEach(function (c) { m.good.push(norm(c, r, k++)); });
      r.push.forEach(function (c) { m.push.push(norm(c, r, k++)); });
      if (r.pushNote) m.notes.push(norm(r.pushNote, r, k++));
    });
    function newest(a, b) { return a.on < b.on ? 1 : a.on > b.on ? -1 : a.i - b.i; }
    m.good.sort(newest); m.push.sort(newest);
    m.label = m.label || p.label; m.title = m.title || p.title; m.who = m.who || p.assigned || "";
    m.latest = [].concat(m.good, m.push).reduce(function (a, c) { return c.on > a ? c.on : a; }, "");
    return m;
  }
  function cSig(c) { return c.by ? c.by + (c.on ? ", " + fmtDate(c.on) : "") : fmtDate(c.on); }
  function cHtml(c) { var sig = cSig(c); return esc(c.text) + (sig ? ' <span class="fb-by">(' + esc(sig) + ")</span>" : ""); }
  function fbText(p, r) {
    var lines = [
      "Feedback on my YSB prototype: " + r.label + " – " + r.title + (r.who ? " (" + r.who + ")" : ""),
      "Prototype: " + protoLink(p, r),
      "",
      "WORKING WELL"
    ];
    r.good.forEach(function (c) { lines.push("- " + c.text + (cSig(c) ? " (" + cSig(c) + ")" : "")); });
    lines.push("", "TRY THIS AND PUSH HERE");
    r.push.forEach(function (c, i) { lines.push((i + 1) + ". " + c.text + (cSig(c) ? " (" + cSig(c) + ")" : "")); });
    r.notes.forEach(function (c) { lines.push("", c.text + (cSig(c) ? " (" + cSig(c) + ")" : "")); });
    lines.push("", "What are your thoughts on this feedback? Which points would you tackle first, and how would you change my prototype to apply them?");
    return lines.join("\n");
  }
  function copyText(t, btn) {
    function done(ok) {
      btn.classList.toggle("ok", ok);
      btn.querySelector("b").textContent = ok ? "Copied ✓" : "Couldn’t copy. Select the text instead";
      setTimeout(function () { btn.classList.remove("ok"); btn.querySelector("b").textContent = "Copy this text"; }, 2200);
    }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { done(true); }, fallback);
    else fallback();
  }
  function closeFb() {
    if (!fbLayer) return;
    fbLayer.remove(); fbLayer = null;
    if (fbCard) fbCard.classList.remove("fb-lift"); fbCard = null;
    document.documentElement.classList.remove("fb-open");
    if (fbLastFocus) fbLastFocus.focus();
  }
  function placeSheet(sheet, card) {
    var vw = window.innerWidth, vh = window.innerHeight, gap = 16, m = 12;
    if (vw < 700) { sheet.classList.add("centred"); return; }
    var r = card.getBoundingClientRect();
    var w = Math.min(460, vw - 2 * m);
    sheet.style.width = w + "px";
    var left = r.right + gap + w <= vw - m ? r.right + gap : (r.left - gap - w >= m ? r.left - gap - w : (vw - w) / 2);
    var h = sheet.offsetHeight;
    var top = Math.max(m, Math.min(r.top, vh - h - m));
    sheet.style.left = left + "px"; sheet.style.top = top + "px";
    sheet.classList.add(left > r.left ? "from-left" : "from-right");
  }
  function openFb(id, tab) {
    closeFb();
    var p = PAGES.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      var o = OTHERS.filter(function (x) { return x.id === id; })[0];
      if (o) p = { id: o.id, label: "Other prototype", title: o.title, assigned: o.assigned, prototype: o.prototype || "", link: o.link };
    }
    var rounds = FB[id]; if (!p || !rounds) return;
    var r = mergeRounds(p, rounds);
    fbLastFocus = tab;
    fbCard = tab.closest(".card, .ocard");
    document.documentElement.classList.add("fb-open");
    fbLayer = document.createElement("div");
    fbLayer.className = "fb-layer";
    var head = '<div class="fb-head"><span class="fb-stamp">Feedback</span>' +
      '<div class="fb-for"><b>' + esc(r.label) + " · " + esc(r.title || p.title) + "</b><span>" + (r.who ? "For " + esc(r.who) + " · " : "") + "Latest " + esc(fmtDate(r.latest)) + " · newest first</span></div></div>";
    var front = '<div class="fb-face fb-front" aria-hidden="false">' + head +
      '<h3 class="fb-h good">Working well</h3><ul class="fb-good">' + (r.good.length ? r.good.map(function (c) { return "<li>" + cHtml(c) + "</li>"; }).join("") : '<li class="fb-none">Nothing here yet.</li>') + "</ul>" +
      '<button class="fb-turn" data-turn="1">Turn over for <b>Try this and push here</b> →</button></div>';
    var back = '<div class="fb-face fb-back" aria-hidden="true">' + head +
      '<h3 class="fb-h push">Try this and push here</h3><ol class="fb-push">' + r.push.map(function (c) { return "<li>" + cHtml(c) + "</li>"; }).join("") + "</ol>" +
      r.notes.map(function (c) { return '<p class="fb-pnote">' + cHtml(c) + "</p>"; }).join("") +
      '<button class="fb-turn" data-turn="0">← Turn back to <b>Working well</b></button></div>';
    fbLayer.innerHTML = '<div class="fb-backdrop"></div>' +
      '<div class="fb-sheet" role="dialog" aria-modal="true" aria-label="Feedback on ' + esc(r.label) + '">' +
        '<button class="fb-close" aria-label="Close">×</button>' +
        '<div class="fb-flip"><div class="fb-inner">' + front + back + "</div></div>" +
        '<div class="fb-foot"><button class="fb-copy">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg><b>Copy this text</b></button>' +
          '<p class="fb-tip">Copies both sides. Paste it into Claude (with your prototype open in the same chat) and ask for its thoughts.</p></div>' +
      "</div>";
    document.body.appendChild(fbLayer);
    if (fbCard) fbCard.classList.add("fb-lift");
    var sheet = fbLayer.querySelector(".fb-sheet");
    placeSheet(sheet, fbCard || tab);
    fbLayer.querySelector(".fb-backdrop").onclick = closeFb;
    fbLayer.querySelector(".fb-close").onclick = closeFb;
    Array.prototype.forEach.call(fbLayer.querySelectorAll(".fb-turn"), function (b) {
      b.onclick = function () {
        var back = b.getAttribute("data-turn") === "1";
        sheet.classList.toggle("turned", back);
        fbLayer.querySelector(".fb-front").setAttribute("aria-hidden", String(back));
        fbLayer.querySelector(".fb-back").setAttribute("aria-hidden", String(!back));
        var other = fbLayer.querySelector(back ? ".fb-back .fb-turn" : ".fb-front .fb-turn");
        setTimeout(function () { other.focus(); }, 350);
      };
    });
    var copyBtn = fbLayer.querySelector(".fb-copy");
    copyBtn.onclick = function () { copyText(fbText(p, r), copyBtn); };
    fbLayer.querySelector(".fb-front .fb-turn").focus();
  }
  [grid, document.getElementById("otherGroups")].forEach(function (box) {
    if (!box) return;
    box.addEventListener("click", function (e) {
      var t = e.target.closest(".fb-tab");
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      openFb(t.getAttribute("data-fb"), t);
    });
    box.addEventListener("keydown", function (e) {
      var t = e.target.closest && e.target.closest(".fb-tab");
      if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openFb(t.getAttribute("data-fb"), t); }
    });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeFb(); });
  window.addEventListener("resize", closeFb);

  // ---------- other prototypes, grouped ----------
  var otherEl = document.getElementById("otherGroups");
  var dlIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>';
  var readIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3z"/><path d="M21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/></svg>';
  function fileCard(o) {
    var openHref = o.prototype ? "pages/other.html?id=" + encodeURIComponent(o.id) : o.read;
    var newTab = !o.prototype;
    var fname = (o.download || "").split("/").pop();
    return '<div class="ocard doc">' +
      '<a class="othumb" href="' + esc(openHref) + '"' + (newTab ? ' target="_blank" rel="noopener"' : "") + '>' +
        (o.thumb ? '<img loading="lazy" src="' + esc(o.thumb) + '" alt="">' : '<span class="big">' + esc(o.title) + "</span>") +
        '<span class="badge">' + esc(o.kind || (o.prototype ? "App" : "Document")) + "</span></a>" +
      '<div class="meta">' +
        (o.cat ? '<div class="pg">' + esc(o.cat) + "</div>" : "") +
        '<div class="tt">' + esc(o.title) + "</div>" +
        (o.assigned ? '<span class="who">' + esc(o.assigned) + "</span>" : "") +
        '<details class="sum"><summary>Quick summary</summary><p>' + esc(o.note || "") + "</p></details>" +
        '<div class="doc-btns">' +
          '<a class="dbtn" href="' + esc(openHref) + '"' + (newTab ? ' target="_blank" rel="noopener"' : "") + ">" + readIcon + esc(o.readLabel || (o.prototype ? "Open" : "Read")) + "</a>" +
          (o.download ? '<a class="dbtn ghost" href="' + esc(o.download) + '" download="' + esc(fname) + '">' + dlIcon + esc(o.downloadLabel || "Download") + "</a>" : "") +
        "</div>" +
      "</div></div>";
  }
  function noteCard(o) {
    return '<div class="ocard doc note-card">' +
      '<div class="othumb"><span class="big">' + (o.emoji ? '<span class="emo">' + esc(o.emoji) + "</span>" : "") + esc(o.title) + "</span>" +
        '<span class="badge">' + esc(o.kind || "Notes") + "</span></div>" +
      '<div class="meta">' +
        (o.cat ? '<div class="pg">' + esc(o.cat) + "</div>" : "") +
        '<div class="tt">' + esc(o.title) + "</div>" +
        '<details class="sum"><summary>Read the notes</summary><p>' + esc(o.note || "") + "</p></details>" +
      "</div></div>";
  }
  function otherCard(o) {
    if (o.group === "files" && !o.read && !o.download && !o.prototype && !o.link) return noteCard(o);
    if (o.read || o.download) return fileCard(o);
    var isLink = !o.prototype && o.link;
    var ext = isLink && !/claude\.ai/.test(o.link);
    var href = ext ? o.link : "pages/other.html?id=" + encodeURIComponent(o.id);
    var badge = o.kind || (isLink ? (ext ? "Opens ↗" : "On Claude ↗") : "Prototype");
    return '<a class="ocard' + (isLink ? " is-link" : "") + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" +
      '<div class="othumb">' + (o.thumb ? '<img loading="lazy" src="' + esc(o.thumb) + '" alt="">' : '<span class="big">' + (o.emoji ? '<span class="emo">' + esc(o.emoji) + "</span>" : "") + esc(o.title) + "</span>") +
        '<span class="badge">' + esc(badge) + "</span></div>" +
      (FB[o.id] ? '<span class="fb-tab" role="button" tabindex="0" data-fb="' + esc(o.id) + '" aria-label="Read feedback on ' + esc(o.title) + '">Feedback</span>' : "") +
      '<div class="meta">' +
        (o.cat ? '<div class="pg">' + esc(o.cat) + "</div>" : "") +
        '<div class="tt">' + esc(o.title) + "</div>" +
        (o.note ? '<div class="note">' + esc(o.note) + "</div>" : "") +
        (o.assigned ? '<span class="who">' + esc(o.assigned) + "</span>" : "") +
      "</div></a>";
  }
  if (otherEl) {
    otherEl.innerHTML = GROUPS.map(function (g) {
      var list = OTHERS.filter(function (o) { return o.group === g.id; });
      if (!list.length) return "";
      return '<section class="ogroup">' +
        '<div class="ogroup-head"><div><h3>' + esc(g.title) + ' <span class="cnt">' + list.length + "</span></h3>" +
        '<p class="ogroup-sub">' + esc(g.text) + "</p></div>" +
        (g.url ? '<a class="site-link" href="' + esc(g.url) + '" target="_blank" rel="noopener">Visit ' + esc(g.url.replace(/^https?:\/\//, "").replace(/\/$/, "")) + " ↗</a>" : "") +
        "</div>" +
        '<div class="ogrid">' + list.map(otherCard).join("") + "</div></section>";
    }).join("");
  }
})();
