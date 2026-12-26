(function () {
  var q = document.getElementById("q"), box = document.getElementById("results");

  // every word must be found; a word in the title counts more than one in the text
  function find(text) {
    var words = text.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return window.HELP_INDEX.map(function (e) {
      var t = e.t.toLowerCase(), c = e.c.toLowerCase(), x = e.x.toLowerCase(), score = 0;
      for (var i = 0; i < words.length; i++) {
        var s = (t.indexOf(words[i]) >= 0 ? 10 : 0) + (c.indexOf(words[i]) >= 0 ? 3 : 0) + (x.indexOf(words[i]) >= 0 ? 1 : 0);
        if (!s) return null;
        score += s;
      }
      return { e: e, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 12);
  }

  function show() {
    var text = q.value.trim(), hits = find(text);
    box.textContent = "";
    box.hidden = !text;
    if (text && !hits.length) box.textContent = "No topic found. Try another word.";
    hits.forEach(function (h) {
      var a = document.createElement("a"), small = document.createElement("small");
      a.href = h.e.u;
      a.textContent = h.e.t;
      small.textContent = h.e.c;
      a.appendChild(small);
      box.appendChild(a);
    });
  }

  q.addEventListener("input", show);
  q.addEventListener("focus", show);
  document.addEventListener("keydown", function (e) {
    var links = Array.prototype.slice.call(box.querySelectorAll("a")), at = links.indexOf(document.activeElement);
    if (e.key === "Escape") { box.hidden = true; return; }
    if (box.hidden || (document.activeElement !== q && at < 0)) return;
    if (e.key === "Enter" && document.activeElement === q && links[0]) { e.preventDefault(); links[0].click(); }
    else if (e.key === "ArrowDown" && links[at + 1]) { e.preventDefault(); links[at + 1].focus(); }
    else if (e.key === "ArrowUp" && at >= 0) { e.preventDefault(); (links[at - 1] || q).focus(); }
  });
  document.addEventListener("click", function (e) {
    if (e.target !== q) box.hidden = true;   // also after a result on this same page
  });
})();
