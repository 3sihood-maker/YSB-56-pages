/* YSB Team Prototype Display — home page and Other Prototypes page */
(function () {
  var isOther = document.body.getAttribute("data-mode") === "other";
  var PAGES = (isOther ? window.YSB_OTHER : window.YSB_PAGES) || [];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function thumb(p) { return "thumbs/" + (/^\d+$/.test(p.id) ? "page-" + p.id : p.id) + ".jpg"; }
  function status(p) { return p.prototype || p.link ? "proto" : p.assigned ? "assigned" : "open"; }
  function href(p) { return isOther ? "pages/other.html?id=" + encodeURIComponent(p.id) : "pages/" + p.id + ".html"; }

  var total = PAGES.length;
  var nProto = PAGES.filter(function (p) { return status(p) === "proto"; }).length;
  var nAssigned = PAGES.filter(function (p) { return status(p) === "assigned"; }).length;

  var statsEl = document.getElementById("stats");
  if (statsEl) {
    statsEl.innerHTML =
      '<div class="stat"><div class="n">' + total + '</div><div class="l">Pages + covers</div></div>' +
      '<div class="stat assigned"><div class="n">' + PAGES.filter(function (p) { return p.assigned; }).length + '</div><div class="l">Assigned</div></div>' +
      '<div class="stat proto"><div class="n">' + nProto + '</div><div class="l">Prototypes in</div></div>';
    document.getElementById("progress").innerHTML =
      '<i class="p" style="width:' + (nProto / total * 100) + '%"></i>' +
      '<i class="a" style="width:' + (nAssigned / total * 100) + '%"></i>';
  }
  var otherCount = document.getElementById("otherCount");
  if (otherCount && window.YSB_OTHER) otherCount.textContent = window.YSB_OTHER.length;

  var grid = document.getElementById("grid");
  var filter = "all";
  function card(p) {
    var s = status(p);
    var nv = Array.isArray(p.prototype) ? p.prototype.length : 0;
    var isLink = !p.prototype && p.link;
    var top = isOther
      ? '<div class="idea-thumb"><span class="big">' + esc(p.title) + "</span>"
      : '<div class="thumb"><img loading="lazy" src="' + thumb(p) + '" alt="">';
    return '<a class="card ' + (s === "proto" ? "is-proto " : "") + (isLink ? "is-link" : "") + '" href="' + href(p) + '">' +
      top +
        '<span class="badge">' + (s === "proto" ? (isLink ? "On Claude ↗" : "Prototype") : "Print") + "</span>" +
        (nv > 1 ? '<span class="badge multi">' + nv + " versions</span>" : "") +
      "</div>" +
      '<div class="meta">' +
        '<div class="pg">' + esc(isOther ? "Other prototype" : p.label) + "</div>" +
        '<div class="tt">' + esc(p.title) + "</div>" +
        (p.note ? '<div class="note">' + esc(p.note) + "</div>" : "") +
        (p.assigned ? '<span class="who">' + esc(p.assigned) + "</span>" : '<span class="who none">Not assigned</span>') +
      "</div></a>";
  }
  function render() {
    var list = PAGES.filter(function (p) {
      var s = status(p);
      return filter === "all" || (filter === "assigned" ? !!p.assigned : s === filter);
    });
    grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">Nothing here yet.</p>';
  }
  Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (b) {
    b.onclick = function () {
      filter = b.getAttribute("data-f");
      Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      render();
    };
  });
  render();
})();
