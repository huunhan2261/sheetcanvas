(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); }, SC = window.SC, still = SC.still, clamp = SC.clamp;
  // how far an element has travelled through the window: 0 entering at the bottom, 1 leaving at the top
  function through(el) { var r = el.getBoundingClientRect(); return clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1); }
  function seen(el, fn, margin) { new IntersectionObserver(function (e) { fn(e[e.length - 1].isIntersecting); }, { rootMargin: margin || "0px" }).observe(el); }
  var play = function (v) { var p = v.play(); if (p) p.catch(function () {}); };

  // a value that glides after its target, so a notched mouse wheel looks smooth too
  function glide(el, target, set) { var v = null; SC.whileSeen(el, function (t, dt) { var g = target(t); v = v === null ? g : v + (g - v) * (1 - Math.exp(-dt * 8)); if (Math.abs(g - v) < .0005) v = g; set(v, t); }); }

  // words and pictures rise into place as they enter
  if (!still) [].forEach.call(document.querySelectorAll(".scene ~ section :is(h2, .lead, .btns), .deck, .board, .route, .line, .pair, .ai video, .tile, .end dl"), function (el) {
    var y = 0;
    function set(k) { y = (1 - k) * 64; el.style.opacity = k; el.style.transform = k < 1 ? "translateY(" + y.toFixed(1) + "px)" : ""; }
    function target() { return SC.step(0, .24, (innerHeight - el.getBoundingClientRect().top + y) / innerHeight); }
    set(target()); glide(el, target, set);
  });

  // film: one click plays it with its sound
  var demo = $("demo"), screen = $("screen");
  function film() { screen.classList.add("playing"); demo.controls = true; demo.muted = false; play(demo); demo.focus({ preventScroll: true }); }
  $("play").addEventListener("click", film);
  $("watch").addEventListener("click", function (e) {
    e.preventDefault(); film();
    function go() { screen.style.transform = ""; var r = screen.getBoundingClientRect(); scrollTo({ top: scrollY + r.top - Math.max(72, (innerHeight - r.height) / 2 + 30), behavior: "instant" }); }
    if (document.startViewTransition && !still) document.startViewTransition(go); else go();   // fades across, the film is at the far end of the page
  });
  demo.addEventListener("ended", function () { screen.classList.remove("playing"); demo.controls = false; demo.load(); });
  if (!still) glide($("film"), function () { return screen.classList.contains("playing") ? 1 : SC.step(0, .42, through(screen)); }, function (k) {
    screen.style.transform = k < 1 ? "perspective(1600px) rotateX(" + (1 - k) * 16 + "deg) scale(" + (.8 + .2 * k) + ")" : "";
  });

  // short silent clips play only while they are on screen
  function auto(v) { if (still) { v.controls = true; return; } seen(v, function (on) { if (on) play(v); else v.pause(); }); }
  [].forEach.call(document.querySelectorAll("video[data-auto]"), auto);

  // shortcuts: the same keys as in the app
  var KEYS = [
    ["M", "KeyM", "Mark up", "Clouds, arrows, hatches and notes, drawn like on paper.", "markup"],
    ["D", "KeyD", "Compare issues", "Red was removed, green was added.", "compare"],
    ["G", "KeyG", "Region compare", "Box one area and see it on every plan.", "region"],
    ["Q", "KeyQ", "Accept a comment", "Answer comments from other PDF apps with one key each.", "comments"],
    ["Ctrl F", "", "Find a word", "Search every sheet in the set at once.", "find"],
    ["Ctrl S", "", "Save in the PDF", "Open it again and your markups are still editable.", "reopen"]
  ];
  var list = $("keyList"), kv = $("keyVideo"), now = -1, inKeys = false, bars = [];
  KEYS.forEach(function (k, i) {
    var b = document.createElement("button"); b.type = "button"; b.id = "key-" + k[4];
    var kb = document.createElement("kbd"), d = document.createElement("div"), s = document.createElement("strong"), t = document.createElement("span"), u = document.createElement("u");
    kb.textContent = k[0]; s.textContent = k[2]; t.textContent = k[3]; d.append(s, t); b.append(kb, d, u); list.append(b); bars.push(u);
    b.addEventListener("click", function () { pick(i); });
  });
  function pick(i, quiet) {
    if (i !== now) {
      [].forEach.call(list.children, function (b, n) { b.setAttribute("aria-pressed", n === i); }); if (now >= 0) bars[now].style.transform = "";
      now = i; kv.poster = "videos/" + KEYS[i][4] + ".jpg"; kv.src = "videos/" + KEYS[i][4] + ".mp4"; kv.setAttribute("aria-label", KEYS[i][2] + ", screen recording"); if (still) kv.controls = true;
    } else kv.currentTime = 0;
    if (!quiet && !still) play(kv);
  }
  pick(0, true);
  kv.addEventListener("ended", function () { if (inKeys && !still) pick((now + 1) % KEYS.length); });
  seen(kv, function (on) { inKeys = on; if (still) return; if (on) play(kv); else kv.pause(); }, "-20% 0px");
  addEventListener("keydown", function (e) {
    if (!inKeys || e.ctrlKey || e.metaKey || e.altKey || e.repeat || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    var i = KEYS.findIndex(function (k) { return k[1] && k[1] === e.code; }); if (i < 0) return;
    var b = list.children[i]; b.classList.add("hit"); setTimeout(function () { b.classList.remove("hit"); }, 160); pick(i);
  });
  if (!still) SC.whileSeen(kv, function () { if (kv.duration) bars[now].style.transform = "scaleX(" + kv.currentTime / kv.duration + ")"; });
  if (!still && matchMedia("(hover: hover)").matches) $("features").addEventListener("pointermove", function (e) {
    kv.style.setProperty("--ry", ((e.clientX / innerWidth - .5) * 14 - 3) + "deg"); kv.style.setProperty("--rx", ((.5 - e.clientY / innerHeight) * 9) + "deg");
  });

  // compare: follows the scroll until someone takes the line
  var wipe = $("wipe"), range = $("wipeRange"), held = false;
  function setWipe(v) { wipe.style.setProperty("--x", v + "%"); }
  range.addEventListener("input", function () { held = true; setWipe(range.value); });
  if (!still) {
    glide(wipe, function () { return 88 - 62 * SC.step(.25, .62, through(wipe)); }, function (v) { if (held) return; range.value = v; setWipe(v); });
    // a card that opens to the full width, and closes again on its way out
    glide($("compare"), function () { var k = through(wipe); return SC.step(.08, .36, k) * (1 - SC.step(.72, .95, k)); }, function (k) { wipe.style.transform = "scale(" + (.84 + .16 * k).toFixed(4) + ")"; wipe.style.borderRadius = (1 - k) * 28 + "px"; });
  }

  // drawing: shapes are kept in parts of the sheet's width, so they survive a resize
  var pad = $("pad"), ctx = pad.getContext("2d"), shapes = [], live = null, tool = "pen", colour = "#E03131", touched = false;
  var ICONS = { pen: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>', cloud: '<path d="M6 17a3.4 3.4 0 01-.6-6.7A3.6 3.6 0 019 6.6a4 4 0 016.900.6 3.400 3.400 0 013.300 4.200A3 3 0 0118 17a3 3 0 01-4 1 3.500 3.500 0 01-4.500 0A3 3 0 016 17z"/>', arrow: '<path d="M4 20L19 5M10 5h9v9"/>', mark: '<path d="M4 20h16M7 15l8-9 4 4-8 7H7z"/>', undo: '<path d="M9 6L4 11l5 5M4 11h10a5 5 0 010 10h-3"/>' };
  var tools = $("tools");
  function button(label, html, on, fn) { var b = document.createElement("button"); b.type = "button"; b.title = label; b.setAttribute("aria-label", label); b.innerHTML = html; if (on !== null) b.setAttribute("aria-pressed", on); b.addEventListener("click", fn); tools.append(b); return b; }
  function only(group, b) { group.forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); }
  var tb = [["pen", "Pen"], ["cloud", "Revision cloud"], ["arrow", "Arrow"], ["mark", "Highlight"]].map(function (d) { var b = button(d[1], "<svg viewBox='0 0 24 24' aria-hidden='true'>" + ICONS[d[0]] + "</svg>", d[0] === tool, function () { tool = d[0]; only(tb, b); }); return b; });
  var cb = [["#E03131", "Red"], ["#1971C2", "Blue"], ["#2F9E44", "Green"]].map(function (d) { var b = button(d[1], "<i style='--c:" + d[0] + "'></i>", d[0] === colour, function () { colour = d[0]; only(cb, b); }); return b; });
  button("Undo", "<svg viewBox='0 0 24 24' aria-hidden='true'>" + ICONS.undo + "</svg>", null, function () { touched = true; shapes.pop(); paint(); });

  // a revision cloud: equal arcs along the four sides
  function cloudPath(c, x0, y0, x1, y1, size, part) {
    var xa = Math.min(x0, x1), xb = Math.max(x0, x1), ya = Math.min(y0, y1), yb = Math.max(y0, y1), all = [];
    [[xa, ya, xb, ya], [xb, ya, xb, yb], [xb, yb, xa, yb], [xa, yb, xa, ya]].forEach(function (s) {
      var len = Math.hypot(s[2] - s[0], s[3] - s[1]), n = Math.max(1, Math.round(len / size)), an = Math.atan2(s[3] - s[1], s[2] - s[0]);
      for (var i = 0; i < n; i++) all.push([s[0] + (s[2] - s[0]) * (i + .5) / n, s[1] + (s[3] - s[1]) * (i + .5) / n, len / n * .56, an]);
    });
    c.beginPath(); all.slice(0, Math.ceil(all.length * part)).forEach(function (a) { c.arc(a[0], a[1], a[2], a[3] + Math.PI * 1.04, a[3] + Math.PI * 1.96); }); if (part >= 1) c.closePath();
  }
  function shape(s) {
    var w = pad.clientWidth, P = s.pts.map(function (q) { return [q[0] * w, q[1] * w]; }), a = P[0], b = P[P.length - 1], part = s.part == null ? 1 : s.part, thick = Math.max(2, w / 420);
    ctx.save(); ctx.strokeStyle = ctx.fillStyle = s.c; ctx.lineWidth = thick; ctx.lineCap = ctx.lineJoin = "round";
    if (s.t === "cloud") { cloudPath(ctx, a[0], a[1], b[0], b[1], w / 48, part); ctx.stroke(); }
    else if (s.t === "arrow") {   // a body that grows to the head
      var L = Math.hypot(b[0] - a[0], b[1] - a[1]) * part, an = Math.atan2(b[1] - a[1], b[0] - a[0]), hd = Math.min(L * .4, w / 34);
      ctx.translate(a[0], a[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L - hd, -hd * .24); ctx.lineTo(L - hd * 1.12, -hd * .56); ctx.lineTo(L, 0); ctx.lineTo(L - hd * 1.12, hd * .56); ctx.lineTo(L - hd, hd * .24); ctx.closePath(); ctx.fill();
    } else {
      if (s.t === "mark") { ctx.globalCompositeOperation = "multiply"; ctx.strokeStyle = "#FFE066"; ctx.lineWidth = w / 50; }
      ctx.beginPath(); ctx.moveTo(a[0], a[1]);
      for (var i = 1, n = Math.ceil((P.length - 1) * part); i <= n; i++) { var q = P[i], r = P[i + 1] || q; ctx.quadraticCurveTo(q[0], q[1], (q[0] + r[0]) / 2, (q[1] + r[1]) / 2); }
      if (P.length === 1) ctx.lineTo(a[0] + .1, a[1]); ctx.stroke();
    }
    ctx.restore();
  }
  function paint() {
    var d = Math.min(devicePixelRatio || 1, 2), w = Math.round(pad.clientWidth * d), h = Math.round(pad.clientHeight * d);
    if (pad.width !== w || pad.height !== h) { pad.width = w; pad.height = h; }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h); shapes.forEach(shape); if (live) shape(live);
  }
  function at(e) { var r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width]; }
  pad.addEventListener("pointerdown", function (e) {
    if (e.button) return; if (!touched) { touched = true; shapes.forEach(function (s) { s.part = 1; }); }
    pad.setPointerCapture(e.pointerId); live = { t: tool, c: colour, pts: [at(e)] }; paint();
  });
  pad.addEventListener("pointermove", function (e) {
    if (!live) return; var q = at(e);
    if (live.t === "cloud" || live.t === "arrow") live.pts[1] = q; else (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(function (x) { live.pts.push(at(x)); });
    paint();
  });
  function drop() { if (!live) return; if (live.pts.length > 1) shapes.push(live); live = null; paint(); }
  pad.addEventListener("pointerup", drop); pad.addEventListener("pointercancel", function () { live = null; paint(); });
  new ResizeObserver(paint).observe(pad);
  // it starts by itself, to show what to do
  shapes = [{ t: "cloud", c: "#E03131", pts: [[.355, .035], [.485, .125]] }, { t: "arrow", c: "#E03131", pts: [[.62, .47], [.49, .135]] }];
  if (!still) {
    shapes.forEach(function (s) { s.part = 0; }); var t0 = 0;
    SC.whileSeen(pad, function (t) { if (touched || shapes[1].part >= 1 || through(pad) < .35) return; t0 = t0 || t; shapes[0].part = clamp((t - t0) / 1.1, 0, 1); shapes[1].part = SC.step(1.2, 1.7, t - t0); paint(); });
  }

  // the cloud on its way to Revit
  var trip = $("trip"), cloud = $("cloud"), steps = $("line").children;
  var path = { d: "", beginPath: function () {}, closePath: function () { this.d += "Z"; }, arc: function (x, y, r, a, b) { this.d += (this.d ? "L" : "M") + (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1) + "A" + r.toFixed(1) + " " + r.toFixed(1) + " 0 0 1 " + (x + r * Math.cos(b)).toFixed(1) + " " + (y + r * Math.sin(b)).toFixed(1); } };
  cloudPath(path, -62, -32, 62, 32, 21, 1); $("cloudPath").setAttribute("d", path.d);
  function travel(k, t) {
    var a = SC.step(.12, .42, k) * .5 + SC.step(.55, .85, k) * .5;
    cloud.setAttribute("transform", "translate(" + (165 + 670 * a) + "," + (75 - Math.sin(a * 2 * Math.PI) ** 2 * 26 + Math.sin(t * 1.6) * 2) + ") rotate(" + Math.sin(a * 2 * Math.PI) * 7 + ")");
    $("routeDone").style.strokeDashoffset = 1 - a;
    [].forEach.call(steps, function (s, i) { s.classList.toggle("on", still || Math.round(a * 2) === i); });
  }
  travel(still ? 1 : 0, 0);
  if (!still) glide(trip, function () { var r = trip.getBoundingClientRect(); return clamp((64 - r.top) / (r.height - innerHeight + 64), 0, 1); }, travel);

  // the question types itself once
  var chat = $("chat"), ask = $("ask");
  if (!still) { var typed = false; ask.setAttribute("aria-label", ask.dataset.text); chat.classList.add("typing"); ask.textContent = "";
    seen(ask, function (on) {
      if (!on || typed) return; typed = true; var n = 0, all = ask.dataset.text;
      (function next() { ask.textContent = all.slice(0, ++n); if (n < all.length) setTimeout(next, 34 + Math.random() * 40); else setTimeout(function () { chat.classList.remove("typing"); }, 650); })();
    }, "0px 0px -20% 0px"); }

  // two rows of clips that slide against each other
  var WALL = [[["canvas", "Group and arrange", "canvas-and-views.html#group-filter-sort-and-colour"], ["picture", "Pictures with callouts", "markup-tools.html#add-a-picture"], ["insert", "Insert pages", "pdf-pages-combine-and-export.html#insert-delete-and-reorder-pages-quick-view"], ["find", "Search every sheet", "canvas-and-views.html#find-and-copy-text"]],
    [["sheetdata", "Edit sheet data", "sheet-data-and-revit.html#edit-sheet-data"], ["status", "Answer comments", "markups-list-and-pdf-comments.html#set-a-status"], ["reopen", "Markups in the PDF", "pdf-pages-combine-and-export.html#save-markups-in-the-pdf-quick-view"], ["region", "Region compare", "canvas-and-views.html#check-sheets-one-by-one"], ["revclouds", "Revision clouds", "revision-clouds.html#send-a-cloud-to-revit"]]];
  var box = $("rows"), rows = WALL.map(function (r) {
    var row = document.createElement("div"); row.className = "row"; box.append(row);
    r.forEach(function (c) {
      var a = document.createElement("a"), v = document.createElement("video"), s = document.createElement("span"); a.href = "help/" + c[2];
      v.src = "videos/wall/" + c[0] + ".mp4"; v.poster = "videos/wall/" + c[0] + ".jpg"; v.muted = v.loop = v.playsInline = true; v.preload = "none"; s.textContent = c[1]; a.append(v, s); row.append(a); if (!still) auto(v);
    });
    return row;
  });
  if (!still) glide(box, function () { return through(box); }, function (k) {
    rows.forEach(function (r, i) { r.style.transform = "translateX(" + ((innerWidth - r.offsetWidth) * (i ? .92 - .84 * k : .08 + .84 * k)).toFixed(1) + "px)"; });
  });
})();
