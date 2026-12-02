/* YSB Team Prototype Display — home page */
(function () {
  var PAGES = window.YSB_PAGES || [];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function thumb(p) { return "thumbs/" + (/^\d+$/.test(p.id) ? "page-" + p.id : p.id) + ".jpg"; }
  function status(p) { return p.prototype ? "proto" : p.assigned ? "assigned" : "open"; }

  var total = PAGES.length;
  var nProto = PAGES.filter(function (p) { return p.prototype; }).length;
  var nAssigned = PAGES.filter(function (p) { return p.assigned && !p.prototype; }).length;

  document.getElementById("stats").innerHTML =
    '<div class="stat"><div class="n">' + total + '</div><div class="l">Pages + covers</div></div>' +
    '<div class="stat assigned"><div class="n">' + (nAssigned + nProto) + '</div><div class="l">Assigned</div></div>' +
    '<div class="stat proto"><div class="n">' + nProto + '</div><div class="l">Prototypes in</div></div>';
  document.getElementById("progress").innerHTML =
    '<i class="p" style="width:' + (nProto / total * 100) + '%"></i>' +
    '<i class="a" style="width:' + (nAssigned / total * 100) + '%"></i>';

  var grid = document.getElementById("grid");
  var filter = "all";
  function render() {
    var list = PAGES.filter(function (p) {
      var s = status(p);
      return filter === "all" || (filter === "assigned" ? s !== "open" : s === filter);
    });
    grid.innerHTML = list.length ? list.map(function (p) {
      var s = status(p);
      return '<a class="card ' + (s === "proto" ? "is-proto" : "") + '" href="pages/' + p.id + '.html">' +
        '<div class="thumb"><img loading="lazy" src="' + thumb(p) + '" alt="">' +
          '<span class="badge">' + (s === "proto" ? "Prototype" : "Print") + "</span></div>" +
        '<div class="meta">' +
          '<div class="pg">' + esc(p.label) + "</div>" +
          '<div class="tt">' + esc(p.title) + "</div>" +
          (p.note ? '<div class="note">' + esc(p.note) + "</div>" : "") +
          (p.assigned ? '<span class="who">' + esc(p.assigned) + "</span>" : '<span class="who none">Not assigned</span>') +
        "</div></a>";
    }).join("") : '<p class="empty">Nothing here yet.</p>';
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
