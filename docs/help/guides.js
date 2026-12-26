// The list page: a line runs from guide to guide and is drawn as far as you have scrolled.
// The thumbnails of the guides: each scene plays once when it comes into view, and again when the mouse or the keyboard reaches its card.
(function () {
  var scenes = document.querySelectorAll(".thumb > svg");
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } });
  }, { threshold: .4 });
  scenes.forEach(function (svg) {
    svg.classList.add("wait");
    io.observe(svg);
    var card = svg.closest("a") || svg;
    function again() {
      if (svg.classList.contains("wait") || svg.getAnimations({ subtree: true }).some(function (a) { return a.playState === "running"; })) return;
      svg.classList.remove("play");
      svg.getBoundingClientRect();
      svg.classList.add("play");
    }
    card.addEventListener("pointerenter", again);
    card.addEventListener("focus", again);
  });

  var tour = document.querySelector(".tour");
  if (!tour) return;
  var NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), all = document.createElementNS(NS, "path"), done = document.createElementNS(NS, "path");
  var still = matchMedia("(prefers-reduced-motion: reduce)"), stops = Array.from(tour.querySelectorAll("i")), at = [], length = 0;
  svg.setAttribute("class", "route"); svg.setAttribute("width", 1); svg.setAttribute("height", 1); svg.setAttribute("aria-hidden", "true");
  all.setAttribute("class", "all"); done.setAttribute("class", "done");
  svg.append(all, done);
  tour.append(svg);

  function route() {
    var box = tour.getBoundingClientRect(), d = "";
    at = stops.map(function (e) { var b = e.getBoundingClientRect(); return { x: b.left - box.left + b.width / 2, y: b.top - box.top + b.height / 2 }; });
    at.forEach(function (p, i) {
      if (!i) { d = "M" + p.x + " " + p.y; return; }
      var o = at[i - 1], dx = p.x - o.x, turn = p.y - 64, r = Math.min(28, Math.abs(dx) / 2), s = dx < 0 ? -1 : 1;
      if (Math.abs(dx) > 1) d += "V" + (turn - r) + "Q" + o.x + " " + turn + " " + (o.x + s * r) + " " + turn + "H" + (p.x - s * r) + "Q" + p.x + " " + turn + " " + p.x + " " + (turn + r);
      d += "V" + p.y;
    });
    all.setAttribute("d", d); done.setAttribute("d", d);
    length = done.getTotalLength();
    draw();
  }
  function draw() {
    if (!length) return;   // scrolled before the line was laid
    // the line never goes up, so the length at a height is found by halving
    var y = still.matches ? Infinity : innerHeight * .7 - tour.getBoundingClientRect().top, lo = 0, hi = length;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) y = Infinity;
    for (var i = 0; i < 14; i++) { var m = (lo + hi) / 2; if (done.getPointAtLength(m).y < y) lo = m; else hi = m; }
    done.style.strokeDasharray = lo + " " + (length + 1);
    stops.forEach(function (e, n) { e.classList.toggle("on", at[n].y <= y); });
  }
  new ResizeObserver(route).observe(tour);
  addEventListener("scroll", draw, { passive: true });
})();
