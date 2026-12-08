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
      return filter === "all" || (filter === "assigned" ? !!p.assigned : s === filter);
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
