// The hero: 55 real sheets as bending paper in WebGL2, driven by the scroll. No library.
(function () {
  "use strict";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); };
  var step = function (a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * x * (x * (6 * x - 15) + 10); };
  var mix = function (a, b, t) { return a + (b - a) * t; };

  // one ribbon of green light on the app's ground, as in the film
  var FULL = "#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,.9999,1.);}";
  var RIBBON = "#version 300 es\nprecision highp float;uniform vec2 uRes;uniform float uT,uAmt;out vec4 o;void main(){vec2 p=gl_FragCoord.xy/uRes;float a=uRes.x/uRes.y;float x=p.x*min(a,1.8);" +
    "float y=.42+.17*sin(x*1.7+uT*.21)+.09*sin(x*3.1-uT*.33+1.3)+.03*sin(x*6.3+uT*.5);float w=.05+.045*sin(x*2.3+uT*.27+.6);float d=(p.y-y);" +
    "float core=exp(-d*d/(w*w*.16));float veil=exp(-abs(d)/(w*3.2))*(d<0.?1.:.55);vec3 c=vec3(.082,.118,.098);c+=uAmt*(vec3(.16,.52,.36)*core*.75+vec3(.05,.25,.17)*veil);" +
    "c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;o=vec4(c,1.);}";
  function program(gl, vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) {
      var h = gl.createShader(s[0]); gl.shaderSource(h, s[1]); gl.compileShader(h);
      if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
      gl.attachShader(p, h);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name); }
    return { p: p, u: u };
  }
  function fit(cv, cap) {
    var d = Math.min(window.devicePixelRatio || 1, cap), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  }
  // runs fn(seconds, dt) every frame, only while el is on screen
  function whileSeen(el, fn) {
    var on = false, last = 0;
    function tick(t) { if (!on) return; if (!SC.paused) fn(t / 1000, Math.min(.05, (t - last) / 1000)); last = t; requestAnimationFrame(tick); }
    new IntersectionObserver(function (e) {
      var now = e[e.length - 1].isIntersecting;
      if (now && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!now) on = false;
    }).observe(el);
  }
  window.SC = { clamp: clamp, step: step, mix: mix, still: still, whileSeen: whileSeen };

  // the ribbon again behind the last section
  (function () {
    var cv = $("ribbon"), gl = cv.getContext("webgl2", { antialias: false });
    if (!gl) return;
    var r = program(gl, FULL, RIBBON);
    function draw(t) {
      fit(cv, 1); gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(r.p);
      gl.uniform2f(r.u.uRes, cv.width, cv.height); gl.uniform1f(r.u.uT, t); gl.uniform1f(r.u.uAmt, 1); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (still) { draw(3); window.addEventListener("resize", function () { draw(3); }); } else whileSeen(cv, draw);
  })();

  var scene = $("scene"), stage = scene.querySelector(".stage"), cv = $("gl"), gl = cv.getContext("webgl2", { antialias: true, alpha: false });
  if (!gl) return flat();
  function flat() { stage.classList.add("flat"); scene.classList.add("flat"); cv.remove(); scene.style.height = "auto"; stage.querySelector(".hud").remove(); }

  var NAMES = "G000 G001 G100 G101 G102 G103 G104 G105 G106 C101 A100 A101 A102 A103 A104 A105 A106 A107 A108 A109 A110 A111 A112 A200 A201 A202 A301 A302 A303 A304 A305 A306 A307 A401 A402 A403 A404 A405 A406 A501 A502 A601 A602 A901 A902 A903 A904 K101 SD100 SD101 SD102 SD103 SD104 SD105 SD106".split(" ");
  var N = NAMES.length, HERO = NAMES.indexOf("A401"), W = 1.4, H = 1, GAP = .12;
  var GROUPS = [["G", "General", [.10, .20, .29], "#2F80D6"], ["A", "Architectural", [.27, .17, .07], "#E8801A"], ["SD", "SD", [.24, .13, .19], "#E0559A"], ["C", "Civil", [.07, .24, .18], "#16A37B"], ["K", "K", [.16, .12, .28], "#8B5CF6"]];

  var PAPER_V = "#version 300 es\nlayout(location=0) in vec2 q;layout(location=1) in vec3 iPos;layout(location=2) in vec3 iRot;layout(location=3) in vec4 iMisc;" +  // misc: cell, bend, dim, phase
    "uniform vec4 uCam;uniform vec2 uProj;uniform vec4 uPart;uniform float uAtlas;out vec2 vUv;out float vLight;out float vFog;" +
    "vec3 rot(vec3 p,vec3 r){float c=cos(r.x),s=sin(r.x);p.yz=mat2(c,s,-s,c)*p.yz;c=cos(r.y);s=sin(r.y);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(r.z);s=sin(r.z);p.xy=mat2(c,s,-s,c)*p.xy;return p;}" +
    "void main(){vec2 s=uPart.xy+q*uPart.zw;vec3 p=vec3((s.x-.5)*1.4,.5-s.y,0.);float a=p.x*2.1+p.y*1.3+iMisc.w;p.z=iMisc.y*.2*sin(a);" +
    "vec3 n=normalize(vec3(-iMisc.y*.42*cos(a),-iMisc.y*.26*cos(a),1.));n=rot(n,iRot);p=rot(p,iRot)+iPos;vec3 e=p-uCam.xyz;" +
    "gl_Position=vec4(e.x*uProj.x,e.y*uProj.y,(-e.z*1.0004-.04),-e.z);" +
    "vUv=uAtlas>.5?(vec2(mod(iMisc.x,8.),floor(iMisc.x/8.))+mix(vec2(.004),vec2(.996),q))/vec2(8.,7.):q;" +
    "vLight=mix(1.,.74+.36*abs(dot(n,normalize(vec3(-.35,.5,.8)))),clamp(iMisc.y*2.+length(iRot),0.,1.));vFog=iMisc.z;}";
  var PAPER_F = "#version 300 es\nprecision highp float;uniform sampler2D uTex;uniform float uAlpha;in vec2 vUv;in float vLight;in float vFog;out vec4 o;" +
    "void main(){vec3 c=texture(uTex,vUv).rgb*vLight;c=mix(c,vec3(.075,.125,.10),vFog);o=vec4(c,uAlpha);}";
  var PLATE_V = "#version 300 es\nuniform vec4 uCam,uRect;uniform vec2 uProj;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);vec3 e=vec3(uRect.xy+q*uRect.zw,-.03)-uCam.xyz;gl_Position=vec4(e.x*uProj.x,e.y*uProj.y,-e.z*1.0004-.04,-e.z);}";
  var PLATE_F = "#version 300 es\nprecision mediump float;uniform vec4 uCol;out vec4 o;void main(){o=uCol;}";
  var paper, plate, ground;
  try { paper = program(gl, PAPER_V, PAPER_F); plate = program(gl, PLATE_V, PLATE_F); ground = program(gl, FULL, RIBBON); }
  catch (err) { console.error(err); return flat(); }

  // a sheet is a 14 x 10 grid, so it can bend
  var GX = 14, GY = 10, verts = [], idx = [], x, y;
  for (y = 0; y <= GY; y++) for (x = 0; x <= GX; x++) verts.push(x / GX, y / GY);
  for (y = 0; y < GY; y++) for (x = 0; x < GX; x++) { var k = y * (GX + 1) + x; idx.push(k, k + 1, k + GX + 1, k + 1, k + GX + 2, k + GX + 1); }
  var data = new Float32Array(N * 10), inst = gl.createBuffer(), vao = gl.createVertexArray(), empty = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  function point(offset) {   // where the per-sheet values start, in sheets
    [[1, 3, 0], [2, 3, 12], [3, 4, 24]].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], gl.FLOAT, false, 40, offset * 40 + a[2]); gl.vertexAttribDivisor(a[0], 1); });
  }

  var aniso = gl.getExtension("EXT_texture_filter_anisotropic"), failed = false;
  function texture(src, done) {
    var t = { tex: null }, im = new Image();
    im.onload = function () {
      try {
        var g = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, g);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        t.tex = g; if (done) done(); if (still) frame(3, 1);
      } catch (err) { if (!failed) { failed = true; flat(); } }   // opened as a file: the browser refuses the pictures
    };
    im.src = src; return t;
  }
  var small = Math.min(innerWidth, innerHeight) < 600;
  var sheets = texture("assets/scene/sheets" + (small ? "-s" : "") + ".webp", function () { full = texture("assets/scene/a401-full.webp"); crop = texture("assets/scene/a401-crop.webp"); });
  var full = {}, crop = {};

  // three places for every sheet: floating, in a grid, in its group
  var rnd = (function () { var s = 7; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
  var items = NAMES.map(function (n, i) {
    return { i: i, g: GROUPS.findIndex(function (g) { return n.replace(/\d+/, "") === g[0]; }), a: i * 2.39996 + rnd() * .3, r: rnd(), z: -6.5 * Math.pow(rnd(), .8), ph: rnd() * 6.28, sp: .5 + rnd(),
      rx: (rnd() - .5) * 1.5, ry: (rnd() - .5) * 1.9, rz: (rnd() - .5) * 1.1, late: rnd(), grid: [0, 0], grp: [0, 0] };
  });
  var plates = [], box = {}, tall = null;
  function layout(isTall) {
    if (tall === isTall) return; tall = isTall;
    var cols = tall ? 5 : 11, rows = Math.ceil(N / cols), sx = W + GAP, sy = H + GAP;
    items.forEach(function (s, i) { s.grid = [(i % cols - (cols - 1) / 2) * sx, ((rows - 1) / 2 - Math.floor(i / cols)) * sy]; });
    box.grid = [cols * sx, rows * sy];
    // group: columns, then the place of its first sheet, in sheets
    var set = tall ? { A: [5, 0, 0], G: [5, 0, 8.6], SD: [5, 0, 11.2], C: [1, 0, 13.8], K: [1, 1.5, 13.8] } : { G: [5, 0, 0], SD: [5, 0, 2.55], C: [1, 0, 5.1], K: [1, 1.5, 5.1], A: [7, 5.4, 0] };
    var tw = tall ? 5 : 12.4, th = tall ? 14.8 : 6.1;
    plates = GROUPS.map(function (g, gi) {
      var at = set[g[0]], mine = items.filter(function (s) { return s.g === gi; }), c = at[0], r = Math.ceil(mine.length / c);
      mine.forEach(function (s, i) { s.grp = [(at[1] + i % c - tw / 2 + .5) * sx, (th / 2 - .5 - at[2] - Math.floor(i / c)) * sy]; });
      return { x: (at[1] - tw / 2) * sx - .06, y: (th / 2 - at[2] - r) * sy - .06, w: c * sx + .12, h: r * sy + .12, col: g[2], tag: tags[gi] };
    });
    box.grp = [tw * sx + .3, th * sy + .9];
  }
  var tags = GROUPS.map(function (g, gi) {
    var t = document.createElement("span"), n = items.filter(function (s) { return s.g === gi; }).length;
    t.textContent = g[1] + "  " + n; t.style.background = g[3]; $("tags").appendChild(t); return t;
  });

  var caps = [].map.call(stage.querySelectorAll(".cap"), function (c) { return { el: c, at: c.dataset.at.split(" ").map(Number) }; });
  var ink = $("ink"), note = $("inkNote"), intro = $("intro"), hudS = $("hudSheet"), hudZ = $("hudZoom");
  var FOV = Math.tan(20 * Math.PI / 180), p = 0, mx = 0, my = 0, cxm = 0, cym = 0, born = 0;
  if (!still && matchMedia("(hover: hover)").matches) stage.addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

  function frame(t, dt) {
    if (failed) return;
    fit(cv, small ? 1.75 : 2);
    var cw = stage.clientWidth, ch = stage.clientHeight, as = cw / ch; layout(as < .8);
    var rect = scene.getBoundingClientRect(), goal = still ? 0 : clamp((64 - rect.top) / (rect.height - 2 * ch), 0, 1);
    // the last screen of the scroll: the next section slides over the picture, which sinks back
    var cover = still ? 0 : clamp((64 + 2 * ch - rect.bottom) / ch, 0, 1);
    stage.style.transform = cover ? "scale(" + (1 - .07 * cover).toFixed(4) + ")" : ""; stage.style.opacity = 1 - .65 * cover;
    p += (goal - p) * (1 - Math.exp(-dt * 7)); if (Math.abs(goal - p) < .0002) p = goal;
    cxm += (mx - cxm) * Math.min(1, dt * 3); cym += (my - cym) * Math.min(1, dt * 3);
    if (sheets.tex && !born) born = t;
    var open = still ? 1 : born ? step(0, 1.6, t - born) : 0;

    // camera: how far away so that a box of w x h fits, leaving room for the caption
    var far = function (b, pad) { return Math.max(b[1] / (2 * FOV), b[0] / (2 * FOV * as)) * pad; };
    var home = 7.2, zGrid = far(box.grid, as < .8 ? 1.2 : 1.16), zGrp = far(box.grp, as < .8 ? 1.34 : 1.2);
    var hero = items[HERO], U = 1.4 / 4800, seen = as < .8 ? 315 : Math.min(640, 400 * as);   // U: one unit of the A401 drawing (4800 wide)
    var end = [hero.grp[0] + ((as < .8 ? 3722 : 3712) - 2400) * U, hero.grp[1] - (660 - 1714) * U, seen * U / (2 * FOV * as)];
    var dive = clamp((p - .56) / .2, 0, 1), dv = dive * dive * (3 - 2 * dive);
    var cz = mix(mix(home, zGrid, step(.05, .24, p)), zGrp, step(.33, .44, p)), cx = 0, cy = -step(.1, .24, p) * (as < .8 ? .062 : .035) * cz;
    var start = [cx, cy];
    if (dv > 0) { var z = Math.exp(mix(Math.log(cz), Math.log(end[2]), dv)), f = (cz - z) / (cz - end[2]); cz = z; cx = mix(cx, end[0], f); cy = mix(cy, end[1], f); }
    var loose = 1 - step(.06, .22, p); cx += cxm * 1.1 * loose; cy -= cym * .8 * loose;
    var px = 1 / (FOV * as), py = 1 / FOV;

    items.forEach(function (s, i) {
      var g = step(.05 + s.late * .07, .19 + s.late * .07, p), h = step(.33 + s.late * .04, .44 + s.late * .04, p);
      // floating: an uneven ring that leaves the words free, turning slowly
      var a = s.a + (still ? 0 : t * .035), dist = home - s.z, hh = FOV * dist, ww = hh * as, r = 1.02 + s.r * .55;
      var fx = Math.cos(a) * ww * Math.max(.72, .78 * r) , fy = Math.sin(a) * hh * (as < .8 ? .92 : .86) * r;
      if (as < .8) { fx = Math.cos(a) * ww * 1.9; fy = (Math.sin(a) < 0 ? -1 : 1) * hh * (.8 + .3 * s.r); }   // phone: above and below the words, crossing over out of sight
      var bob = still ? 0 : Math.sin(t * .5 * s.sp + s.ph), burst = 1 - open;
      fx *= 1 - burst * .9; fy *= 1 - burst * .9;
      var fz = s.z - burst * 14, w = 1 - g, k = i * 10;
      var gx = mix(s.grid[0], s.grp[0], h), gy = mix(s.grid[1], s.grp[1], h), hop = Math.sin(Math.PI * h) * (.5 + s.late) + Math.sin(Math.PI * g) * (1 + s.late * 1.6);
      data[k] = mix(fx, gx, g); data[k + 1] = mix(fy + bob * .12, gy, g); data[k + 2] = mix(fz, 0, g) + hop;
      data[k + 3] = (s.rx + bob * .12) * w + Math.sin(Math.PI * h) * .35; data[k + 4] = (s.ry + (still ? 0 : Math.sin(t * .37 * s.sp + s.ph * 2) * .22) + burst * 3) * w; data[k + 5] = s.rz * w + Math.sin(Math.PI * h) * (s.late - .5) * .6;
      data[k + 6] = i; data[k + 7] = w * (.55 + .35 * bob) + Math.sin(Math.PI * h) * .3; data[k + 8] = w * clamp(-.04 + -s.z * .125, 0, .84); data[k + 9] = s.ph + t * .8;
    });

    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(.082, .118, .098, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(empty); gl.useProgram(ground.p);
    gl.uniform2f(ground.u.uRes, cv.width, cv.height); gl.uniform1f(ground.u.uT, still ? 3 : t); gl.uniform1f(ground.u.uAmt, .9 * (1 - step(.08, .24, p))); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!sheets.tex) return;

    var plateA = step(.38, .48, p);
    gl.useProgram(plate.p); gl.uniform4f(plate.u.uCam, cx, cy, cz, 0); gl.uniform2f(plate.u.uProj, px, py);
    plates.forEach(function (b) {
      if (plateA > 0 && dive < 1) { gl.uniform4f(plate.u.uRect, b.x, b.y, b.w, b.h); gl.uniform4f(plate.u.uCol, b.col[0], b.col[1], b.col[2], plateA); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      var tx = ((b.x - cx) / cz * px + 1) / 2 * cw, ty = (1 - (b.y + b.h - cy) / cz * py) / 2 * ch;
      b.tag.style.opacity = plateA * (1 - step(.1, .3, dive)); b.tag.style.transform = "translate(" + tx.toFixed(1) + "px," + (ty - 25).toFixed(1) + "px)";
    });

    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); point(0);
    gl.useProgram(paper.p); gl.uniform4f(paper.u.uCam, cx, cy, cz, 0); gl.uniform2f(paper.u.uProj, px, py); gl.uniform1i(paper.u.uTex, 0);
    gl.uniform4f(paper.u.uPart, 0, 0, 1, 1); gl.uniform1f(paper.u.uAtlas, 1); gl.uniform1f(paper.u.uAlpha, 1);
    gl.bindTexture(gl.TEXTURE_2D, sheets.tex); gl.drawElementsInstanced(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0, N);
    if (dive > 0) {   // sharper pictures of A401 take over as the camera gets close
      gl.disable(gl.DEPTH_TEST); point(HERO); gl.uniform1f(paper.u.uAtlas, 0);
      if (full.tex) { gl.uniform1f(paper.u.uAlpha, step(.12, .35, dive)); gl.bindTexture(gl.TEXTURE_2D, full.tex); gl.drawElementsInstanced(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0, 1); }
      if (crop.tex) { gl.uniform4f(paper.u.uPart, 3000 / 4800, 330 / 3428, 1000 / 4800, 714 / 3428); gl.uniform1f(paper.u.uAlpha, step(.5, .7, dive)); gl.bindTexture(gl.TEXTURE_2D, crop.tex); gl.drawElementsInstanced(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0, 1); }
    }

    // words and ink over the picture
    var out = step(.02, .1, p);
    intro.style.opacity = 1 - out; intro.style.transform = "translateY(" + (-90 * out).toFixed(1) + "px) scale(" + (1 + .12 * out).toFixed(3) + ")"; intro.style.visibility = out > .99 ? "hidden" : "";
    caps.forEach(function (c) {
      var a = step(c.at[0], c.at[0] + .03, p), b = step(c.at[1] - .02, c.at[1], p);
      c.el.style.opacity = a * (1 - b); c.el.style.transform = "translateY(" + ((1 - a) * 46 - b * 30).toFixed(1) + "px)";
    });
    ink.style.visibility = dive > .95 ? "visible" : "hidden";
    if (dive > .95) {
      var vw = cz * 2 * FOV * as / U, vh = cz * 2 * FOV / U, ox = (cx - hero.grp[0]) / U + 2400, oy = 1714 - (cy - hero.grp[1]) / U;
      ink.setAttribute("viewBox", (ox - vw / 2) + " " + (oy - vh / 2) + " " + vw + " " + vh);
      [["inkBox", .775, .83], ["inkArrow", .835, .865], ["inkHead", .863, .875]].forEach(function (s) { $(s[0]).style.strokeDashoffset = 1 - clamp((p - s[1]) / (s[2] - s[1]), 0, 1); });
      var nn = step(.87, .9, p); note.style.opacity = nn; note.style.transform = "translateY(" + (1 - nn) * 12 + "px)";
    }
    hudS.textContent = dive > .3 ? "A401  Typical Public Restroom" : N + " sheets"; hudZ.textContent = Math.round(100 * (ch / (2 * FOV * cz)) / 2880) + "%";   // a 42 x 30 in sheet: 1 unit = 2880 px at 100 %
  }
  if (still) addEventListener("resize", function () { frame(3, 1); });
  else whileSeen(stage, frame);
})();
