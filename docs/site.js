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
  if (!still) [].forEach.call(document.querySelectorAll(".scene ~ section :is(h2, .lead, .btns), .deck, .board, .line, .desk, .ai video, .tile, .end dl"), function (el) {
    var y = 0;
    function set(k) { y = (1 - k) * 64; el.style.opacity = k; el.style.transform = k < 1 ? "translateY(" + y.toFixed(1) + "px)" : ""; }
    function target() { return SC.step(0, .24, (innerHeight - el.getBoundingClientRect().top + y) / innerHeight); }
    set(target()); glide(el, target, set);
  });

  // demo: opens over the page and plays with its sound; Esc, Close or a click beside it goes back to the same place
  var demo = $("demo"), demoBox = $("demoBox");
  $("watch").addEventListener("click", function () { demoBox.showModal(); SC.paused = true; if (demo.currentTime) demo.currentTime = 0; play(demo); demo.focus(); });
  // so it starts at once: the head of the file after the page has loaded, the first seconds when the pointer or focus is on the button
  addEventListener("load", function () { if (demo.preload === "none") demo.preload = "metadata"; });
  ["pointerenter", "focus"].forEach(function (e) { $("watch").addEventListener(e, function () { demo.preload = "auto"; }); });
  $("demoClose").addEventListener("click", function () { demoBox.close(); });
  demoBox.addEventListener("click", function (e) { if (e.target === demoBox) demoBox.close(); });
  demoBox.addEventListener("close", function () { demo.pause(); SC.paused = false; });

  // short silent clips play only while they are on screen
  function auto(v) { if (still) { v.controls = true; return; } seen(v, function (on) { if (on) play(v); else v.pause(); }); }
  [].forEach.call(document.querySelectorAll("video[data-auto]"), auto);

  // shortcuts: the same keys as in the app
  var KEYS = [
    ["M", "KeyM", "Mark up", "Clouds, arrows, hatches and notes, drawn like on paper.", "markup"],
    ["D", "KeyD", "Compare issues", "Red was removed, green was added.", "changes"],
    ["H", "KeyH", "Thin lines", "Heavy lines hide the detail? Make them all one pixel.", "thin"],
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

  // the app's own markup tools (docs/markup), fetched when the section comes near
  var tryApp = $("live"), wide = matchMedia("(min-width: 1040px) and (hover: hover) and (pointer: fine)");
  function openLive() { seen($("try"), function (on) { if (on && wide.matches && !tryApp.src) tryApp.src = "markup/"; }, "900px 0px"); }
  openLive(); wide.addEventListener("change", openLive);

  // the small board for touch and narrow windows. Shapes are kept in parts of the sheet's width, so they survive a resize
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

  // a cloud on its way to Revit: draw on the left, Send, tick and Apply on the right. The states are the app's own:
  // Draft, Waiting, In Revit, and Changed after an edit. Clouds are kept in the pixels of plan.webp
  (function () {
    var PW = 962, PH = 601, REVS = ["Rev 3: Client comments", "Rev 4: Permit set"], NOTES = ["Move this door", "Check the clearance", "Add a floor drain", "Confirm the size", "Fire rating missing"];
    var desk = $("desk"), from = $("from"), to = $("to"), steps = $("line").children, items = [], count = 0, act = null, mine = false;
    var NAME = { draft: "Draft", waiting: "Waiting", in: "In Revit", changed: "Changed" }, NS = "http://www.w3.org/2000/svg";
    [from, to].forEach(function (p) { p.querySelector("svg").setAttribute("viewBox", "0 0 " + PW + " " + PH); });
    function el(tag, text, at) { var n = document.createElement(tag); if (text) n.textContent = text; for (var k in at) n.setAttribute(k, at[k]); return n; }
    function svg(tag, at, text) { var n = document.createElementNS(NS, tag); for (var k in at) n.setAttribute(k, at[k]); if (text) n.textContent = text; return n; }
    function cloudD(b) {
      var d = "", c = { beginPath: function () {}, closePath: function () { d += "Z"; }, arc: function (x, y, r, a, e) { d += (d ? "L" : "M") + (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1) + "A" + r.toFixed(1) + " " + r.toFixed(1) + " 0 0 1 " + (x + r * Math.cos(e)).toFixed(1) + " " + (y + r * Math.sin(e)).toFixed(1); } };
      cloudPath(c, b.x, b.y, b.x + b.w, b.y + b.h, 20, 1); return d;
    }
    // one cloud with the number of its revision, as a picture
    function group(c, b, rev, fresh) {
      var g = svg("g", { "data-id": c.id }); if (fresh) g.setAttribute("class", "new");
      g.append(svg("path", { d: cloudD(b), pathLength: 1 }), svg("rect", { x: b.x + b.w - 11, y: b.y - 12, width: 24, height: 20, rx: 4 }), svg("text", { x: b.x + b.w + 1, y: b.y + 2.5 }, rev + 3)); return g;
    }
    var open = function (c) { return c.s === "draft" || c.s === "changed"; }, wait = function (c) { return c.s === "waiting"; };
    function edited(c) { if (c.s !== "draft") c.s = c.revit ? "changed" : "draft"; }
    function draw(freshL, freshR) {
      from.querySelector("svg").replaceChildren.apply(from.querySelector("svg"), items.map(function (c) { return group(c, c.b, c.rev, c === freshL); }));
      to.querySelector("svg").replaceChildren.apply(to.querySelector("svg"), items.filter(function (c) { return c.revit; }).map(function (c) { return group(c, c.revit.b, c.revit.rev, freshR && freshR.indexOf(c) >= 0); }));
    }
    function status() {   // everything but the fields, so typing keeps its place
      items.forEach(function (c) { if (c.li) { c.li.dataset.s = c.s; c.li.lastChild.textContent = NAME[c.s]; c.li.firstChild.textContent = c.rev + 3; } });
      var n = items.filter(open).length, w = items.filter(wait), t = w.filter(function (c) { return c.tick; }).length, k = w.length ? 1 : n || !items.length ? 0 : 2;
      $("tripSend").disabled = !n; $("tripSend").textContent = n > 1 ? "Send " + n : "Send"; $("tripApply").disabled = !t; $("tripApply").textContent = t > 1 ? "Apply " + t : "Apply";
      [].forEach.call(steps, function (s, i) { s.classList.toggle("on", i === k); s.classList.toggle("past", i <= k && items.length > 0); });
      desk.classList.toggle("drawn", mine);
    }
    function lists() {
      var L = $("fromList"); L.textContent = "";
      if (!items.length) L.append(el("li", "No clouds yet. Drag a box on the plan above.", { class: "none" }));
      items.forEach(function (c, i) {
        var li = c.li = el("li"), s = el("select", "", { "aria-label": "Revision of cloud " + (i + 1) }), t = el("input", "", { "aria-label": "Comment on cloud " + (i + 1), maxlength: 60 });
        REVS.forEach(function (r) { s.append(el("option", r)); }); s.selectedIndex = c.rev; t.value = c.note;
        function change() { mine = true; var was = c.s; c.rev = s.selectedIndex; c.note = t.value; edited(c); draw(); status(); if (was === "waiting") right(); }
        s.addEventListener("change", change); t.addEventListener("input", change);
        li.append(el("b"), t, s, el("em")); L.append(li);
      });
      right();
    }
    function right() {
      var R = $("toList"), w = items.filter(wait); R.textContent = "";
      if (!w.length) R.append(el("li", items.some(function (c) { return c.revit; }) ? "All done. Move a cloud on the left to change it." : "Nothing here yet. What you send waits in this list.", { class: "none" }));
      w.forEach(function (c) {
        var li = el("li", "", { "data-s": "waiting" }), l = el("label"), x = el("input", "", { type: "checkbox" }); x.checked = c.tick;
        x.addEventListener("change", function () { c.tick = x.checked; status(); });
        l.append(x, el("span", REVS[c.rev].slice(0, 5) + (c.note ? " · " + c.note : ""))); li.append(l, el("em", c.revit ? "Update" : "New")); R.append(li);
      });
      status();
    }
    function say(t) { $("tripSay").textContent = t; }
    function add(b) { var c = { id: ++count, b: b, rev: 0, note: NOTES[(count - 1) % NOTES.length], s: "draft", tick: true }; items.push(c); draw(c); lists(); $("fromList").scrollTop = 1e4; return c; }

    function spot(e) { var r = from.getBoundingClientRect(); return { x: clamp((e.clientX - r.left) / r.width * PW, 0, PW), y: clamp((e.clientY - r.top) / r.height * PH, 0, PH) }; }
    function inside(b) { b.w = Math.min(b.w, PW - 28); b.h = Math.min(b.h, PH - 28); b.x = clamp(b.x, 14, PW - 14 - b.w); b.y = clamp(b.y, 14, PH - 14 - b.h); return b; }
    from.addEventListener("pointerdown", function (e) {
      if (e.button || act) return; var g = e.target.closest("g"), p = spot(e), c = g && items.find(function (i) { return i.id === +g.dataset.id; });
      from.setPointerCapture(e.pointerId); act = { p: p, c: c, b: c && { x: c.b.x, y: c.b.y, w: c.b.w, h: c.b.h } };
    });
    from.addEventListener("pointermove", function (e) {
      if (!act) return; var p = spot(e), dx = p.x - act.p.x, dy = p.y - act.p.y; if (!act.go && Math.hypot(dx, dy) < 6) return; act.go = true;
      if (act.c) { act.c.b = inside({ x: act.b.x + dx, y: act.b.y + dy, w: act.b.w, h: act.b.h }); return draw(); }
      act.box = { x: Math.min(p.x, act.p.x), y: Math.min(p.y, act.p.y), w: Math.abs(dx), h: Math.abs(dy) }; draw(); from.querySelector("svg").append(svg("g", {})); from.querySelector("svg").lastChild.append(svg("path", { d: cloudD(act.box), pathLength: 1 }));
    });
    from.addEventListener("pointerup", function () {
      var a = act; act = null; if (!a) return; mine = true;
      if (a.c) { if (a.go) { edited(a.c); lists(); } return; }
      // a click, or a finger that cannot drag without scrolling, puts a cloud right there
      var b = a.box && a.box.w > 24 && a.box.h > 24 ? a.box : { x: a.p.x - 60, y: a.p.y - 42, w: 120, h: 84 }; add(inside(b));
    });
    from.addEventListener("pointercancel", function () { if (act && act.c) act.c.b = act.b; act = null; draw(); });

    // the clouds that are sent fly over to the list on the other side
    function fly(c, i) {
      if (still) return; var d = desk.getBoundingClientRect(), a = from.getBoundingClientRect(), b = $("toList").getBoundingClientRect(), k = a.width / PW, s = svg("svg", { class: "fly", width: c.b.w, height: c.b.h });
      s.append(svg("path", { d: cloudD({ x: 0, y: 0, w: c.b.w, h: c.b.h }) })); s.style.transformOrigin = "0 0"; desk.append(s);
      var x0 = a.left - d.left + c.b.x * k, y0 = a.top - d.top + c.b.y * k, x1 = b.left - d.left + 20, y1 = b.top - d.top + 10 + i * 44, z = 26 / c.b.w;
      s.animate([{ transform: "translate(" + x0 + "px," + y0 + "px) scale(" + k + ")" }, { transform: "translate(" + (x0 + x1) / 2 + "px," + (Math.min(y0, y1) - 60) + "px) scale(" + (k + z) / 2 + ") rotate(8deg)", opacity: 1 }, { transform: "translate(" + x1 + "px," + y1 + "px) scale(" + z + ")", opacity: .2 }], { duration: 850, delay: i * 90, easing: "cubic-bezier(.4,.1,.3,1)", fill: "backwards" }).onfinish = function () { s.remove(); };
    }
    $("tripSend").addEventListener("click", function () {
      mine = true; var l = items.filter(open); l.forEach(function (c, i) { fly(c, i); c.s = "waiting"; c.tick = true; });
      say(l.length + (l.length > 1 ? " clouds" : " cloud") + " waiting. The model has not changed."); lists();
    });
    $("tripApply").addEventListener("click", function () {
      mine = true; var l = items.filter(function (c) { return wait(c) && c.tick; }); l.forEach(function (c) { c.revit = { b: { x: c.b.x, y: c.b.y, w: c.b.w, h: c.b.h }, rev: c.rev }; c.s = "in"; });
      say(l.length + (l.length > 1 ? " revision clouds" : " revision cloud") + " on the sheet, in one Undo step."); draw(null, l); lists();
    });
    function first() { add({ x: 352, y: 200, w: 176, h: 150 }); }
    $("tripReset").addEventListener("click", function () { items = []; count = 0; mine = false; say("The model has not changed."); first(); });
    say("The model has not changed."); lists();
    // the first cloud draws itself when the section is reached
    if (still) first(); else { var began = false; seen(from, function (on) { if (on && !began) { began = true; if (!items.length) first(); } }, "0px 0px -30% 0px"); }
  })();

  // the question types itself once
  var chat = $("chat"), ask = $("ask");
  if (!still) { var typed = false; ask.setAttribute("aria-label", ask.dataset.text); chat.classList.add("typing"); ask.textContent = "";
    seen(ask, function (on) {
      if (!on || typed) return; typed = true; var n = 0, all = ask.dataset.text;
      (function next() { ask.textContent = all.slice(0, ++n); if (n < all.length) setTimeout(next, 34 + Math.random() * 40); else setTimeout(function () { chat.classList.remove("typing"); }, 650); })();
    }, "0px 0px -20% 0px"); }

  // two rows of clips that slide against each other
  var WALL = [[["canvas", "Group and arrange", "canvas-and-views.html#group-filter-sort-and-colour"], ["picture", "Pictures with callouts", "markup-tools.html#add-a-picture"], ["straighten", "Straighten a sketch", "markup-tools.html#straighten-a-hand-drawn-shape"], ["insert", "Insert pages", "pdf-pages-combine-and-export.html#insert-delete-and-reorder-pages-quick-view"], ["find", "Search every sheet", "canvas-and-views.html#find-and-copy-text"], ["compares", "Every compare, kept", "compare-issues.html#compare-two-issues"], ["packages", "Packages and issue sets", "pdf-pages-combine-and-export.html#packages-and-releases"]],
    [["types", "AI sorts the changes", "compare-issues.html#sort-the-changes-with-ai"], ["ring", "Every tool at the pointer", "markup-tools.html#draw-a-markup"], ["sheetdata", "Edit sheet data", "sheet-data-and-revit.html#edit-sheet-data"], ["status", "Answer comments", "markups-list-and-pdf-comments.html#set-a-status"], ["reopen", "Markups in the PDF", "pdf-pages-combine-and-export.html#save-markups-in-the-pdf-quick-view"], ["leader", "Text with a leader", "markup-tools.html#text-and-leaders"], ["region", "Region compare", "canvas-and-views.html#check-sheets-one-by-one"], ["revclouds", "Revision clouds", "revision-clouds.html#send-a-cloud-to-revit"]]];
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
