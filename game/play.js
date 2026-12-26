// Highway to Heaven on the Ride Up page: tap the loading bar -> LOADING -> intro -> game.
// This file opens full screen over the page, loads the pictures (with a real progress bar), plays the intro the first time, then the game.
// All art, music and code are our own (AGPL-3.0, see LICENSE). Nothing here is downloaded until someone taps the bar.
(function () {
  "use strict";
  var H = window.HTH = window.HTH || {}, ART = ["s01-tapri", "s01b-tapri", "s03-taxi-stand", "s03b-taxi-stand", "s04-roof", "s04b-roof", "s06-driver-entrance-g", "s06b-driver-entrance-g", "s07a-mirror", "s07b-key", "c1a-chintu-drive", "c1b-chintu-smoke", "s09a-ride", "s09b-swerve", "r1-goats", "r1b-goats", "s11a-pullback", "s11b-pullback", "p1-pothole", "h1-hairpin", "board", "bush", "car-alto", "chai", "charm", "chev", "cow", "cowlie", "deodar", "f-alto", "flags", "g-blue", "g-red", "g-yellow", "garland", "goats", "hole", "jet", "mile", "p-orange", "p-teal", "p-turban", "pine", "rocks", "shepherd", "stone", "valley", "wall"], GAMEART = {"start": "s11a-pullback", "start2": "s11b-pullback"}, LATE = ["e2a-dizzy", "e2b-dizzy", "e4a-hero", "e4b-hero", "e6a-view", "e6b-view", "f1a-panic", "f1b-panic", "f2a-calm", "f2b-smile", "f3a-switch", "f3b-switch", "f4a-air", "f4b-wings", "f4c-jet", "wx-view"];
  H.img = {};
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var F = {
    A: "01110100011000111111100011000110001", B: "11110100011000111110100011000111110", C: "01110100011000010000100001000101110",
    D: "11110100011000110001100011000111110", E: "11111100001000011110100001000011111", F: "11111100001000011110100001000010000",
    G: "01110100011000010111100011000101111", H: "10001100011000111111100011000110001", I: "01110001000010000100001000010001110",
    J: "00111000100001000010000101001001100", K: "10001100101010011000101001001010001", L: "10000100001000010000100001000011111",
    M: "10001110111010110101100011000110001", N: "10001110011010110011100011000110001", O: "01110100011000110001100011000101110",
    P: "11110100011000111110100001000010000", Q: "01110100011000110001101011001001101", R: "11110100011000111110101001001010001",
    S: "01111100001000001110000010000111110", T: "11111001000010000100001000010000100", U: "10001100011000110001100011000101110",
    V: "10001100011000110001100010101000100", W: "10001100011000110101101011010101010", X: "10001100010101000100010101000110001",
    Y: "10001100010101000100001000010000100", Z: "11111000010001000100010001000011111",
    "0": "01110100011001110101110011000101110", "1": "00100011000010000100001000010001110", "2": "01110100010000100010001000100011111",
    "3": "11111000100010000010000011000101110", "4": "00010001100101010010111110001000010", "5": "11111100001111000001000011000101110",
    "6": "00110010001000011110100011000101110", "7": "11111000010001000100010000100001000", "8": "01110100011000101110100011000101110",
    "9": "01110100011000101111000010001001100", ".": "00000000000000000000000000110001100", ",": "00000000000000000000011000010001000",
    "!": "00100001000010000100001000000000100", "?": "01110100010000100010001000000000100", "'": "00100001000100000000000000000000000",
    "-": "00000000000000011111000000000000000", ":": "00000011000110000000011000110000000", "/": "00001000100001000100010000100010000",
    "←": "00000001000100011111010000010000000", "→": "00000001000001011111000100010000000", "↑": "00100011101010100100001000010000000",
    "▸": "01000011000111001111011100110001000", " ": "00000000000000000000000000000000000"
  };
  function label(el, s, k, c) {                                     // pixel letters on a small canvas, with the words kept for screen readers
    var r = document.createElement("canvas"), g = r.getContext("2d"), w = s.length * 6; r.width = w; r.height = 8; r.style.width = w * k + "px"; r.style.height = 8 * k + "px"; r.setAttribute("aria-hidden", "true");
    [["#070B15", 1], [c, 0]].forEach(function (d) { g.fillStyle = d[0]; for (var i = 0; i < s.length; i++) { var b = F[s[i]] || F[" "]; for (var p = 0; p < 35; p++) if (b[p] === "1") g.fillRect(i * 6 + p % 5 + d[1], (p / 5 | 0) + d[1], 1, 1); } });
    el.textContent = ""; el.appendChild(r);
  }
  var css = document.createElement("style"); css.textContent = "html.hth-open, html.hth-open body { overflow: hidden; overscroll-behavior: none; }\n#hth { position: fixed; inset: 0; z-index: 50; background: #000; color: #F3E6C8; --top: env(safe-area-inset-top, 0px); padding: var(--top) 0 0; font: 700 12px/1.2 \"Courier New\", monospace; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; touch-action: none; overscroll-behavior: none; }\n#hth [hidden], #hth[hidden] { display: none !important; }\n#hth canvas { image-rendering: pixelated; display: block; }\n#hth button { font: inherit; border-radius: 0; -webkit-tap-highlight-color: transparent; }\n#hth .stage { position: relative; height: 100%; max-width: 430px; max-height: 932px; margin: 0 auto; overflow: hidden; }\n#hth #i-stage { display: grid; place-items: center; line-height: 0; }\n#hth #i-frame { position: relative; }\n#hth .ib { position: absolute; top: 0; right: 0; width: 44px; height: 44px; padding: 0; display: grid; place-items: center; background: none; border: 0; opacity: .8; cursor: pointer; }\n#hth .ib:hover, #hth .ib:focus-visible { opacity: 1; }\n#hth .ib svg { width: 18px; height: 18px; shape-rendering: crispEdges; }\n#hth #g-stage #g-mute { right: 42px; }\n#hth #hth-x { right: max(0px, calc(50% - 215px)); top: var(--top); z-index: 3; }\n#hth #i-skip { position: absolute; top: 6px; right: 44px; min-height: 30px; letter-spacing: .06em; color: #F3E6C8; background: rgba(0,0,0,.55); border: 2px solid #F3E6C8; padding: 5px 9px; cursor: pointer; line-height: 1.2; }\n#hth #i-skip::after { content: \"\"; position: absolute; inset: -9px -4px; }\n#hth #hth-load { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; }\n#hth #hth-bar { display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; width: min(260px, 70vw); height: 14px; }\n#hth #hth-bar i { background: #26314F; } #hth #hth-bar i.on { background: #F5B13D; box-shadow: inset 0 -3px 0 #C9801F; }\n#hth #hth-bar i.next { animation: hthb .6s steps(1) infinite; } @keyframes hthb { 50% { background: #F5B13D; } }\n#hth #hth-again { background: #F5B13D; border: 0; padding: 14px 20px; min-height: 46px; cursor: pointer; }\n#hth .card { position: absolute; left: 10px; right: 10px; top: 50%; transform: translateY(-50%); background: rgba(6,9,18,.92); border: 2px solid #F5B13D; padding: 18px 8px; display: flex; flex-direction: column; align-items: center; gap: 11px; max-height: 100%; box-sizing: border-box; overflow-y: auto; }\n#hth .card.end { inset: 34px 0 0; transform: none; background: none; border: 0; padding: 0 10px 10px; justify-content: flex-end; gap: 10px; overflow: hidden; pointer-events: none; }\n#hth .card.low { top: auto; bottom: 10px; transform: none; border-color: #8FE3B0; gap: 9px; padding: 14px 10px; } #hth .card.low .pb.main { min-height: 50px; } #hth .card.low .pb { min-height: 50px; }\n#hth .card.rules { gap: 9px; padding: 12px 6px; } #hth .hth-rule { display: flex; align-items: center; gap: 8px; width: 100%; max-width: 330px; } #hth .hth-rule > canvas { flex: none; } #hth .hth-rule > div { min-width: 0; display: grid; gap: 1px; }\n#hth .hth-sc { display: flex; flex-direction: column; align-items: center; gap: 9px; width: 100%; max-width: 340px; box-sizing: border-box; padding: 12px 8px; background: rgba(6,9,18,.8); pointer-events: auto; animation: hthc .5s steps(6); } #hth .hth-sc.hth-go { background: none; padding: 0; gap: 8px; } @keyframes hthc { from { opacity: 0; } }\n#hth #g-skip { position: absolute; top: 6px; right: 88px; min-height: 32px; padding: 4px 9px; background: rgba(0,0,0,.6); border: 2px solid #F3E6C8; cursor: pointer; z-index: 2; } #hth #g-skip::after { content: \"\"; position: absolute; inset: -7px -4px; }\n#hth-melt { position: fixed; inset: 0; z-index: 8001; overflow: hidden; pointer-events: none; background: #06060A; transition: background 1s .1s, opacity .4s; } #hth-melt img { position: absolute; max-width: none; transform-origin: 0 0; image-rendering: pixelated; }\n#hth-melt.go { background: rgba(6,6,10,0); } #hth-melt.go img { transition: transform 1.05s cubic-bezier(.6,0,.2,1), clip-path 1.05s cubic-bezier(.6,0,.2,1); } #hth-melt.off { opacity: 0; }\n#hth .ln { line-height: 0; } #hth .card canvas { max-width: 100%; } #hth .rw { display: flex; justify-content: space-between; width: 100%; max-width: 300px; }\n#hth .two { display: flex; gap: 8px; width: 100%; max-width: 320px; } #hth .two .pb { flex: 1; }\n#hth .pb { min-height: 46px; width: 100%; max-width: 320px; background: #10182B; border: 2px solid #3A4566; display: grid; place-items: center; cursor: pointer; padding: 6px; }\n#hth .pb.main { background: #F5B13D; border-color: #F5B13D; min-height: 54px; } #hth .pb.on { background: #F3E6C8; border-color: #F3E6C8; }\n#hth button:focus-visible { outline: 3px solid #8FE3B0; outline-offset: 2px; }\n@media (prefers-reduced-motion: reduce) { #hth #hth-bar i.next { animation: none; } }\n"; document.head.appendChild(css);
  var box = document.createElement("div"); box.id = "hth"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Highway to Heaven, a small driving game");
  box.innerHTML = "<div id=\"hth-load\"><div id=\"hth-word\"></div><div id=\"hth-bar\" role=\"progressbar\" aria-label=\"Loading the game\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div><button id=\"hth-again\" type=\"button\" aria-label=\"Try again\" hidden></button></div>\n<div class=\"stage\" id=\"i-stage\" hidden><div id=\"i-frame\"><canvas id=\"i-cv\" width=\"180\" height=\"320\" role=\"img\" aria-label=\"The intro: a taxi ride from the Bir landing up to Billing\"></canvas></div><button id=\"i-skip\" type=\"button\">SKIP ▸</button><button class=\"ib\" id=\"i-mute\" type=\"button\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path fill=\"#F3E6C8\" d=\"M1 6h3l4-4v12l-4-4H1z\"/><g id=\"i-waves\" fill=\"#F3E6C8\"><rect x=\"10\" y=\"6\" width=\"1\" height=\"4\"/><rect x=\"12\" y=\"4\" width=\"1\" height=\"8\"/><rect x=\"14\" y=\"2\" width=\"1\" height=\"12\"/></g><g id=\"i-cross\" fill=\"#F5B13D\"><rect x=\"10\" y=\"5\" width=\"2\" height=\"2\"/><rect x=\"12\" y=\"7\" width=\"2\" height=\"2\"/><rect x=\"14\" y=\"9\" width=\"2\" height=\"2\"/><rect x=\"14\" y=\"5\" width=\"2\" height=\"2\"/><rect x=\"10\" y=\"9\" width=\"2\" height=\"2\"/></g></svg></button></div>\n<div class=\"stage\" id=\"g-stage\" hidden><canvas id=\"g-cv\" tabindex=\"-1\" aria-label=\"Highway to Heaven. Arrow keys: left and right change lane, up hops.\"></canvas><div class=\"card\" id=\"g-card\" hidden></div><button id=\"g-skip\" type=\"button\" hidden></button><button class=\"ib\" id=\"g-mute\" type=\"button\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path fill=\"#F3E6C8\" d=\"M1 6h3l4-4v12l-4-4H1z\"/><g id=\"g-waves\" fill=\"#F3E6C8\"><rect x=\"10\" y=\"6\" width=\"1\" height=\"4\"/><rect x=\"12\" y=\"4\" width=\"1\" height=\"8\"/><rect x=\"14\" y=\"2\" width=\"1\" height=\"12\"/></g><g id=\"g-cross\" fill=\"#F5B13D\"><rect x=\"10\" y=\"5\" width=\"2\" height=\"2\"/><rect x=\"12\" y=\"7\" width=\"2\" height=\"2\"/><rect x=\"14\" y=\"9\" width=\"2\" height=\"2\"/><rect x=\"14\" y=\"5\" width=\"2\" height=\"2\"/><rect x=\"10\" y=\"9\" width=\"2\" height=\"2\"/></g></svg></button></div>\n<button class=\"ib\" id=\"hth-x\" type=\"button\" aria-label=\"Close the game\"><svg viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path fill=\"#F3E6C8\" d=\"M2 2h3v2h2v2h2V4h2V2h3v3h-2v2h-2v2h2v2h2v3h-3v-2H9v-2H7v2H5v2H2v-3h2V9h2V7H4V5H2z\"/></svg></button>\n"; document.documentElement.appendChild(box);   // beside <body>: the app turns its body upright by itself
  function $(id) { return document.getElementById(id); }
  var isOpen = false, at = "", opener, bar = $("hth-bar"), page = document.querySelector("main");
  for (var i = 0; i < 12; i++) bar.appendChild(document.createElement("i"));
  function show(what) { at = what; $("hth-load").hidden = what !== "load"; $("i-stage").hidden = what !== "intro"; $("g-stage").hidden = what !== "game"; $("hth-x").hidden = what === "intro"; box.className = what; }

  // ---------- pictures: 12 blocks, each lit when that share has really arrived ----------
  var ready = false, loading = false;
  function load() {
    if (loading) return; loading = true; label($("hth-word"), "LOADING", 3, "#F5B13D"); $("hth-again").hidden = true; bar.hidden = false;
    var left = ART.filter(function (n) { return !H.img[n]; }), todo = left.length, lost = 0;
    function lit() { var n = Math.floor((ART.length - todo) / ART.length * 12); for (var i = 0; i < 12; i++) bar.children[i].className = i < n ? "on" : i === n ? "next" : ""; bar.setAttribute("aria-valuenow", Math.round(n / 12 * 100)); }
    function one(n, ok) { if (ok) todo--; else lost++; lit(); if (todo === lost) { loading = false; if (lost) lostIt(); else { ready = true; if (isOpen) begin(); } } }
    function more() { var n = left.shift(); if (!n) return;            // six at a time: kinder to a weak signal than fifty at once
      var im = new Image(), tries = 0; im.onload = function () { H.img[n] = im; one(n, true); more(); };
      im.onerror = function () { if (tries++ < 2) setTimeout(function () { im.src = "game/art/" + n + ".webp?" + tries; }, 700 * tries); else { one(n, false); more(); } }; im.src = "game/art/" + n + ".webp";
    }
    lit(); for (var six = 0; six < 6; six++) more();
  }
  // the fall and the ending: fetched two at a time once the game is open, so it opens fast on a weak signal
  var lateOn = 0;
  function later() {
    if (lateOn) return; var left = LATE.filter(function (n) { return !H.img[n]; });
    function next() { var n = left.shift(); if (!n) return; lateOn++; var im = new Image(); im.onload = function () { lateOn--; H.img[n] = im; next(); }; im.onerror = function () { lateOn--; next(); }; im.src = n === "wx-view" ? "art/wx-takeoff-px.webp" : "game/art/" + n + ".webp"; }
    next(); next();
  }
  addEventListener("online", function () { if (made) later(); });
  function lostIt() { label($("hth-word"), "NO SIGNAL", 3, "#F5B13D"); bar.hidden = true; $("hth-again").hidden = false; }
  var made = false;
  function begin() {
    if (!made) { made = true; Object.keys(GAMEART).forEach(function (k) { H.img[k] = H.img[GAMEART[k]]; }); H.startIntro(); H.startGame(); } later();
    if (store("hth_intro_seen") === "1") toGame(0); else H.intro();
  }

  // ---------- intro -> game: the intro's last picture stays on screen and grows into the game's first one ----------
  H.intro = function () { H.game.stop(); show("intro"); H.film.play(); $("i-skip").focus({ preventScroll: true }); };
  H.introDone = function () { if (at !== "intro") return; store("hth_intro_seen", "1"); var w = $("i-cv").offsetWidth; H.film.stop(); toGame(w); };
  function toGame(w) { show("game"); H.game.title(w); }

  // ---------- in and out ----------
  H.open = function () {
    if (isOpen) return; isOpen = true; opener = document.activeElement; box.hidden = false; document.documentElement.classList.add("hth-open"); if (page) page.inert = true;
    try { history.pushState({ hth: 1 }, ""); } catch (e) {} if (ready) begin(); else { show("load"); load(); }
  };
  function shut() {
    closing = 0; if (!isOpen) return; isOpen = false; if (made) { H.film.stop(true); H.game.stop(); } box.hidden = true; document.documentElement.classList.remove("hth-open"); if (page) page.inert = false;
    if (H.ac) H.ac.suspend(); if (opener && opener.focus) opener.focus({ preventScroll: true }); var f = then; then = null; if (f) setTimeout(f, 0);
  }
  var then = null, closing = 0;                                                     // two quick taps must not go back two pages
  H.close = function () { if (closing) return; if (history.state && history.state.hth) { closing = 1; setTimeout(function () { closing = 0; }, 1500); history.back(); } else shut(); };      // the phone's Back button does the same
  addEventListener("popstate", shut);
  function out() { if (at === "game" && H.game.busy()) H.game.pause(); else H.close(); }               // in the middle of a drive: pause first
  $("hth-x").onclick = out; $("hth-again").onclick = load; label($("hth-again"), "TRY AGAIN", 2, "#10182B");
  addEventListener("keydown", function (e) { if (isOpen && e.key === "Escape") { if (at === "intro") H.introDone(); else out(); } });
  document.addEventListener("visibilitychange", function () { if (!isOpen || !H.ac) return; if (document.hidden) H.ac.suspend(); else H.ac.resume(); });
  box.addEventListener("pointerdown", function () { if (H.ac && H.ac.state !== "running") H.ac.resume(); });

  // ---------- the ending's last picture shrinks and lands on the same picture of the Weather page ----------
  // The app gives H.toWeather(ready): it opens Weather and calls ready(element of the picture, or nothing)
  H.weather = typeof H.toWeather !== "function" ? null : function (q) {
    var st = $("g-stage"), r0 = st.getBoundingClientRect(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, turned = !!rot, v = document.createElement("div"), im = new Image(); v.id = "hth-melt"; im.src = H.img["wx-view"].src; im.alt = ""; v.appendChild(im);
    im.style.cssText = "left:0;top:0;width:" + q.w + "px;height:" + q.h + "px;transform:translate(" + (r0.left + q.x) + "px," + (r0.top + q.y) + "px)"; if (turned) im.style.display = "none";
    im.style.clipPath = "inset(" + (q.top - q.y) + "px " + (q.x + q.w - q.wide) + "px " + (q.y + q.h - q.bottom) + "px " + -q.x + "px)"; document.documentElement.appendChild(v);
    var done = 0; function off() { if (done) return; done = 1; v.classList.add("off"); setTimeout(function () { v.remove(); }, 450); }
    function land(el) {
      var b = el && el.getBoundingClientRect(); if (!b || !b.width || calm || turned) { off(); return; }
      requestAnimationFrame(function () { requestAnimationFrame(function () { v.classList.add("go"); im.style.transform = "translate(" + b.left + "px," + b.top + "px) scale(" + b.width / q.w + "," + b.height / q.h + ")"; im.style.clipPath = "inset(0px 0px 0px 0px)"; setTimeout(off, 1150); }); });
    }
    then = function () { H.toWeather(land); }; setTimeout(off, 5000);      // never left standing in the way
    H.close();
  };

  // ---------- the game never turns with the phone: held sideways, it is turned back so it stays upright on the phone ----------
  var rot = 0;
  function upright() {
    var w = innerWidth, h = innerHeight, side = w > h && navigator.maxTouchPoints > 0 && h < 520, o = screen.orientation, a = o && typeof o.angle === "number" ? o.angle : +window.orientation || 90;
    rot = side ? (a === 270 || a === -90 ? 90 : -90) : 0;        // the phone's top edge is on the left (turn the game -90) or on the right (+90)
    var s = box.style; if (rot) { s.inset = "auto"; s.width = h + "px"; s.height = w + "px"; s.left = (w - h) / 2 + "px"; s.top = (h - w) / 2 + "px"; s.transform = "rotate(" + rot + "deg)"; s.setProperty("--top", "env(safe-area-inset-" + (rot < 0 ? "left" : "right") + ", 0px)"); }
    else { s.inset = s.width = s.height = s.left = s.top = s.transform = ""; s.removeProperty("--top"); }
  }
  H.pt = function (e) {                                             // a finger's place on the screen -> its place in the (turned) game
    var x = e.clientX - innerWidth / 2, y = e.clientY - innerHeight / 2;
    if (rot === 90) { var t = x; x = y; y = -t; } else if (rot === -90) { var t2 = x; x = -y; y = t2; }
    return { x: x + box.offsetWidth / 2, y: y + box.offsetHeight / 2 };
  };
  upright(); addEventListener("resize", upright); addEventListener("orientationchange", function () { upright(); setTimeout(function () { upright(); dispatchEvent(new Event("resize")); }, 300); });
  if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener("change", function () { upright(); dispatchEvent(new Event("resize")); });
  box.addEventListener("contextmenu", function (e) { e.preventDefault(); });
})();

// ---------- the intro ----------
window.HTH.startIntro = function () {
  "use strict";
  var W = 180, H = 320, TOP = 20, BOT = 44;                 // canvas size in pixels; cinema bars
  var cv = document.getElementById("i-cv"), g = cv.getContext("2d"); g.imageSmoothingEnabled = false;
  var CREAM = "#F3E6C8", AMBER = "#F5B13D", INK = "#0A0E1A";

  // ---------- pictures (pixel art 180x320 made by art-sources/scripts/intro_pixelate.py) ----------
  var NAMES = ["s01-tapri", "s01b-tapri", "s03-taxi-stand", "s03b-taxi-stand", "s04-roof", "s04b-roof", "s06-driver-entrance-g", "s06b-driver-entrance-g",
               "s07a-mirror", "s07b-key", "c1a-chintu-drive", "c1b-chintu-smoke", "s09a-ride", "s09b-swerve", "r1-goats", "r1b-goats",
               "s11a-pullback", "s11b-pullback", "p1-pothole", "h1-hairpin"];
  var IMG = {};
  NAMES.forEach(function (n) { IMG[n] = window.HTH.img[n]; });
  function pic(n) { return IMG[n] || null; }

  // ---------- the story: every cut moves (drawn in-between frames + a slow camera drift + small effects) ----------
  // f: frames; at: times (s) to switch frames, or fps: loop; cam: [cx, cy, zoom] start -> end (centre as a share of the picture)
  // cap: caption lines (max 28 letters) in the bottom bar; big: large words on the picture; hint: the game move it teaches;
  // fur: the FURIOUS bar (top bar) from -> to; shout: a pilot's yell. Shot length = at least the time to read it (see readTime).
  var SHOTS = [
    { f: ["s01-tapri", "s01b-tapri"], at: [0, 2.2], cam: [[.5, .70, 1.15], [.5, .42, 1.45]], fx: "steam", cap: ["BIR. ONE OF THE BEST PLACES", "ON EARTH TO FLY."], cue: "A" },
    { f: ["s03-taxi-stand", "s03b-taxi-stand"], fps: 2.5, cam: [[.55, .66, 1.3], [.55, .62, 1.15]], cap: ["A GOOD DAY TO FLY.", "FOUR PILOTS, READY TO GO."], cue: "A" },
    { f: ["s04-roof", "s04b-roof"], at: [0, 1.4], cam: [[.5, .57, 1.45], [.5, .50, 1.3]], cap: ["BUT TAKE-OFF IS AT BILLING,", "1,000 M ABOVE THE LANDING."], cue: "A" },
    { f: ["s04b-roof", "s04-roof"], at: [0, 1.6], cam: [[.5, .45, 1.3], [.5, .30, 1.6]], cap: ["15.6 KM. 13 HAIRPINS.", "ONE MAN DRIVES IT ALL DAY:"], cue: "A" },
    { f: ["s06-driver-entrance-g", "s06b-driver-entrance-g"], at: [0, 1.1], cam: [[.5, .55, 1.0], [.5, .47, 1.15]], fx: "smoke", flash: 1, big: ["DRIVER", "BHAIYYA."], cue: "B" },
    { f: ["s06b-driver-entrance-g"], cam: [[.49, .37, 2.5], [.49, .38, 2.8]], flash: 1, big: ["FEARS", "NO ONE."], cue: "B" },
    { f: ["s06b-driver-entrance-g"], cam: [[.5, .44, 1.5], [.5, .42, 1.62]], fx: "smoke2", flash: 1, card: true, cue: "B" },
    { f: ["s07a-mirror", "s07b-key"], at: [0, 1.4], cam: [[.5, .42, 1.2], [.5, .40, 1.32]], cap: ["HE KNOWS EVERY BEND.", "BRAKES? A RUMOUR."], cue: "B" },
    { f: ["c1a-chintu-drive", "c1b-chintu-smoke"], at: [0, 1.5], cam: [[.62, .56, 1.15], [.64, .52, 1.3]], fx: "rumble", cap: ["FAST. AND VERY,", "VERY FURIOUS."], fur: [0, .1], cue: "C" },
    { f: ["s09a-ride", "s09b-swerve"], at: [0, 1.1], cam: [[.5, .45, 1.15], [.47, .42, 1.25]], fx: "shake", cap: ["A COW? HE SWERVES.", "YOU: SWIPE LEFT OR RIGHT."], hint: "SWIPE ← →", fur: [.1, .35], cue: "C" },
    { f: ["r1-goats", "r1b-goats"], fps: 3, cam: [[.55, .40, 1.3], [.55, .44, 1.2]], fx: "shake", cap: ["GOATS. A SHEPHERD. A JEEP.", "NEAR MISSES FILL FURIOUS."], hint: "SWIPE ← →", fur: [.35, .6], cue: "C" },
    { f: ["h1-hairpin"], cam: [[.62, .48, 1.2], [.42, .48, 1.28]], fx: "shake", cap: ["A BLIND HAIRPIN? NO BRAKES.", "SWIPE WHERE THE SIGN POINTS."], hint: "SWIPE ←", fur: [.6, .8], cue: "C" },
    { f: ["p1-pothole"], cam: [[.5, .52, 1.12], [.5, .46, 1.24]], fx: "jump", cap: ["A POTHOLE? HE FLIES.", "YOU: SWIPE UP TO HOP IT."], hint: "SWIPE ↑", fur: [.8, 1], shout: "BHAIYA, DHEERE!", cue: "C" },
    { f: ["s11a-pullback", "s11b-pullback"], fps: 6, cam: [[.5, .70, 1.8], [.5, .5, 1.0]], fx: "dust", cap: ["PILOTS WAVING? PICK THEM UP.", "GET EVERYONE TO BILLING."], cue: "C" },
    // the end of the intro IS the game's first frame (the game's camera is redrawn to match it in the pixel makeover)
    { f: ["s11a-pullback", "s11b-pullback"], fps: 6, cam: [[.5, .5, 1.0], [.5, .5, 1.0]], nobars: true, title: true, fx: "dust", s: 3.4, cue: "D", end: true }
  ];
  var CPS = 40;                                                    // letters typed a second
  function words(lines) { return lines.join(" ").split(/\s+/).length; }
  function readTime(sh) {                                          // time to type it + time to read it (about 4 words a second, never under 1.6 s)
    var need = 1.4;
    if (sh.cap) need = sh.cap.join("").length / CPS + Math.max(1.6, .3 * words(sh.cap) + .6);
    if (sh.big) need = sh.big.join("").length / 20 + 1.3;
    if (sh.card) need = .3 + 70 / CPS + 2.2;
    return Math.max(sh.s || 0, need);
  }
  SHOTS.forEach(function (sh) { sh.s = Math.round(readTime(sh) * 10) / 10; });
  var ALL = SHOTS;
  var DUR = 0;
  function useShots() {                                            // shots whose pictures are not drawn yet are left out
    SHOTS = ALL.filter(function (sh) { return sh.f.some(function (n) { return pic(n); }); });
    DUR = SHOTS.reduce(function (a, s) { return a + s.s; }, 0);
  }

  // ---------- an original 5x7 pixel font ----------
  var F = {
    A: "01110100011000111111100011000110001", B: "11110100011000111110100011000111110", C: "01110100011000010000100001000101110",
    D: "11110100011000110001100011000111110", E: "11111100001000011110100001000011111", F: "11111100001000011110100001000010000",
    G: "01110100011000010111100011000101111", H: "10001100011000111111100011000110001", I: "01110001000010000100001000010001110",
    J: "00111000100001000010000101001001100", K: "10001100101010011000101001001010001", L: "10000100001000010000100001000011111",
    M: "10001110111010110101100011000110001", N: "10001110011010110011100011000110001", O: "01110100011000110001100011000101110",
    P: "11110100011000111110100001000010000", Q: "01110100011000110001101011001001101", R: "11110100011000111110101001001010001",
    S: "01111100001000001110000010000111110", T: "11111001000010000100001000010000100", U: "10001100011000110001100011000101110",
    V: "10001100011000110001100010101000100", W: "10001100011000110101101011010101010", X: "10001100010101000100010101000110001",
    Y: "10001100010101000100001000010000100", Z: "11111000010001000100010001000011111",
    "0": "01110100011001110101110011000101110", "1": "00100011000010000100001000010001110", "2": "01110100010000100010001000100011111",
    "3": "11111000100010000010000011000101110", "4": "00010001100101010010111110001000010", "5": "11111100001111000001000011000101110",
    "6": "00110010001000011110100011000101110", "7": "11111000010001000100010000100001000", "8": "01110100011000101110100011000101110",
    "9": "01110100011000101111000010001001100", ".": "00000000000000000000000000110001100", ",": "00000000000000000000011000010001000",
    "!": "00100001000010000100001000000000100", "?": "01110100010000100010001000000000100", "'": "00100001000100000000000000000000000",
    "-": "00000000000000011111000000000000000", ":": "00000011000110000000011000110000000", "/": "00001000100001000100010000100010000",
    "←": "00000001000100011111010000010000000", "→": "00000001000001011111000100010000000", "↑": "00100011101010100100001000010000000",
    "▸": "01000011000111001111011100110001000", " ": "00000000000000000000000000000000000"
  };
  function textW(s, k) { return s.length * 6 * k - k; }
  var RING = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1], [1, 2], [2, 2], [0, 2]];   // outline + drop shadow
  function glyphs(s, x, y, k, dx, dy) {
    for (var i = 0; i < s.length; i++) {
      var b = F[s[i]] || F[" "], ox = x + i * 6 * k + dx, oy = y + dy;
      for (var p = 0; p < 35; p++) if (b[p] === "1") g.fillRect(ox + (p % 5) * k, oy + ((p / 5) | 0) * k, k, k);
    }
  }
  function text(s, x, y, k, col, ink) {
    k = k || 1; s = s.toUpperCase(); g.fillStyle = ink || INK;
    RING.forEach(function (d) { glyphs(s, x, y, k, d[0] * Math.max(1, k - 1), d[1] * Math.max(1, k - 1)); });
    g.fillStyle = col; glyphs(s, x, y, k, 0, 0);
  }
  function plate(x, y, w, h, edge) {                               // a solid dark panel under any text that sits on the picture
    g.fillStyle = "rgba(6,9,18,.9)"; g.fillRect(x, y, w, h);
    if (edge) { g.fillStyle = edge; g.fillRect(x, y, w, 1); g.fillRect(x, y + h - 1, w, 1); }
  }
  function textC(s, y, k, col) { text(s, Math.round((W - textW(s, k)) / 2), y, k, col); }

  // ---------- music: an original 4-part chiptune made in code (no files) ----------
  var AC = null, master, nbuf, live = [], cueNow = null, loopTimer = null;
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function initAudio() {
    if (AC) return; AC = window.HTH.ac || new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = muted ? 0 : .16; master.connect(AC.destination);
    nbuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); var d = nbuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function tone(type, m, t, dur, vol, slideTo) {
    var o = AC.createOscillator(), gg = AC.createGain(); o.type = type; o.frequency.setValueAtTime(m < 128 ? hz(m) : m, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(vol, t + .008); gg.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(gg); gg.connect(master); o.start(t); o.stop(t + dur + .03); live.push(o);
  }
  function noise(t, dur, vol, hp) {
    var s = AC.createBufferSource(), f = AC.createBiquadFilter(), gg = AC.createGain(); s.buffer = nbuf; f.type = "highpass"; f.frequency.value = hp;
    gg.gain.setValueAtTime(vol, t); gg.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(gg); gg.connect(master); s.start(t); s.stop(t + dur + .02); live.push(s);
  }
  function kick(t, v) { tone("sine", 160, t, .22, v || .9, 42); }
  function snare(t, v) { noise(t, .14, v || .35, 1500); tone("triangle", 190, t, .07, .25); }
  function hat(t, v) { noise(t, .035, v || .12, 7000); }
  var CUES = {                                                     // the soundtrack: original 8-bit rock, four moods
    A: { step: .3125, len: 32, play: function (t, k) {          // a good day to fly: 96 bpm, D A Bm G
      var bar = (k / 8) | 0, i = k % 8, ch = [[62, 66, 69], [61, 64, 69], [59, 62, 66], [55, 59, 62]][bar];
      tone("triangle", ch[[0, 1, 2, 1, 0, 1, 2, 1][i]] + 12, t, .28, .32);
      if (i === 0 || i === 4) tone("triangle", ch[0] - 24, t, .55, .5);
      var mel = [[78, 0, 81, 0, 78, 76, 74, 0], [76, 0, 73, 0, 76, 0, 81, 0], [74, 0, 78, 0, 83, 0, 81, 78], [79, 0, 78, 0, 76, 0, 74, 0]][bar][i];
      if (mel) tone("square", mel, t, .26, .07);
      if (i === 2 || i === 6) hat(t, .05);
    } },
    B: { step: .2778, len: 16, intro: function (t) { kick(t, 1); noise(t, .5, .5, 200); }, play: function (t, k) {   // Chintu Bhai: sly groove, E minor
      var i = k % 16, bass = [40, 0, 43, 45, 46, 47, 45, 43, 40, 0, 43, 45, 47, 50, 47, 45][i];
      if (bass) tone("square", bass, t, .22, .16);
      if (i % 4 === 2) snare(t, .28); hat(t, .06); if (i % 8 === 0) kick(t, .7);
      if (i === 1 || i === 9) [64, 67, 71].forEach(function (m) { tone("square", m, t, .09, .05); });
      var lead = [0, 0, 0, 0, 71, 0, 0, 70, 69, 0, 67, 0, 64, 0, 0, 0][i]; if (lead) tone("square", lead + 12, t, .24, .06);
    } },
    C: { step: .1, len: 64, intro: function (t) { tone("sawtooth", 50, t, .8, .25, 140); }, play: function (t, k) {   // the ride: 150 bpm, Am F C G
      var bar = (k / 16) | 0, i = k % 16, root = [45, 41, 48, 43][bar], third = bar === 0 ? 3 : 4;
      tone("square", root + (i % 2 ? 12 : 0) - 12, t, .09, .13);
      if (i % 4 === 0) kick(t, .8); if (i === 4 || i === 12) snare(t, .3); if (i % 2 === 0) hat(t, .07);
      tone("square", root + 24 + [0, third, 7, 12][i % 4], t, .08, .05);
    } },
    D: { step: .12, len: 0, intro: function (t) {                                                                      // the title sting
      [57, 61, 64, 69].forEach(function (m) { tone("square", m, t, 2.4, .07); tone("triangle", m - 12, t, 2.4, .2); });
      [76, 81, 85, 88].forEach(function (m, j) { tone("square", m, t + j * .09, .5, .06); });
      kick(t, 1); noise(t, 1.6, .25, 3000);
    } }
  };
  var muted = false;
  try { muted = localStorage.getItem("hth_intro_muted") === "1"; } catch (e) {}
  function stopMusic() { clearTimeout(loopTimer); live.forEach(function (n) { try { n.stop(); } catch (e) {} }); live = []; cueNow = null; }
  function startCue(c) {
    if (!AC || cueNow === c) return; stopMusic(); cueNow = c; var cue = CUES[c], t0 = AC.currentTime + .03;
    if (cue.intro) cue.intro(t0); if (!cue.len) return;
    var t = t0 + (cue.intro ? cue.step * 2 : 0), k = 0;
    (function sched() { while (t < AC.currentTime + 1.2) { cue.play(t, k % cue.len); t += cue.step; k++; } live = live.slice(-400); loopTimer = setTimeout(sched, 400); })();
  }
  function blip() { if (AC) tone("square", 88, AC.currentTime, .025, .03); }
  function whoosh() { if (AC) noise(AC.currentTime, .25, .35, 900); }

  // ---------- small effects, in picture pixels (they move with the camera) ----------
  var parts = [];
  var FX = { steam: [[64, 234]], smoke: [[101, 130]], smoke2: [[122, 131]], dust: [[45, 292], [135, 292]], dust2: [[56, 300], [124, 300]] };
  function fxStep(kind) {
    if (!FX[kind]) return;
    FX[kind].forEach(function (p) { parts.push({ k: kind, x: p[0] + Math.random() * 4 - 2, y: p[1], a: 1, r: kind.indexOf("dust") === 0 ? 2 : 1 }); });
    parts.forEach(function (q) {
      if (q.k.indexOf("dust") === 0) { q.x += (q.x < 90 ? -1 : 1) * Math.random() * 2.2; q.y += .8; q.r += .7; q.a -= .13; }
      else { q.x += Math.round(Math.random() * 2 - 1 + (q.k === "smoke" ? .6 : 0)); q.y -= 2; q.a -= .11; }
    });
    parts = parts.filter(function (q) { return q.a > 0; });
  }

  // ---------- the player ----------
  var t0 = 0, playing = false, ended = false, lastShot = -1, shotStart = 0, typedAt = 0, fxTick = 0, raf = 0;
  function shotAt(t) { var acc = 0; for (var i = 0; i < SHOTS.length; i++) { if (t < acc + SHOTS[i].s || SHOTS[i].end && i === SHOTS.length - 1) return [i, t - acc]; acc += SHOTS[i].s; } return [SHOTS.length - 1, SHOTS[SHOTS.length - 1].s]; }
  function camRect(sh, u) {
    var a = sh.cam[0], b = sh.cam[1], q = Math.round(u * 24) / 24;               // camera moves in small steps, like an old console
    var cx = a[0] + (b[0] - a[0]) * q, cy = a[1] + (b[1] - a[1]) * q, z = a[2] + (b[2] - a[2]) * q;
    var w = W / z, h = H / z, x = Math.max(0, Math.min(W - w, cx * W - w / 2)), y = Math.max(0, Math.min(H - h, cy * H - h / 2));
    return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), z: z };
  }
  function frameOf(sh, lt) {
    var fs = sh.f.filter(function (n) { return pic(n); }); if (!fs.length) return null;
    if (sh.at) { var j = 0; sh.at.forEach(function (tt, k) { if (lt >= tt && pic(sh.f[k])) j = sh.f.indexOf(sh.f[k]); }); return pic(sh.f[j]) || pic(fs[0]); }
    if (sh.fps) return pic(fs[Math.floor(lt * sh.fps) % fs.length]);
    return pic(fs[0]);
  }
  function drawPic(sh, lt, alpha) {
    var im = frameOf(sh, lt); if (!im) { g.fillStyle = "#06080E"; g.fillRect(0, 0, W, H); return; }
    var r = camRect(sh, Math.min(1, lt / sh.s)), sx = 0, sy = 0;
    if (sh.fx === "shake") { var k = Math.floor(lt * 12); sx = (k % 3) - 1; sy = ((k * 7) % 3) - 1; }
    if (sh.fx === "rumble") { sy = Math.floor(lt * 10) % 2; }
    if (sh.fx === "jump") { var j = Math.floor(lt * 10); sy = j < 3 ? 0 : j < 5 ? -4 : j < 7 ? -2 : j < 8 ? 3 : (j % 3) - 1; sx = j >= 8 ? ((j * 5) % 3) - 1 : 0; }
    g.globalAlpha = alpha == null ? 1 : alpha;
    g.drawImage(im, r.x, r.y, r.w, r.h, sx, sy, W, H);
    g.globalAlpha = 1;
    parts.forEach(function (q) {
      var px = Math.round((q.x - r.x) * r.z), py = Math.round((q.y - r.y) * r.z), s = Math.max(1, Math.round(q.r * r.z));
      g.fillStyle = "rgba(240,236,226," + (q.a * (q.k.indexOf("dust") === 0 ? .42 : .6)).toFixed(2) + ")"; g.fillRect(px, py, s, s);
    });
  }
  function typed(lines, lt, x, y, col) {
    var n = Math.floor(lt * CPS), shown = 0;
    lines.forEach(function (ln, i) { var take = Math.max(0, Math.min(ln.length, n - shown)); shown += ln.length; if (take) text(ln.slice(0, take), x, y + i * 13, 1, col); });
    return n;
  }
  function render(now) {
    if (!playing) return;
    var t = (now - t0) / 1000, sa = shotAt(t), i = sa[0], lt = sa[1], sh = SHOTS[i];
    if (i !== lastShot) {                                           // a new cut
      lastShot = i; parts = []; typedAt = 0; startCue(sh.cue); if (sh.flash) whoosh();
    }
    var tick = Math.floor(lt * 8); if (tick !== fxTick) { fxTick = tick; fxStep(sh.fx); }    // effects at 8 frames a second
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    drawPic(sh, lt);
    if (sh.flash && lt < .08) { g.fillStyle = "rgba(255,248,230,.85)"; g.fillRect(0, 0, W, H); }
    if (!sh.nobars) { g.fillStyle = "#000"; g.fillRect(0, 0, W, TOP); g.fillRect(0, H - BOT, W, BOT); }
    var n = 0;
    if (sh.fur) {                                                 // the game's FURIOUS bar, filling with every near miss
      var fv = sh.fur[0] + (sh.fur[1] - sh.fur[0]) * Math.min(1, Math.floor(lt / sh.s * 8) / 6), full = fv >= 1, blink = full && Math.floor(lt * 4) % 2;
      text(full ? "FURIOUS!" : "FURIOUS", 5, 7, 1, blink ? "#FF5A3C" : AMBER);
      g.fillStyle = "#3A4566"; g.fillRect(58, 7, 56, 7); g.fillStyle = "#06080E"; g.fillRect(59, 8, 54, 5);
      g.fillStyle = blink ? "#FF5A3C" : AMBER; g.fillRect(59, 8, Math.round(54 * fv), 5);
    }
    if (sh.cap) n = typed(sh.cap, lt, 4, H - BOT + 10, CREAM);
    if (sh.big) {
      var nb = Math.floor(lt * 20), w0 = textW(sh.big[0], 3), w1 = textW(sh.big[1], 3), pw = Math.max(w0, w1) + 16;
      if (nb) plate(Math.round((W - pw) / 2), 198, pw, 62, AMBER);
      textC(sh.big[0].slice(0, nb), 206, 3, AMBER); if (nb > sh.big[0].length) textC(sh.big[1].slice(0, nb - sh.big[0].length), 234, 3, AMBER); n = nb;
    }
    if (sh.card) {                                                // freeze-frame name card
      plate(8, 150, 164, 106, AMBER);
      text("CHINTU BHAI", 14, 158, 2, AMBER);
      n = typed(["SPEED:    YES", "FEAR:     NO", "PATIENCE: 0", "BRAKES:   OPTIONAL", "RECORD:   CLASSIFIED"], Math.max(0, lt - .3), 16, 184, CREAM);
    }
    if (sh.hint && lt > .5) {                                     // the game move this moment teaches, as a game prompt
      var hw = textW(sh.hint, 2) + 14, hx = Math.round((W - hw) / 2), hy = TOP + 8 - (lt < .62 ? 6 : lt < .74 ? 3 : 0);
      plate(hx, hy, hw, 24, CREAM);
      var on = Math.floor(lt * 3) % 3 !== 2;
      text(on ? sh.hint : sh.hint.replace(/[←→↑]/g, " "), hx + 7, hy + 5, 2, on ? AMBER : CREAM);
    }
    if (sh.shout && lt > 1.2) {                                   // a speech bubble from the scared pilot in front
      var st = sh.shout, sw = textW(st, 1) + 10, bx = 8, by = 150 + (Math.floor(lt * 6) % 2);
      g.fillStyle = INK; g.fillRect(bx - 1, by - 1, sw + 2, 17); g.fillStyle = "#FFF8E6"; g.fillRect(bx, by, sw, 15);
      g.fillRect(bx + 10, by + 15, 4, 2); g.fillRect(bx + 10, by + 17, 2, 2);
      text(st, bx + 5, by + 4, 1, "#C0281C", "#FFF8E6");
    }
    if (sh.title) {
      var k3 = Math.min(1, lt / .25), ty = 60;
      plate(6, ty - 8, 168, 84, AMBER);
      textC("HIGHWAY", ty - Math.round((1 - k3) * 30), 3, AMBER); textC("TO HEAVEN", ty + 28 + Math.round((1 - k3) * 30), 3, AMBER);
    }
    if (n > typedAt) { if (n % 2 === 0) blip(); typedAt = n; }
    if (sh.end && lt >= 2.6) { playing = false; window.HTH.introDone(); return; }
    raf = requestAnimationFrame(render);
  }
  var skip = document.getElementById("i-skip");
  function fit() { var s = document.getElementById("i-stage"), r = { width: s.offsetWidth, height: s.offsetHeight }, d = window.devicePixelRatio || 1, k = Math.min(r.width * d / W, r.height * d / H); if (!r.width) return; k = (k >= 1 ? Math.floor(k) : k) / d; cv.style.width = W * k + "px"; cv.style.height = H * k + "px"; }
  addEventListener("resize", fit);
  function play() {
    try { muted = localStorage.getItem("hth_intro_muted") === "1"; } catch (e) {} showMute(); fit(); useShots(); initAudio(); master.gain.value = muted ? 0 : .16; AC.resume(); stopMusic(); playing = true; ended = false; lastShot = -1; t0 = performance.now();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(render);
  }
  skip.onclick = function () { window.HTH.introDone(); };
  var muteBtn = document.getElementById("i-mute");
  function showMute() {
    muteBtn.setAttribute("aria-pressed", muted ? "true" : "false"); muteBtn.setAttribute("aria-label", muted ? "Sound on" : "Sound off");
    document.getElementById("i-waves").style.display = muted ? "none" : ""; document.getElementById("i-cross").style.display = muted ? "" : "none";
  }
  muteBtn.onclick = function () {
    muted = !muted; showMute(); try { localStorage.setItem("hth_intro_muted", muted ? "1" : "0"); } catch (e) {}
    if (AC) master.gain.setTargetAtTime(muted ? 0 : .16, AC.currentTime, .03);
  };
  showMute();

  var away = 0;                                                      // the phone went to another app: hold the film
  document.addEventListener("visibilitychange", function () { if (!playing) return; if (document.hidden) away = performance.now(); else if (away) { t0 += performance.now() - away; away = 0; } });
  window.HTH.film = { play: play, stop: function (now) { playing = false; cancelAnimationFrame(raf); clearTimeout(loopTimer); if (now) stopMusic(); else cueNow = null; } };
  window.__intro = { get SHOTS() { return SHOTS; }, IMG: IMG, seek: function (s) { t0 = performance.now() - s * 1000; } };
};

// ---------- the game ----------
// Highway to Heaven, pixel version (sketch for approval, 21.12.2026). Own art, own music, own code.
// One low-resolution picture (about 188 pixels wide) is painted by hand into a pixel buffer, then shown at a whole-number size.
window.HTH.startGame = function () {
  "use strict";
  var TRACK = {"curve":[0,5.1,-1.5,-5.7,1.8,0.0,0.2,1.2,-4.9,-40,29.3,-0.6,-5.4,0.2,-2.7,-14.7,-2.3,1.4,-18.3,-23.8,-0.7,-29.4,-24.9,14.7,8.1,6.6,15.7,13.4,-4.4,0.0,-0.5,-0.7,1.2,16.9,-24.6,-5.4,-26.0,-9.4,1.4,4.8,3.4,16.2,8.6,-30.5,1.7,2.4,-3.4,-3.3,-1.9,0.0,0.9,-0.6,7.6,40,2.9,-7.7,0.4,9.1,-0.8,-1.5,-4.9,-3.4,0.0,0.0,-1.4,-0.1,-2.9,0.2,1.0,0.0,0.0,3.2,7.3,13.6,10.9,-31.1,-9.1,-15.9,7.2,9.6,9.6,21.8,-40,-5.9,40,-5.7,-11.9,-5.2,0.0,4.6,1.0,40,3.5,-23.2,-5.4,-4.8,-18.4,-16.8,13.8,3.0,-19.6,-7.9,40,28.7,16.6,-40,-40,4.3,7.5,-0.6,-40,-40,-15.9,-2.5,-0.0,0.0,0.0,-1.3,-2.7,-0.0,10.1,0.7,16.5,2.2,-40,27.7,-8.2,-2.7,31.8,38.8,15.7,-3.6,-10.6,-40,-40,-3.8,40,11.1,-8.4,0.1,-1.9,-7.6,-16.6,2.8,33.6,0.0,16.7,21.2,23.4,29.9,9.5,2.7,0.2,-20.9,-0.7,-22.4,-40,35.0,28.8,-9.0,-40,-19.1,-5.0,-34.8,-7.3,0.0,22.4,18.8,0.0,0.0,15.7,29.9,13.1,21.5,1.3,-39.9,-5.2,-2.6,-11.3,-0.4,14.5,-0.0,-18.5,-0.4,0.0,0.5,1.2,0,0,0,0,0,0,0,0,0,2.8,-0.0,-32.1,-40,-26.9,-10.8,-0.0,0.0,9.4,0.0,2.6,13.9,-0.0,-4.5,-11.3,0.0,0.0,12.6,4.8,-23.7,-27.8,-2.1,-9.6,-18.1,8.5,40,0.0,-16.7,-14.9,0.0,0.0,-0.0,1.3,40,0,0,0,0,0,0,0,0,0,36.1,10.1,0.0,0.0,-4.9,-11.9,-12.5,-40,-11.7,-4.0,0.0,27.5,13.1,-8.7,-11.7,-17.1,-3.7,-13.0,11.3,16.2,35.8,0.0,0.0,0.0,7.3,8.4,-19.8,13.2,40,11.5,16.4,30.3,0.0,0.0,-34.5,-1.3,13.7,23.7,-6.2,-16.5,33.8,-8.5,-14.1,0.0,-23.0,0,0,0,0,0,0,0,0,0,-12.8,-40,-11.3,7.7,37.9,23.3,0.0,12.5,15.8,0,0,0,0,0,0,0,0,0,0.0,12.2,0.1,-0.0,-4.6,-9.3,-0.0,-3.6,-10.6,28.6,5.1,0.0,23.8,26.7,-4.9,-40,-39.4,-2.2,15.8,7.5,-33.8,-19.4,0.0,0.0,11.7,9.7,-19.0,-3.1,-2.6,-17.0,0.0,10.1,7.5,8.3,0.0,0,0,0,0,0,0,0,0,0,24.4,0.0,-0.0,-0.9,-6.6,-9.0,-6.1,14.0,15.2,-37.3,-13.3,21.3,2.2,28.5,5.3,0.0,7.3,21.9,13.1,11.7,1.7,10.4,16.0,12.0,8.5,-0.2,-23.9,0.0,0.0,0.0,14.4,11.9,0.0,0.0,0.0,17.2,-11.1,-17.2,-11.9,-1.1,-11.3,-15.4,-27.2,25.2,30.5,-10.3,-7.2,-9.4,-17.3,0.0,0.0,25.9,-40,-6.2,7.0,-17.6,-4.7,-3.9,15.2,5.7,0.0,23.4,10.1,-17.8,-26.1,11.6,40,0,0,0,0,0,0,0,0,0,-35.5,-1.2,25.6,-0.0,-15.8,-33.2,-24.5,40,-9.2,-1.7,16.6,-29.6,-10.4,-5.1,-7.8,-3.1,-4.5,0.0,32.1,40,-26.1,3.0,0.4,-40,0.0,40,4.6,17.9,-12.2,-9.6,30.7,4.4,0.0,-6.9,-0.5,0.0,13.1,22.6,-2.3,-27.2,0,0,0,0,0,0,0,0,0,7.2,11.8,-0.0,12.1,13.1,-11.4,18.7,4.1,-22.2,-5.2,-17.2,-6.9,0.0,35.5,3.5,0.0,-36.0,-31.1,22.4,9.6,-22.9,12.4,-11.5,-21.4,-16.3,-26.4,40,40,-30.5,-16.9,-8.2,-29.9,-2.9,0.0,-15.9,-6.2,-2.0,40,24.9,0.0,-18.1,-2.0,21.8,1.3,7.1,0.0,12.5,5.3,-9.7,0.0,0.0,0,0,0,0,0,0,0,0,0,0.0,0.1,16.3,0.0,0.0,0.0,0.0,0.0,0.0,-7.6,-17.3,0.0,-0.0,-0.5,-25.1,-40,10.3,16.4,-19.0,-16.9,0.0,-0.0,40,4.3,4.0,5.7,0.0,-0.0,0.0,0.0,9.5,9.3,11.2,-13.2,-11.0,-0.3,-6.2,-0.0,0,0,0,0,0,0,0,0,0,11.3,-7.6,-39.7,25.0,25.0,12.3,25.4,3.4,-40,-34.7,0.5,30.9,10.9,38.8,8.5,-22.9,-18.0,40,5.0,-36.6,-9.1,34.1,4.5,5.1,4.8,-0.0,-3.6,-19.0,-40,-27.8,16.8,7.8,-1.2,-11.2,0.0,0.0,0.0,0.0,40,21.8,2.2,0.8,0.0,-14.2,-22.8,-23.7,0.0,12.7,12.6,0.0,21.6,18.9,-10.1,-6.2,0,0,0,0,0,0,0,0,0,10.8,9.4,-24.4,-1.9,0.0,0.0,8.3,10.2,0.0,0,0,0,0,0,0,0,0,0,26.0,8.7,-4.9,-27.7,15.8,-2.7,-40,-40,12.0,4.2,9.7,4.8,16.9,11.0,2.8,8.3,0.0,-8.5,-37.2,13.6,40,8.2,-39.6,-34.2,5.7,35.2,17.1,18.0,0.0,-7.8,-0.9,6.6,13.2,-8.7,-40,-40,5.2,4.1,5.2,9.9,0.0,0,0,0,0,0,0,0,0,0,1.8,28.7,30.9,0.0,0.0,0.0,0.0,0.0,36.0,40,4.6,22.9,17.9,-3.7,-11.2,-19.4,-18.8,-22.9,3.7,25.5,-3.3,-10.0,-8.4,-31.2,-32.2,0.0,3.3,40,26.4,-28.1,-13.2,2.4,40,18.3,-7.9,-0.0,-40,-23.6,40,-6.1,-40,-7.1,7.9,8.6,0.0,12.4,30.4,0,0,0,0,0,0,0,0,0,0.0,0.0,4.6,6.7,0.0,0.0,0],"elev":[1413,1413,1414,1414,1414,1415,1415,1416,1417,1418,1419,1420,1421,1423,1424,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1444,1445,1446,1447,1448,1449,1450,1451,1452,1452,1453,1453,1453,1454,1454,1454,1455,1456,1456,1457,1458,1459,1460,1461,1462,1464,1465,1467,1469,1471,1473,1475,1476,1478,1480,1482,1484,1485,1487,1489,1490,1492,1494,1495,1496,1498,1499,1501,1502,1504,1506,1507,1509,1511,1512,1514,1515,1517,1519,1521,1523,1525,1527,1528,1530,1532,1534,1536,1538,1540,1542,1544,1546,1547,1549,1550,1552,1553,1554,1556,1557,1558,1559,1560,1561,1563,1564,1565,1567,1568,1571,1573,1576,1579,1582,1584,1587,1588,1590,1591,1592,1594,1595,1597,1598,1599,1598,1598,1599,1599,1600,1601,1604,1607,1610,1613,1615,1618,1620,1622,1625,1628,1630,1631,1632,1632,1632,1632,1631,1631,1630,1630,1631,1631,1633,1634,1636,1638,1641,1643,1646,1650,1653,1656,1658,1661,1663,1664,1665,1667,1667,1667,1668,1668,1669,1669,1670,1672,1673,1673,1674,1676,1678,1679,1680,1682,1683,1686,1688,1689,1691,1691,1692,1693,1695,1696,1696,1696,1697,1696,1696,1697,1697,1697,1699,1700,1700,1702,1702,1703,1705,1707,1712,1714,1716,1719,1721,1722,1724,1724,1726,1727,1730,1733,1734,1735,1737,1738,1739,1739,1739,1739,1739,1741,1742,1743,1743,1742,1741,1740,1739,1738,1738,1739,1741,1742,1745,1746,1747,1748,1749,1751,1753,1756,1759,1762,1763,1764,1766,1768,1769,1771,1773,1776,1778,1781,1783,1785,1788,1790,1793,1796,1800,1803,1805,1807,1809,1811,1813,1814,1815,1816,1818,1818,1819,1818,1818,1817,1816,1815,1815,1815,1814,1813,1813,1813,1813,1813,1814,1814,1814,1817,1818,1820,1822,1825,1826,1828,1828,1829,1830,1830,1830,1830,1830,1830,1829,1828,1827,1826,1824,1823,1823,1824,1824,1824,1825,1825,1828,1829,1831,1832,1832,1834,1835,1837,1839,1840,1843,1846,1848,1851,1853,1854,1855,1858,1860,1863,1865,1867,1870,1872,1875,1876,1877,1879,1881,1883,1886,1888,1891,1894,1898,1902,1905,1908,1912,1916,1918,1922,1925,1928,1930,1934,1936,1938,1941,1942,1944,1944,1945,1945,1946,1948,1948,1950,1950,1951,1951,1953,1953,1953,1952,1952,1953,1953,1952,1951,1951,1951,1951,1952,1951,1950,1949,1952,1954,1955,1956,1958,1961,1964,1968,1970,1973,1975,1976,1978,1980,1982,1983,1983,1983,1983,1982,1982,1980,1979,1980,1981,1984,1986,1988,1990,1990,1990,1991,1994,1998,2002,2005,2010,2013,2015,2017,2018,2020,2023,2026,2030,2033,2035,2038,2040,2041,2041,2040,2039,2038,2036,2034,2032,2032,2030,2029,2030,2031,2032,2033,2035,2039,2042,2045,2049,2053,2058,2063,2067,2070,2072,2075,2076,2077,2079,2078,2078,2077,2077,2075,2076,2076,2076,2076,2076,2077,2077,2076,2077,2076,2077,2078,2082,2085,2090,2092,2095,2096,2099,2100,2103,2106,2109,2110,2112,2115,2116,2115,2114,2113,2112,2111,2111,2110,2110,2110,2110,2110,2111,2113,2114,2116,2118,2121,2124,2126,2127,2129,2130,2132,2134,2134,2135,2137,2138,2141,2142,2142,2143,2144,2145,2148,2149,2151,2153,2153,2155,2155,2155,2155,2154,2154,2155,2154,2154,2154,2153,2152,2152,2151,2151,2151,2151,2153,2154,2154,2154,2154,2156,2158,2160,2162,2164,2166,2168,2170,2174,2177,2179,2182,2187,2191,2194,2197,2198,2198,2198,2199,2200,2200,2201,2199,2199,2199,2198,2197,2196,2197,2199,2200,2203,2205,2208,2210,2211,2212,2213,2215,2216,2217,2219,2220,2220,2220,2221,2222,2223,2224,2225,2226,2227,2229,2231,2232,2234,2235,2236,2237,2238,2239,2240,2242,2244,2246,2247,2247,2247,2248,2248,2249,2250,2252,2254,2255,2256,2256,2255,2255,2255,2255,2258,2260,2261,2263,2263,2264,2264,2266,2268,2271,2274,2277,2279,2280,2282,2285,2288,2291,2294,2297,2301,2303,2304,2306,2305,2304,2304,2304,2305,2306,2306,2304,2303,2301,2299,2298,2298,2297,2298,2301,2303,2304,2304,2305,2305,2307,2308,2309,2312,2315,2318,2320,2323,2325,2327,2329,2333,2337,2340,2344,2347,2350,2352,2354,2355,2355,2356,2356,2356,2356,2356,2356,2356,2356,2357,2358,2359,2361,2362,2363,2365,2367,2368,2369,2370,2370,2371,2373,2374,2375,2375,2375,2375,2378,2379,2381,2383,2385,2386,2389,2392,2393,2394,2394,2394,2396,2398,2399,2400,2400],"hair":[[191,1],[234,-1],[288,1],[306,-1],[350,-1],[426,1],[475,-1],[535,1],[582,-1],[645,-1],[663,1],[713,-1],[769,1]]};   // bends (degrees per 20 m), height (m) every 20 m, hairpins [sample, 1 left / -1 right]
  var F = {
    A: "01110100011000111111100011000110001", B: "11110100011000111110100011000111110", C: "01110100011000010000100001000101110",
    D: "11110100011000110001100011000111110", E: "11111100001000011110100001000011111", F: "11111100001000011110100001000010000",
    G: "01110100011000010111100011000101111", H: "10001100011000111111100011000110001", I: "01110001000010000100001000010001110",
    J: "00111000100001000010000101001001100", K: "10001100101010011000101001001010001", L: "10000100001000010000100001000011111",
    M: "10001110111010110101100011000110001", N: "10001110011010110011100011000110001", O: "01110100011000110001100011000101110",
    P: "11110100011000111110100001000010000", Q: "01110100011000110001101011001001101", R: "11110100011000111110101001001010001",
    S: "01111100001000001110000010000111110", T: "11111001000010000100001000010000100", U: "10001100011000110001100011000101110",
    V: "10001100011000110001100010101000100", W: "10001100011000110101101011010101010", X: "10001100010101000100010101000110001",
    Y: "10001100010101000100001000010000100", Z: "11111000010001000100010001000011111",
    "0": "01110100011001110101110011000101110", "1": "00100011000010000100001000010001110", "2": "01110100010000100010001000100011111",
    "3": "11111000100010000010000011000101110", "4": "00010001100101010010111110001000010", "5": "11111100001111000001000011000101110",
    "6": "00110010001000011110100011000101110", "7": "11111000010001000100010000100001000", "8": "01110100011000101110100011000101110",
    "9": "01110100011000101111000010001001100", ".": "00000000000000000000000000110001100", ",": "00000000000000000000011000010001000",
    "!": "00100001000010000100001000000000100", "?": "01110100010000100010001000000000100", "'": "00100001000100000000000000000000000",
    "-": "00000000000000011111000000000000000", ":": "00000011000110000000011000110000000", "/": "00001000100001000100010000100010000",
    "←": "00000001000100011111010000010000000", "→": "00000001000001011111000100010000000", "↑": "00100011101010100100001000010000000",
    "▸": "01000011000111001111011100110001000", " ": "00000000000000000000000000000000000"
  };
  F["+"] = "00000001000010011111001000010000000";
  // ---------- small helpers ----------
  var CREAM = "#F3E6C8", AMBER = "#F5B13D", INK = "#0A0E1A", RED = "#FF5A3C", MINT = "#8FE3B0";
  var CALM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  var EMB = window.HTH && window.HTH.img ? window.HTH : null;      // inside the closed page (pictures, sound and way out come from shell.src.js)
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var cv = $("g-cv"), g = cv.getContext("2d"), W = 188, H = 400, K = 2, buf, u32, img;
  var tmp = document.createElement("canvas"), tg = tmp.getContext("2d", { willReadFrequently: true });

  // ---------- pictures ----------
  var T = {}, ART = { valley: 1, wall: 1, start: 1, "car-alto": 3, "p-teal": 3, "p-turban": 3, "p-orange": 3, deodar: 1, pine: 1, bush: 1, flags: 1, chev: 1, mile: 1, stone: 1, rocks: 1, hole: 1,
    chai: 1, charm: 1, garland: 1, cow: 2, cowlie: 1, goats: 1, shepherd: 1, "f-alto": 1, board: 1, jet: 3, "g-red": 1, "g-blue": 1, "g-yellow": 1 };
  function load(done) {
    if (EMB) ["start2"].forEach(function (k) { ART[k] = 1; }); var left = Object.keys(ART).length;
    Object.keys(ART).forEach(function (k) {
      var i = EMB ? EMB.img[k] : new Image(); function use() {
        tmp.width = i.width; tmp.height = i.height; tg.clearRect(0, 0, i.width, i.height); tg.drawImage(i, 0, 0);
        T[k] = { w: i.width, h: i.height, fw: i.width / ART[k] | 0, img: i, d: new Uint32Array(tg.getImageData(0, 0, i.width, i.height).data.buffer.slice(0)) };
        if (!--left) done();
      } if (EMB) { use(); return; } i.onload = use; var tries = 0; i.onerror = function () { if (tries++ < 2) { setTimeout(function () { i.src = "art/" + k + ".png?" + tries; }, 400 * tries); return; } T[k] = { w: 1, h: 1, fw: 1, img: document.createElement("canvas"), d: new Uint32Array(65536) }; if (!--left) done(); }; i.src = "art/" + k + ".png";
    });
  }
  var FALLART = ["f1a-panic", "f1b-panic", "f2a-calm", "f2b-smile", "f3a-switch", "f3b-switch", "f4a-air", "f4b-wings", "f4c-jet"], ENDART = ["e2a-dizzy", "e2b-dizzy", "e4a-hero", "e4b-hero", "e6a-view", "e6b-view", "wx-view"];
  function pix(i) { tmp.width = i.width; tmp.height = i.height; tg.drawImage(i, 0, 0); return { w: i.width, h: i.height, fw: i.width, img: i, d: new Uint32Array(tg.getImageData(0, 0, i.width, i.height).data.buffer.slice(0)) }; }
  function late(k) { if (!T[k]) { var i = EMB ? EMB.img[k] : null; if (i && i.width) T[k] = pix(i); } return T[k]; }
  function have(a) { return a.every(late); }
  function mirror(k, x0, y0, x1, y1) {                              // the same picture the other way round; the TAXI sign (the box) stays readable
    var t = late(k); if (!t || T[k + "~"]) return T[k + "~"]; var d = new Uint32Array(t.d.length), x, y; for (y = 0; y < t.h; y++) for (x = 0; x < t.w; x++) d[y * t.w + t.w - 1 - x] = t.d[y * t.w + x];
    for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) d[y * t.w + t.w - 1 - x1 + x - x0] = t.d[y * t.w + x]; return (T[k + "~"] = { w: t.w, h: t.h, fw: t.fw, d: d });
  }
  // the world height (game units) each thing has
  var SIZE = { deodar: 2700, pine: 2500, bush: 520, stone: 270, mile: 360, chev: 620, flags: 1900, rocks: 400, hole: 200, cow: 540, cowlie: 430, goats: 540, shepherd: 740, "f-alto": 640, board: 1150,
    "p-teal": 760, "p-turban": 740, "p-orange": 730, chai: 300, charm: 330 };

  // ---------- the road: every real 20 m is 8 pieces of 2.5 m; hairpins cut it into legs; hill and valley swap sides at each ----------
  var NEAR = 46, BR = 3400, GOODL = 420, MIX = .3, SEG = 200, ROADW = 1500, PER = 8, MPS = 2.5, CAMH = 900, DEPTH = 1 / Math.tan(50 * Math.PI / 180), DRAW = 150, LANES = [-.62, 0, .62], HOR = .40, CARY = .885;
  var ROCKH = 2600, ROCKL = .85, TOPH = 2400, TOPL = 2.6, CARZ, segs = [], legEnds = [], N = 0, TOTAL = 0;
  function build() {
    var hp = TRACK.hair.slice(), side = -hp[0][1], y = 0, C = TRACK.curve, E = TRACK.elev, no = 0;
    for (var s = 0; s < C.length; s++) {
      var next = hp.length && hp[0][0] === s ? hp.shift() : null;
      for (var k = 0; k < PER; k++) {
        var i = segs.length, dy = (E[Math.min(E.length - 1, s + 1)] - E[s]) / PER * MPS * 4;
        segs.push({ i: i, curve: -C[s] / PER * 2.1, y1: y, y2: y + dy, side: side, k: 1, band: (i / 3 | 0) % 2, sp: [] }); y += dy;
      }
      if (next) { var l = segs.length - 1; for (var j = l - NEAR - 3; j <= l; j++) segs[j].curve = 0; legEnds.push({ i: l, dir: next[1], no: ++no }); segs[l].end = next[1]; side = next[1]; }
    }
    for (var q = 0; q < 60; q++) { var n = segs.length; segs.push({ i: n, curve: 0, y1: y, y2: y, side: side, k: 1, band: (n / 3 | 0) % 2, sp: [] }); }
    N = segs.length; TOTAL = (N - 60) * MPS; for (var w = N - 96; w < N; w++) segs[w].top = 1;
    legEnds.forEach(function (l, n) {
      for (var j = l.i + 1; j < l.i + 14; j++) segs[j].curve = 0; var b = legEnds[n + 1]; if (!b || b.dir !== l.dir) return;
      var m = (l.i + b.i) >> 1; for (j = m; j <= b.i; j++) segs[j].side = -b.dir; for (j = m - 26; j < m + 26; j++) { segs[j].k = Math.max(0, Math.abs(j - m + .5) - 3) / 23; segs[j].saddle = j === m ? 2 : 1; }
    });
  }
  function legEnd(i) { for (var k = 0; k < legEnds.length; k++) if (legEnds[k].i >= i) return legEnds[k]; return null; }
  function choice(i) { for (var k = 0; k < choices.length; k++) if (choices[k].i >= i) return choices[k]; return null; }
  function height(i) { var e = TRACK.elev, x = Math.min(e.length - 1.01, Math.max(0, i / PER)), k = x | 0; return Math.round(e[k] + (e[k + 1] - e[k]) * (x - k)); }
  function toGo(i) { return Math.max(0, TOTAL - i * MPS) / 1000; }
  var rnd, forks = [], choices = [], STOPS = [12, 8, 4], onc = [], PILOTS = ["p-teal", "p-turban", "p-orange"];
  function dress() {                                                   // what stands by the road and on it: new every run
    var seed = (Math.random() * 1e6 | 0) + 1; rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; onc = [];
    for (var i = 0; i < N; i++) {
      var s = segs[i], h = s.side; s.sp = []; s.hit = null; s.chai = null; s.fork = 0; s.line = null; s.line2 = 0;
      if (s.top) { if (i % 11 === 3) s.sp.push({ k: "flags", x: 1.35 }, { k: "flags", x: -1.35 }); if (i % 17 === 8) s.sp.push({ k: "deodar", x: 3.4 + rnd() * 2 }, { k: "deodar", x: -3.2 - rnd() * 2 }); if (i % 13 === 6) s.sp.push({ k: PILOTS[rnd() * 3 | 0], x: (rnd() < .5 ? -1 : 1) * (1.5 + rnd() * .5), ph: rnd() * 4 | 0 }); continue; }
      if (i % 3 === 0) s.sp.push({ k: "stone", x: -h * 1.10 });
            if (i % 6 === 0) s.sp.push({ k: rnd() < .6 ? "deodar" : "pine", x: h * (2.0 + rnd() * .5), up: 1 });
      if (i % 9 === 4) s.sp.push({ k: rnd() < .5 ? "deodar" : "pine", x: h * (2.7 + rnd()), up: 1 });
      if (i % 13 === 5) s.sp.push({ k: "bush", x: h * (1.2 + rnd() * .1) });
      if (i % 173 === 50) s.sp.push({ k: "flags", x: h * 1.22 });
      if (i % 19 === 9) s.sp.push({ k: "pine", x: -h * (1.6 + rnd() * .5), low: .62 });
      var m = TOTAL - i * MPS, km = Math.round(m / 1000); if (i > 0 && km > 0 && Math.abs(m - km * 1000) < MPS / 2) { s.sp.push({ k: "mile", x: -h * 1.22, t: km }); s.km = km; }
      if (s.saddle) { s.sp = s.sp.filter(function (o) { return !o.up && !o.low && o.k !== "bush"; }); if (s.saddle === 2) s.sp.push({ k: "flags", x: 1.3 }, { k: "flags", x: -1.3 }); }      // between two bends the same way the road crosses a saddle
      if (s.end) [-.9, -.45, 0, .45, .9].forEach(function (x) { s.sp.push({ k: "stone", x: x }); });
    }
    // three village tracks leave the road in the middle of long stretches: there, going straight on is right
    forks = []; choices.length = 0; var L0 = 60, long = []; legEnds.forEach(function (l) { if (l.i - L0 > 330) long.push([L0, l.i]); L0 = l.i; });
    while (forks.length < 3 && long.length) { var lg = long.splice(rnd() * long.length | 0, 1)[0], fi = Math.round(lg[0] + 130 + rnd() * (lg[1] - lg[0] - 260)); if (segs[fi].saddle || segs[fi + 7].saddle || segs[fi - 12].saddle) fi += 64; forks.push({ i: fi, dir: 0, valley: -segs[fi].side }); for (var fk = 0; fk < 7; fk++) segs[fi + fk].fork = 1; segs[fi - 2].sp.push({ k: "board", x: segs[fi].side * 1.24 }); }
    legEnds.concat(forks).sort(function (a, b) { return a.i - b.i; }).forEach(function (c) { c.gone = 0; choices.push(c); });
    var at = 60;
    while (at < N - 80) {
      var le = choice(at); if (le && le.i - at < 58) { at = le.i + (le.dir ? 34 : 20); continue; }
      var p = at / N, r = rnd(), lane = rnd() * 3 | 0, safe = (lane + 1 + (rnd() * 2 | 0)) % 3, hill = segs[at].side;
      if (r < .15) segs[at].hit = null;                                 // a clear stretch, with chai on it
      else if (r < .36) segs[at].hit = { k: rnd() < .6 ? "cow" : "cowlie", lane: lane, flip: rnd() < .5, ph: rnd() * 4 };
      else if (r < .48) segs[at].hit = { k: "rocks", lane: lane };
      else if (r < .66) { var all = p > .06 && rnd() < .42; segs[at].hit = { k: "hole", lane: lane, all: all }; if (all || rnd() < .75) safe = lane; }   // all: broken road from side to side, only a hop gets over
      else if (r < .74) { var gl = rnd() < .5 ? 0 : 1; segs[at].hit = { k: "goats", lane: gl, two: 1 }; safe = gl ? 0 : 2; }
      else if (r < .775) segs[at].hit = { k: "charm", lane: lane };
      else onc.push({ z: at * SEG, lane: lane, sp: 2200, f: "f-alto" });
      var hz = segs[at].hit; if (hz && hz.k !== "charm") { segs[at - 11].line = hz.all ? 3 : hz.lane; segs[at - 11].line2 = hz.two; }      // the yellow line: hop here
      if (r < .15 || rnd() < .42) { var hop = segs[at].hit && segs[at].hit.k === "hole" && safe === lane; for (var c = -2; c <= 2; c++) { var q = segs[at + c * 3]; if (q && !(c === 0 && !hop)) q.chai = { lane: safe, high: hop ? [.62, .9, 1, .9, .62][c + 2] : 0 }; } }   // chai shows the good line
      var gap = Math.round((32 - 14 * p + rnd() * (18 - 6 * p)) * (mode === "easy" ? 1.3 : 1)); at += segs[at].hit && segs[at].hit.all ? Math.max(gap, 40) : gap;   // time to land after a road broken from side to side
    }
  }

  // ---------- sound: the intro's 8-bit rock for the ride, and small effects (all made by the phone) ----------
  var AC = null, master, nbuf, live = [], loopT = 0, musicOn = false, muted = store("hth_intro_muted") === "1", beat = .1;
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function audio() {
    if (AC) { AC.resume(); return; } try { AC = EMB && EMB.ac || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = AC.createGain(); master.gain.value = muted ? 0 : .16; master.connect(AC.destination);
    nbuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); var d = nbuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function tone(type, m, t, dur, vol, to) {
    var o = AC.createOscillator(), a = AC.createGain(); o.type = type; o.frequency.setValueAtTime(m < 128 ? hz(m) : m, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(vol, t + .006); a.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(a); a.connect(master); o.start(t); o.stop(t + dur + .03); return o;
  }
  function noise(t, dur, vol, hp) { var s = AC.createBufferSource(), f = AC.createBiquadFilter(), a = AC.createGain(); s.buffer = nbuf; f.type = "highpass"; f.frequency.value = hp; a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(a); a.connect(master); s.start(t); s.stop(t + dur + .02); return s; }
  function music(on) {
    clearTimeout(loopT); live.forEach(function (n) { try { n.stop(); } catch (e) {} }); live = []; musicOn = on; if (!on || !AC) return;
    var t = AC.currentTime + .05, k = 0;
    (function sched() {
      while (t < AC.currentTime + .5) {
        var bar = (k / 16 | 0) % 4, i = k % 16, root = [45, 41, 48, 43][bar], th = bar === 0 ? 3 : 4, L = live;
        L.push(tone("square", root + (i % 2 ? 12 : 0) - 12, t, .09, .12)); if (i % 4 === 0) L.push(tone("sine", 160, t, .2, .7, 42));
        if (i === 4 || i === 12) L.push(noise(t, .12, .26, 1500)); if (i % 2 === 0) L.push(noise(t, .03, .06, 7000)); L.push(tone("square", root + 24 + [0, th, 7, 12][i % 4], t, .08, .04));
        if ((k / 64 | 0) % 2) { var mel = [69, 0, 72, 0, 76, 0, 74, 72, 69, 0, 0, 67, 69, 0, 0, 0, 65, 0, 69, 0, 72, 0, 74, 72, 69, 0, 0, 0, 65, 67, 69, 0, 67, 0, 72, 0, 76, 0, 79, 76, 72, 0, 0, 74, 76, 0, 0, 0, 74, 0, 71, 0, 67, 0, 71, 74, 79, 0, 77, 0, 76, 0, 74, 0][k % 64]; if (mel) L.push(tone("square", mel, t, .16, .05)); }
        t += beat; k++;
      } live = live.slice(-260); loopT = setTimeout(sched, 180);
    })();
  }
  var SFX = {
    chai: function (t, n) { tone("square", 76 + [0, 2, 4, 7, 9, 12][Math.min(5, n || 0)], t, .09, .11); },
    up: function (t) { [72, 76, 79, 84].forEach(function (m, j) { tone("square", m, t + j * .06, .13, .12); }); },
    close: function (t) { noise(t, .16, .25, 1800); tone("square", 88, t + .04, .08, .08); },
    hop: function (t) { tone("square", 260, t, .34, .11, 780); }, land: function (t) { noise(t, .12, .35, 300); tone("sine", 130, t, .14, .4, 50); },
    bless: function (t) { [76, 81, 85, 88, 93].forEach(function (m, j) { tone("triangle", m, t + j * .07, .5, .28); tone("square", m - 12, t + j * .07, .16, .05); }); }, cheer: function (t) { [0, .25, .55, .9, 1.3].forEach(function (d, j) { noise(t + d, .7, .13 + j * .02, 900 + j * 250); }); [0, .2, .4, .8, 1, 1.2].forEach(function (d, j) { tone("square", [392, 494][j % 2], t + d, .15, .07); }); },
    tyre: function (t) { noise(t, .5, .16, 2600); tone("sawtooth", 840, t, .45, .018, 640); }, drift: function (t) { noise(t, .75, .34, 2200); noise(t + .1, .5, .2, 3800); tone("sawtooth", 900, t, .6, .03, 620); }, fall: function (t) { tone("square", 1100, t, 1.0, .1, 170); }, scream: function (t) { [0, .5, 1].forEach(function (d) { tone("sawtooth", 700, t + d, .45, .05, 1050); tone("square", 520, t + d + .05, .42, .05, 840); tone("sawtooth", 930, t + d + .1, .4, .035, 1300); }); }, spark: function (t) { [88, 95, 100].forEach(function (m, j) { tone("triangle", m, t + j * .05, .3, .3); }); }, click: function (t) { noise(t, .03, .8, 2500); tone("square", 180, t, .05, .3); tone("sine", 880, t + .08, .3, .3); },
    wings: function (t) { [0, .16, .32].forEach(function (d) { noise(t + d, .07, .5, 900); tone("square", 110 + d * 200, t + d, .08, .16); }); }, jet: function (t) { noise(t, 1.9, .55, 260); noise(t + .1, 1.4, .3, 1400); tone("sawtooth", 70, t, 1.8, .22, 210); }, shock: function (t) { [45, 46, 51].forEach(function (m) { tone("sawtooth", m, t, 1.1, .16); }); noise(t, .5, .6, 200); }, roxx: function (t) { [[57, 0], [57, .14], [60, .28], [62, .42], [57, .62], [64, .76], [69, .9]].forEach(function (n) { tone("sawtooth", n[0], t + n[1], .22, .16); tone("sawtooth", n[0] + 7, t + n[1], .22, .12); tone("square", n[0] - 12, t + n[1], .2, .16); }); [0, .28, .62, .9].forEach(function (d) { noise(t + d, .12, .5, 900); }); }, window: function (t) { tone("square", 84, t, .07, .1); tone("square", 84, t + .11, .07, .1); }, radio: function (t) { noise(t, .3, .16, 3200); noise(t + .4, .12, .16, 3200); },
    bump: function (t) { noise(t, .3, .7, 200); tone("sawtooth", 170, t, .35, .3, 50); },
    turn: function (t) { noise(t, .35, .3, 2600); tone("square", 79, t, .1, .1); tone("square", 84, t + .1, .16, .1); },
    horn: function (t) { [0, .2].forEach(function (d) { tone("square", 392, t + d, .15, .13); tone("square", 494, t + d, .15, .13); }); },
    horn1: function (t) { tone("square", 330, t, .22, .08); tone("square", 415, t, .22, .08); },
    tick: function (t) { tone("square", 69, t, .1, .14); }, go: function (t) { tone("square", 81, t, .4, .14); }, mile: function (t) { [76, 81, 88].forEach(function (m, j) { tone("triangle", m, t + j * .08, .3, .3); }); },
    over: function (t) { [69, 65, 62, 57].forEach(function (m, j) { tone("square", m, t + j * .16, .22, .13); }); }, win: function (t) { [69, 73, 76, 81, 76, 81, 85, 88].forEach(function (m, j) { tone("square", m, t + j * .11, .24, .12); tone("triangle", m - 12, t + j * .11, .3, .25); }); }
  };
  function sfx(n, a) { if (AC && !muted) SFX[n](AC.currentTime + .005, a); }
  function buzz(ms) { if (navigator.vibrate && !CALM) try { navigator.vibrate(ms); } catch (e) {} }

  // ---------- state ----------
  var G = { st: "load" }, mode = store("hth_px_mode") === "easy" ? "easy" : "full", pops = [], parts = [], sky = 0, best = 0;
  var high = 0; try { best = +(store("hth_px_best2") || 0); high = +(store("hth_px_high") || 0); } catch (e) {}
  // people: the four pilots from the intro, then whoever waves by the road. hat / hair / coat colours for their little heads
  var HEAD = { cap: ["#6E7A44", "#3A2A20", "#4F7A3C", "#C98E62"], grey: ["#77736E", "#4A4745", "#3C4A72", "#B97F56"], blue: ["#2F6CB0", "#2A1E18", "#5B6C92", "#8F5B3A"], red: ["#C43A34", "#2A1A16", "#C43A34", "#D9A277"],
    "p-teal": ["#1E1B22", "#1E1B22", "#2C9C9C", "#C98E62"], "p-turban": ["#EDA52C", "#B8741C", "#A32A30", "#B97F56"], "p-orange": ["#3A251B", "#2A1A14", "#E8702A", "#7A4A2C"] };
  var BACK = ["..kkkkk..", ".khhhhhk.", "khhhhhhhk", "khhhhhhhk", "srrrrrrrs", "krrrrrrrk", ".krrrrrk.", "kccssscck", "kccccccck", "kccccccck", "kccccccck"],
    FACE = ["..kkkkk..", ".khhhhhk.", "khhhhhhhk", "krsssssrk", "ksksssksk", "ksssssssk", ".kskkksk.", "kccssscck", "kccccccck"],
    SCARE = ["..kkkkk..", ".khhhhhk.", "khhhhhhhk", "krsssssrk", "kwksssskw", "ksssssssk", ".kskkksk.", "kccskscck", "kccccccck"];
  var SEATS = 4, SHOUT = { close: ["SO CLOSE!", "AAAH!", "MY CHAI!", "I SAW THAT COW BLINK!", "WAH, BHAIYA!"], bump: ["I'LL WALK!", "LET ME OUT!", "BYE, BHAIYA!", "I'LL TAKE THE BUS!"], fur: ["BHAIYA, DHEERE!"], turn: ["WHEEE!", "MY STOMACH!", "HOLD ON!"], fall: ["RESERVE! RESERVE!", "THE ROAD, BHAIYA!"] };
  var WALK = ["kccccccck", "kcccccccs", "scccccck.", ".kccccck.", ".kbbbbbk.", ".kbbkbbk."], LEGS = [[".kbbkbbk.", ".kbk.kbk.", "kbbk.kbbk", "kkk...kkk"], ["..kbbbk..", "..kbbbk..", "..kbbbk..", "..kkkkk.."]];
  function pick(a) { return a[Math.random() * a.length | 0]; }
  function clear(a, n) { for (var i = a; i < a + n; i++) if (segs[i] && segs[i].hit) { segs[i].hit = null; if (segs[i - 11]) segs[i - 11].line = null; } }
  function start(km) {
    dress(); pops = []; parts = []; var from = km ? Math.max(0, Math.round((TOTAL - km * 1000) / MPS)) : 0; beat = .1;
    if (km) {                                                            // from a chai stop: a full-length sign before the next bend, and a clear road to start on
      var c0 = choice(from); if (c0 && c0.i - from < 75) from = Math.max(0, c0.i - 75);
      clear(from, 57); onc = onc.filter(function (o) { return o.z / SEG < from || o.z / SEG > from + 90; });
    }
    G = { st: "intro", t: 0, clock: 0, pos: from * SEG, from: from, lane: 1, x: 0, speed: 0, max: mode === "easy" ? 3600 : 5000, hop: 0, vy: 0, crew: ["cap", "grey", "blue", "red"], fur: 0, mad: 0, mads: 0, star: 0, sip: 0, whip: 0, dir: 0, shake: 0, safe: 0, charm: mode === "easy" ? 2 : 1, saves: 0,
      drift: 0, land: 0, buf: 0, turned: {}, top: 0, bends: choices.filter(function (c) { return c.dir && c.i >= from; }).length, drifts: 0, perfect: 0, falls: 0, lost: 0, hops: 0, check: km || 0, score: 0, chai: 0, spare: 0, say: null, lastKm: km || 99, flash: 0 };
    G.fresh = !km; if (km) G.t = 9; say("", 0); hide(); audio(); music(false);
  }
  function say(t, s) { G.say = t ? { t: t, until: G.clock + (s || 1.5) } : null; }
  function pop(t, col, k, x, y, big) { if (big && pops.some(function (p) { return p.big && p.t === t; })) return; if (big) { y = H * (y < H * .4 ? .29 : y > H * .7 ? .78 : .44); var hit = true; while (hit) { hit = pops.some(function (p) { return p.big && Math.abs(p.y - y) < 7 * Math.max(k, p.k) + 5; }); if (hit) y += 7 * k + 7; } } pops.push({ t: t, c: col || AMBER, k: k || 1, x: x == null ? W / 2 : x, y: y == null ? H * .56 : y, a: 0, big: big }); if (pops.length > 7) pops.shift(); }
  // THE RULES IN ONE PLACE. One task: at least 1 of the 4 pilots gets to Billing. A hit = one pilot less, and nobody gets in on the way: 4 chances.
  // His temper rises by itself; every chai brings it down. Full = FURIOUS: much faster, until chai has calmed him. Nimbu-mirchi = STAR seconds when
  // nothing hurts, and one way back from the edge. Points, whether the trip is finished or not: PILOT for each pilot aboard at every km, SPARE for a chai he did not need.
  var PILOT = 100, SPARE = 10, CHARMS = 3, STAR = 6, RISE = .085, CUP = .06, CALMED = .5, MAD = 1.5;
  function chai() { G.chai++; if (G.fur < CUP) { G.spare++; G.score += SPARE; pop("+" + SPARE, CREAM, 1, W - 22, 102); } G.fur = Math.max(0, G.fur - CUP); G.sip = .25; if (G.mad && G.fur <= CALMED) { G.mad = 0; beat = .1; pop("CALM AGAIN", MINT, 2, W / 2, H * .30, 1); sfx("up"); } }
  function temper(dt) {
    if (G.sip > 0) G.sip -= dt; if (G.star > 0) { G.star -= dt; if (G.star <= 0) { G.star = 0; G.safe = Math.max(G.safe, .6); } } if (G.mad) return; G.fur = Math.min(1, G.fur + RISE * (mode === "easy" ? .7 : 1) * dt);
    if (G.fur > .55 && !G.toldC) { G.toldC = 1; pop("CHAI KEEPS HIM CALM", MINT, 1, W / 2, H * .30, 1); }
    if (G.fur >= 1) { G.mad = 1; G.mads++; beat = .082; say(SHOUT.fur[0], 2.4); pop("FURIOUS!", RED, 3, W / 2, H * .30, 1); sfx("horn"); }
  }
  function good(what) { pop(what, AMBER, 1, W / 2, H * .535); }
  function bump(line) {
    if (G.safe > 0 || G.star > 0 || G.st !== "play") return; G.safe = 1.8; G.shake = CALM ? 0 : .5; buzz(60); sfx("bump");
    var who = G.crew.pop(); G.lost++; G.speed *= .35; pop(line, CREAM, 1, W / 2, H * .30, 1); pop("-1 PILOT", RED, 2, W / 2, H * .50, 1); say(pick(SHOUT.bump), 1.8);
    parts.push({ k: "walk", who: who, x: carX() + (G.lane === 2 ? -62 : 46), y: H * CARY - 44, vx: G.lane === 2 ? -16 : 16, vy: 58, a: 1.7 });
    if (!G.crew.length) end(false);
  }
  // off the road at a hairpin or a fork: the taxi skids wide, over the edge, Chintu Bhai reaches for his switch, and the trip is over
  var LOST = [["YOU LOST THE ROAD.", "CHINTU BHAI FOUND THE SKY."], ["JET, FIRST CLASS.", "THE FARE IS STILL RS 800."], ["WE COULDN'T SHOW A CRASH.", "SO HE ADDED WINGS."], ["BY DAY, A TAXI DRIVER.", "BY NIGHT, ALSO A TAXI DRIVER."], ["DANGER GAVE HIM WINGS.", "CHAI GAVE HIM THE IDEA."], ["AIRSPACE CLEARANCE?", "HE IS THE CLEARANCE."]];
  var FALLS = { full: [["skid", .6], ["leap", .55], ["panic", 1.9], ["calm", 2.1], ["switch", 1.2], ["wings", 1.9], ["fly", 3.1]], short: [["skid", .6], ["leap", .55], ["calm", 1.5], ["wings", 1.4], ["fly", 2.8]], bare: [["skid", .6], ["leap", .55], ["fly", 2.8]] };
  var fell = 0;
  function over(c) {
    G.st = "fall"; G.fallT = 0; G.fallK = 0; G.fallC = c; G.fallD = c.dir || -segs[c.i - 1].side; G.falls++; G.mixT = 0; G.fur = 0; G.mad = 0; G.star = 0; beat = .1; G.hop = 0; G.vy = 0; G.win = null; G.drift = 0; music(false); sfx("drift"); buzz(120); say(SHOUT.fall[fell % 2], 1.2); pops = []; G.ask = 0; G.refused = 0; if (!G.charm) pop("NO NIMBU-MIRCHI LEFT", RED, 1, W / 2, H * .36, 1);
    G.fallL = FALLS[!have(FALLART) ? "bare" : !fell++ ? "full" : "short"]; var n = +(store("hth_px_falls") || 0); G.fallCap = LOST[n % LOST.length]; store("hth_px_falls", String((n + 1) % LOST.length));      // another line each time
  }
  function answer(yes) {                                               // divine intervention?
    if (!G.ask) return; G.ask = 0; hide(); if (!yes) { G.refused = 1; return; } G.charm--; G.saves++; G.st = "save"; G.saveT = 0; G.away = 0; sfx("bless");
  }
  function saveStep(dt) {                                              // up in one swoop, and down on the road past the bend
    var t = G.saveT += dt, c = G.fallC, at, k; if (G.away) { G.speed = 900; if (plane() < N - 70) G.pos += 900 * dt; }
    if (t > .75 && !G.away) { G.away = 1; at = c.dir ? c.i + 9 : c.i + 8; G.bend = null; G.old = null; G.mixT = 0; G.dir = 0; c.gone = 1; G.pos = at * SEG - CARZ; G.lane = 1; G.x = 0; clear(at, 46); onc = onc.filter(function (o) { return o.z / SEG < at || o.z / SEG > at + 80; }); for (k = c.i; k <= plane(); k++) mile(k); if (plane() > G.top) G.top = plane(); G.flash = CALM ? 0 : .12; sfx("wings"); }
    if (t > 1.95) { G.st = "play"; G.speed = 1400; G.safe = 2; G.fallK = 0; G.hop = 0; if (!CALM) G.shake = .45; sfx("land"); for (k = 0; k < 14; k++) puff(); music(true); pop("BACK ON THE ROAD", MINT, 1, W / 2, H * .44, 1); say("NIMBU-MIRCHI KI JAI!", 1.8); }
  }
  function fallStep(dt) {
    if (G.ask) return; if (G.fallK === 1 && G.fallT > .34 && G.charm > 0 && !G.refused) { G.ask = 1; card("ask"); return; }
    var p = G.fallL[G.fallK], t0 = G.fallT, t = G.fallT += dt; function at(x) { return t0 < x && t >= x; }
    if (p[0] === "skid" && Math.random() < dt * 60) smoke(); if (p[0] === "calm" && at(p[1] * .55)) sfx("spark"); if (p[0] === "switch" && at(.5)) { sfx("click"); buzz(30); } if (p[0] === "wings" && at(p[1] * .55)) { sfx("jet"); buzz(80); if (!CALM) G.shake = .5; }
    if (t >= p[1]) fallNext();
  }
  function fallNext() {
    if (G.fallK >= G.fallL.length - 1) { G.fell = 1; end(false); return; } G.fallT = 0; G.fallK++; var n = G.fallL[G.fallK][0]; parts = []; pops = []; G.say = null;
    sfx({ leap: "fall", panic: "scream", calm: "tick", switch: "tick", wings: "wings", fly: "jet" }[n]);
  }
  function end(won) {
    var ps = Math.max(plane(), G.top), km = toGo(ps); G.st = won ? "won" : "over"; G.endT = 0; G.kmLeft = won ? 0 : km; G.done = (Math.min(TOTAL, ps * MPS) - G.from * MPS) / 1000; music(false); beat = .1; sfx(won ? "win" : "over"); if (won) { sfx("cheer"); buzz(120); pops = []; pop("YOU MADE IT!", AMBER, 3, W / 2, H * .30, 1); pop("BILLING, 2,400 M", CREAM, 2, W / 2, H * .38, 1); pops.forEach(function (p) { p.a = -2.6; }); }
    G.high = height(Math.min(ps, N - 61)); G.newHigh = G.high > high; if (G.newHigh) { high = G.high; store("hth_px_high", String(high)); }
    G.clean = won && !G.from && mode === "full" && !G.lost && G.crew.length === SEATS;
    G.tally = [["PILOT POINTS", G.score - G.spare * SPARE], [G.spare + " SPARE CHAI", G.spare * SPARE]]; G.newBest = G.score > best; if (G.newBest) { best = G.score; store("hth_px_best2", String(best)); }
    G.resume = won ? 0 : G.check; G.up = G.crew.length;
    var run = G; setTimeout(function () { if (G !== run || !running) return; if (won && have(ENDART)) showFilm(run); else card(won ? "won" : "over"); }, CALM || G.fell ? 600 : won ? 4300 : 1500);        // up at Billing the ending plays by itself
  }
  function plane() { return (G.pos + CARZ) / SEG | 0; }

  function mile(k) {                                                   // a milestone: height, and a chai stop to start again from
    var s = segs[k]; if (!s || !s.km || s.km >= G.lastKm) return; G.lastKm = s.km;
    if (s.km < toGo(G.from) - .5 && G.crew.length) { var pp = PILOT * G.crew.length; G.score += pp; pop("+" + pp, CREAM, 2, W / 2, H * .50, 1); }
    if (STOPS.indexOf(s.km) >= 0) { G.check = s.km; G.fur = 0; if (G.mad) { G.mad = 0; beat = .1; } pop("CHAI STOP: " + s.km + " KM", AMBER, 2, W / 2, H * .30, 1); sfx("up"); }
    else pop(height(k) + " M UP", CREAM, 2, W / 2, H * .30, 1); sfx("mile");
  }

  // ---------- hairpins: the road really goes round, and the taxi only turns while its side is held ----------
  // Seen from above, with the turn always to the "in" side: the road comes up along x = 0, goes round (BR, 0) and leaves along x = 2 BR.
  function bendV() { return mode === "easy" ? 2900 * (1 + .15 * plane() / N) : 3600 * (1 + .4 * plane() / N) * (G.mad ? 1.12 : 1); }
  function lane3(x, z) { if (z <= 0) return x < BR ? { inn: x, al: z } : { inn: 2 * BR - x, al: Math.PI * BR - z }; return { inn: BR - Math.sqrt((x - BR) * (x - BR) + z * z), al: Math.atan2(z, BR - x) * BR }; }
  function spot(al, inn) { if (al < 0) return [inn, al]; if (al > Math.PI * BR) return [2 * BR - inn, Math.PI * BR - al]; var th = al / BR, q = BR - inn; return [BR - q * Math.cos(th), q * Math.sin(th)]; }
  // the climb: the road gains height all the way round, so the way out lies well above the way in
  var CLIMB = .2, HALF = Math.PI * BR;
  function ramp(x, a, b) { return x <= a ? 0 : x >= b ? (b - a) / 2 + x - b : (x - a) * (x - a) / (2 * (b - a)); }
  function up(al) { return CLIMB * (ramp(al, -2600, 600) - ramp(al, HALF + 500, HALF + 3200)); }
  function hillIn(al) { return al >= HALF ? -120 : .9 * (up(HALF - Math.min(0, al)) - up(al)) - (al > 0 ? 120 * al / HALF : 0); }       // the bank between the two roads, measured from the road's own edge
  function hillOut(al) { return ROCKH * Math.max(0, Math.min(1, al / HALF * 2.4 - 1.25)); }                                       // after the bend the hill is on the outside
  function bendStart(c, ps) {
    var b = G.bend = { c: c, t: -c.dir, x: 0, z: -NEAR * SEG, a: 0, av: 0, v: G.speed, lift: 0, al: 0, worst: 0, sp: [], learn: store("hth_bent") !== "1" }, P = Math.PI * BR, al, r;
    G.mixT = MIX; G.old = null; G.win = null; sfx("window"); makeWay(ps, c); if ((G.told = (G.told || 0) + 1) <= 2) say(b.t < 0 ? "LEFT, BHAIYA!" : "RIGHT, BHAIYA!", 1.4);
    function put(k, al, inn, o) { var q = spot(al, inn); o = o || {}; o.k = k; o.x = q[0]; o.z = q[1]; o.up = 0; o.h = up(al); if (o.al == null) o.al = al; b.sp.push(o); return o; }
    for (al = -9300; al < P * .56; al += 600) put("stone", al, -1660); for (al = P * .62; al < P + 9000; al += 600) put("stone", al, 1660);
    [.10, .24, .38, .52].forEach(function (f) { put("chev", P * f, -1980, { size: 1.6, flip: c.dir > 0 }); }); put("flags", P * .62, -2050);
    for (al = -9000; al < P * .5; al += 1150) { r = hillIn(al); if (r > 700) put(rnd() < .6 ? "deodar" : "pine", al, 2150 + rnd() * 400, { rise: r - 60 }); }
    for (al = P * .72; al < P + 9000; al += 1150) { r = hillOut(al); if (r > 900) put(rnd() < .6 ? "deodar" : "pine", al, -2350 - rnd() * 600, { rise: r + 300 }); }
    [.20, .34, .48, .62, .76].forEach(function (f) { put("chai", P * f, GOODL, { high: .14, al: P * f }); });                                                   // chai shows the good line
  }
  function bendStep(dt) {                                            // true = the taxi is in the bend, nothing else moves
    var b = G.bend, h = held(), ok = h === b.t, P = Math.PI * BR; if (h) moved = true;           // letting go later is not a tap
    b.wrong = h && !ok; b.lift += ((b.fin ? 0 : 1) - b.lift) * Math.min(1, dt * (b.fin ? 6 : 3));
    b.wait = b.learn && !ok && (b.arc ? -lane3(b.x, b.z).inn > 500 : b.z > -900) && !b.fin; if (b.wait) { G.speed = Math.min(G.speed, bendV()); return true; }      // the very first bend stands still until the side is held
    if (ok && !b.on) { b.on = 1; sfx("drift"); if (b.arc && !b.said) { b.said = 1; say(pick(SHOUT.turn), 1.2); } } if (!ok) b.on = 0; if (!b.arc) return false;
    b.v += (bendV() - b.v) * Math.min(1, dt * 3); G.speed = b.v; G.safe = Math.max(0, G.safe - dt); if (G.hop > 0) { G.hop = Math.max(0, G.hop - dt * 3); G.vy = 0; }
    var w = lane3(b.x, b.z), ph = Math.max(0, Math.min(Math.PI, w.al / BR)), most = b.v / BR * 2.3 * dt; if (ph > Math.PI * .86 && !b.fin) { b.fin = 1; sfx("up"); }
    if (ok || b.fin) { var want = ph + Math.max(-.6, Math.min(.6, (GOODL * (b.fin ? .3 : 1) - w.inn) / 1500)); b.a += Math.max(-most, Math.min(most, want - b.a)); b.skid = .25; } else if (b.wrong) b.a -= b.v / BR * .8 * dt; else if (w.inn > 700) b.a = Math.min(b.a, ph);
    b.x += Math.sin(b.a) * b.v * dt; b.z += Math.cos(b.a) * b.v * dt; b.av += (b.a - b.av) * Math.min(1, dt * 8); w = lane3(b.x, b.z); b.al = w.al; if (w.inn > 1000) { var q = spot(w.al, 1000); b.x = q[0]; b.z = q[1]; w.inn = 1000; }
    var out = -w.inn / ROADW; b.worst = Math.max(b.worst, out); G.x = b.t * w.inn / ROADW; G.dir = b.t; if (b.skid > 0) { b.skid -= dt; if (Math.random() < dt * 45) smoke(); if ((b.snd = (b.snd || 0) + dt) > .55 && !b.fin) { b.snd = 0; sfx("tyre"); } }
    b.sp.forEach(function (c) { if (c.k !== "chai" || c.done || w.al < c.al) return; c.done = 1; if (Math.abs(w.inn - GOODL) < 620) { chai(); sfx("chai", b.cups = (b.cups || 0) + 1); } });
    if (out > .55 && !ok && !CALM) G.shake = Math.max(G.shake, .12); if (out > 1.06) { over(b.c); return true; }
    if (b.fin && w.al >= P + 900 && Math.abs(b.a - Math.PI) < .06) bendDone(); return true;
  }
  function bendDone() {
    var b = G.bend, c = b.c, clean = b.worst < .5, k; c.gone = 1; b.al = Math.PI * BR - b.z; b.a = b.av = Math.PI; G.old = b; G.mixT = MIX; G.bend = null; G.dir = 0; G.pos = (c.i + 1) * SEG - b.z - CARZ; for (k = c.i; k <= plane(); k++) mile(k); if (plane() > G.top) G.top = plane();
    G.lane = 0; LANES.forEach(function (l, n) { if (Math.abs(l - G.x) < Math.abs(LANES[G.lane] - G.x)) G.lane = n; }); G.drifts++; if (clean) G.perfect++; good(clean ? "CLEAN TURN" : b.worst > .85 ? "PHEW! TURN" : "TURN"); pop(c.no + " OF 13", CREAM, 2, W / 2, H * .33, 1); store("hth_bent", "1");
  }

  // ---------- one step ----------
  function update(dt) {
    G.clock = (G.clock || 0) + dt; if (G.flash > 0) G.flash -= dt; pops.forEach(function (p) { p.a += dt; p.y -= dt * (p.big ? 0 : 22); }); pops = pops.filter(function (p) { return p.a < (p.big ? 1.5 : 1.1); });
    parts.forEach(function (q) { q.a -= dt; q.x += (q.vx || 0) * dt; q.y += (q.vy || 0) * dt; if (q.k === "dust") q.r += dt * 4; }); parts = parts.filter(function (q) { return q.a > 0; });
    if (G.st === "title") { G.t += dt; return; }
    if (G.st === "intro") { var was = G.t; G.t += dt; var n0 = G.fresh ? 1.3 : 9.2; if (G.t > n0) { var a = (was - n0) / .55 | 0, b = (G.t - n0) / .55 | 0; if (a !== b || was <= n0) { if (b < 3) { pop(String(3 - b), CREAM, 5, W / 2, H * .34, 1); sfx("tick"); } else { pop("CHALO!", AMBER, 4, W / 2, H * .34, 1); sfx("go"); G.st = "play"; music(true); } } } G.speed = 900; G.pos += G.speed * dt; return; }
    if (G.st === "over" || G.st === "won") { G.endT += dt; if (G.fell) return; G.speed *= Math.pow(G.st === "won" ? .45 : .1, dt); if (plane() < N - 12) G.pos += G.speed * dt; return; }
    if (G.st === "film") { filmStep(dt); return; }
    if (G.st === "fall") { fallStep(dt); return; } if (G.st === "save") { saveStep(dt); return; }
    if (G.st !== "play") return;
    if (G.mixT > 0) { G.mixT = Math.max(0, G.mixT - dt); if (G.old) { G.old.x += Math.sin(G.old.a) * G.old.v * dt; G.old.z += Math.cos(G.old.a) * G.old.v * dt; } }
    temper(dt); if (G.bend && bendStep(dt)) return;
    var fur = G.mad;
    G.speed += ((G.bend ? bendV() * 1.25 : G.max * (fur ? MAD : 1) * (1 + (plane() / N) * (mode === "easy" ? .45 : .7))) - G.speed) * Math.min(1, dt * (G.bend ? 2.4 : 1.3)); var old = plane(); G.pos += G.speed * dt; G.safe = Math.max(0, G.safe - dt);
    G.x += (LANES[G.lane] - G.x) * Math.min(1, dt * 13);
    if (G.buf > 0) G.buf -= dt; if (G.land > 0) G.land -= dt;
    if (G.hop > 0) { G.hop += G.vy * dt - AIRG * dt * dt / 2; G.vy -= AIRG * dt; if (G.hop <= 0) { G.hop = 0; G.vy = 0; G.land = .16; sfx("land"); if (!CALM) G.shake = Math.max(G.shake, .16); for (var d = 0; d < 10; d++) puff(); if (G.buf > 0) jump(); } }
    if (G.late) { G.late.t -= dt; if (G.late.t <= 0) { var lm = G.late.m; G.late = null; bump(lm); if (G.st !== "play") return; } }
        var ps = plane(), pz = G.pos + CARZ, le = choice(ps); if (ps > G.top) G.top = ps;
    if (le && le.dir && !le.gone && !G.bend && le.i - ps <= NEAR) bendStart(le, ps);
    if (G.bend && !G.bend.arc) { var bd = G.bend; bd.x = bd.t * G.x * ROADW; bd.z = pz - (bd.c.i + 1) * SEG; bd.v = G.speed; if (bd.z >= 0) { bd.arc = 1; G.pos = (bd.c.i + 1) * SEG - CARZ; ps = Math.min(ps, bd.c.i); } }
    // a village track beside the road: hands off = straight on; holding a side for a moment takes the track
    if (le && !le.dir && !le.gone && le.i - ps <= WIN && le.i - ps > 10 && !G.win) { G.win = { c: le, a: ps, pick: null, h: 0 }; sfx("window"); makeWay(ps, le); if (!G.toldF) { G.toldF = 1; say("STRAIGHT ON!", 1.2); } }
    if (G.win) { var hd = held(); G.win.h = hd ? G.win.h + dt : 0; if (hd) moved = true; if (G.win.h > .35 && G.win.pick == null) { G.win.pick = hd; sfx("chai", 4); } }
    if (le && !le.dir && le.i - ps <= 10 && !le.gone) {
      le.gone = 1; var got = (G.win && G.win.pick) || 0; G.win = null; if (got === le.valley) { over(le); return; }
      if (!got) { good("ON THE ROAD"); } else { bump("A VILLAGE WALL. GO STRAIGHT ON"); if (G.st !== "play") return; }
    }
    onc.forEach(function (o) { o.z -= o.sp * dt; });
    for (var k = Math.max(0, old); k <= ps; k++) {
      var s = segs[k]; if (!s) continue;
      mile(k);
      if (s.chai && !s.chai.done && Math.abs(LANES[s.chai.lane] - G.x) < .34 && Math.abs(G.hop - s.chai.high) < .75) { s.chai.done = 1; chai(); G.run = G.clock - (G.lastChai || 0) < 1 ? G.run + 1 : 0; G.lastChai = G.clock; sfx("chai", G.run); }
      var ah = segs[k + 20] && segs[k + 20].hit; if (ah && ah.k !== "charm" && (ah.all || ah.lane === G.lane || ah.two && ah.lane + 1 === G.lane) && (G.hint || 0) < 3) { G.hint = (G.hint || 0) + 1; pop("SWIPE ↑ AT THE LINE", AMBER, 1, W / 2, H * .44, 1); }
      var h = s.hit; if (!h || h.done) continue; var near = h.all || (h.two ? [h.lane, h.lane + 1] : [h.lane]).some(function (l) { return Math.abs(LANES[l] - G.x) < .36; });
      if (h.k === "charm") { if (near) { h.done = 1; if (G.charm < CHARMS) G.charm++; G.star = STAR; pop("NIMBU-MIRCHI!", AMBER, 2, W / 2, H * .44, 1); pop("NOTHING HURTS FOR " + STAR + " S", CREAM, 1, W / 2, H * .50, 1); sfx("bless"); } continue; }
      if (near && over_(h.k)) { h.done = 1; hopped(G.hop > (mode === "easy" ? .62 : .82)); continue; }
      if (near && G.star > 0) { h.done = 1; brush(); continue; }
      if (near) { h.done = 1; if (!G.late && G.safe <= 0) G.late = { t: .13, m: h.k.indexOf("cow") === 0 ? "THE COW DID NOT MOVE" : h.k === "goats" ? "GOATS EVERYWHERE" : h.k === "rocks" ? "ROCKS ON THE ROAD" : "SWIPE UP AT THE YELLOW LINE" }; }       // a swipe a moment late still counts
      else if (!h.nm && h.k !== "hole") { h.nm = 1; if ((h.two ? [h.lane, h.lane + 1] : [h.lane]).some(function (l) { return Math.abs(LANES[l] - G.x) < .75; })) { sfx("close"); if (Math.random() < .4) say(pick(SHOUT.close), 1.1); } }
    }
    for (var n = 0; n < onc.length; n++) { var o = onc[n]; if (o.done) continue; var oz = o.z - pz; if (oz < SEG && oz > -SEG * 2) { var dx = Math.abs(LANES[o.lane] - G.x); if (dx < .4) { if (over_("f-alto")) { if (!o.hp) { o.hp = 1; hopped(1); } } else if (o.hp) {} else if (G.star > 0) { o.done = 1; brush(); } else { o.done = 1; bump("A TAXI COMING DOWN"); if (G.st !== "play") return; } } else if (!o.nm && oz < 0) { o.nm = 1; sfx("horn1"); } } }
    if (Math.random() < dt * (fur ? 40 : 7)) puff();
    if (ps >= N - 60) end(true);
  }
  var AIR = .8, AIRG = 8 / (AIR * AIR), WIN = 48, LIFT = 74;        // a hop: 0.8 seconds in the air, as high as another taxi: a hop goes over everything on the road
  // the lane can't be changed at a bend or a fork: taxis coming down change lane in time, and none waits unseen behind the bend
  function makeWay(ps, le) {
    onc = onc.filter(function (o) { var z = o.z / SEG; return !(le.dir && z > le.i - 2 && z < le.i + 90); });
    onc.forEach(function (o) { var z = o.z / SEG - ps; if (z > 8 && z < 90 && o.lane === G.lane) o.lane = G.lane === 1 ? (Math.random() < .5 ? 0 : 2) : 1; });
  }
  function jump() { G.vy = AIRG * AIR / 2; G.hop = .0001; G.buf = 0; G.late = null; sfx("hop"); }
  function over_(k) { return k === "hole" || k === "rocks" ? G.hop > .12 || G.hop > 0 && G.vy > 0 : G.hop > .34 || G.hop > .06 && G.vy > 0; }
  function hopped(best) { G.hops++; good(best ? "PERFECT HOP" : "HOP"); }
  function brush() { for (var i = 0; i < 12; i++) puff(); sfx("up"); if (!CALM) G.shake = Math.max(G.shake, .15); }
  function smoke() { var s = Math.random() < .5 ? -1 : 1; parts.push({ k: "dust", x: carX() + s * 34 - G.dir * 8, y: H * CARY - 4, vx: -G.dir * 46 + s * 8, vy: -6, r: 2.4, a: .6, c: "#E8E4DC" }); if (parts.length > 70) parts.shift(); }
  function puff() { var s = Math.random() < .5 ? -1 : 1; parts.push({ k: "dust", x: carX() + s * 34 + Math.random() * 6 - 3, y: H * CARY - 3, vx: s * 16, vy: 14, r: 1.4, a: .4 }); if (parts.length > 60) parts.shift(); }
  function carX() { return Math.round(W / 2 + (G.x || 0) * 17); }

  // ---------- controls: swipe, tap the sides, or arrow keys ----------
  // At a hairpin the side is HELD: a pad, anywhere on that half of the screen, a swipe that stays down, or an arrow key
  var sx = 0, sy = 0, down = false, moved = false, pid = null, side = 0, keyd = 0;
  function pt(e) { return EMB && EMB.pt ? EMB.pt(e) : { x: e.clientX, y: e.clientY }; }       // on the page the game may be turned to stay upright on the phone
  function across(e) { if (EMB && EMB.pt) return (pt(e).x - cv.offsetLeft - cv.offsetParent.offsetLeft) / cv.offsetWidth; var r = cv.getBoundingClientRect(); return (e.clientX - r.left) / r.width; }
  function held() { return down ? side : keyd; }
  cv.addEventListener("pointerdown", function (e) { var p = pt(e); pid = e.pointerId; sx = p.x; sy = p.y; down = true; moved = false; side = across(e) < .5 ? -1 : 1; });
  cv.addEventListener("pointermove", function (e) {
    if (!down || e.pointerId !== pid) return; var p = pt(e), dx = p.x - sx, dy = p.y - sy;
    if (Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy)) { side = dx > 0 ? 1 : -1; if (!moved) act(side); moved = true; sx = p.x - side * 24; sy = p.y; } else if (dy < -24 && !moved) { act(0); moved = true; }
  });
  cv.addEventListener("pointerup", function (e) { if (e.pointerId !== pid) return; if (down && !moved) { var f = across(e); act(f < .36 ? -1 : f > .64 ? 1 : 0); } down = false; });
  cv.addEventListener("pointercancel", function () { down = false; }); addEventListener("blur", function () { down = false; keyd = 0; });
  addEventListener("keydown", function (e) { var d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 0, " ": 0 }[e.key]; if (d === undefined || G.paused || (G.st !== "play" && G.st !== "film" && G.st !== "fall")) return; if (G.st === "film" && (G.asked || e.target.tagName === "BUTTON")) return; e.preventDefault(); if (d) keyd = d; if (!e.repeat) act(d); });
  addEventListener("keyup", function (e) { if ((e.key === "ArrowLeft" && keyd < 0) || (e.key === "ArrowRight" && keyd > 0)) keyd = 0; });
  function act(d) {
    if (G.paused) return;
    if (G.st === "film") { if (G.t > .4) filmNext(); return; }
    if (G.st === "fall") { if (G.ask) return; if (G.fallT > .35 && G.fallK > 1) fallNext(); return; }                  // seen it before? a tap moves on
    if (G.st !== "play" || G.bend) return; if (d === 0) { if (G.late) { G.late = null; jump(); hopped(false); return; } if (G.hop <= 0) jump(); else G.buf = .2; return; }
    if (G.win) return;
    G.lane = Math.max(0, Math.min(2, G.lane + d));
  }

  // ---------- painting pixels ----------
  var HAZE = [206, 218, 212], FOG = [0, .1, .2, .3, .42, .55];
  function fogOf(z) { var f = z / (SEG * DRAW); return f < .14 ? 0 : f < .26 ? 1 : f < .4 ? 2 : f < .56 ? 3 : f < .75 ? 4 : 5; }
  function mix(c, f) { if (!f) return c; var a = FOG[f]; return (0xff000000 | ((c >> 16 & 255) * (1 - a) + HAZE[2] * a) << 16 | ((c >> 8 & 255) * (1 - a) + HAZE[1] * a) << 8 | ((c & 255) * (1 - a) + HAZE[0] * a)) >>> 0; }
  function col(hex) { return (0xff000000 | parseInt(hex.slice(5, 7), 16) << 16 | parseInt(hex.slice(3, 5), 16) << 8 | parseInt(hex.slice(1, 3), 16)) >>> 0; }
  function C6(h) { return FOG.map(function (_, i) { return mix(col(h), i); }); }
  var P_, P = P_ = { road: C6("#7C736B"), road2: C6("#766D66"), dark: C6("#665E58"), lite: C6("#8E857B"), line: C6("#E9E2D0"), dirt: C6("#A58A5E"), dirt2: C6("#947A52"), lip: C6("#5C5336"), hop: C6("#F5B13D"), g1: C6("#59702F"), g2: C6("#4A6029"), g3: C6("#6E8438"), g4: C6("#3B4E24") };
  function rect(x, y, w, h, c) { x |= 0; y |= 0; var x1 = Math.min(W, x + w), y1 = Math.min(H, y + h); for (var j = Math.max(0, y); j < y1; j++) for (var i = Math.max(0, x); i < x1; i++) u32[j * W + i] = c; }
  var ZB = null, ZT = null, curZ = 0;                                             // how far the hill is in each column, and where its top is
  function blit(t, f, X, Y, w, h, flip, fog, ghost) {                         // a sprite: feet at X (centre), Y (bottom)
    if (!t) return; w = Math.round(w); h = Math.round(h); if (h < 2 || w < 1) return; var x0 = Math.round(X - w / 2), y0 = Math.round(Y - h), fx = t.fw / w, fy = t.h / h, off = (f || 0) * t.fw, d = t.d;
    for (var y = Math.max(0, -y0); y < h && y0 + y < H; y++) { var row = (y * fy | 0) * t.w + off, o = (y0 + y) * W + x0; for (var x = Math.max(0, -x0); x < w && x0 + x < W; x++) { if (ghost && (x + y) % 2) continue; if (ZB && curZ > ZB[x0 + x] && y0 + y >= ZT[x0 + x]) continue; var u = x * fx | 0, c = d[row + (flip ? t.fw - 1 - u : u)]; if (c >>> 24 > 127) u32[o + x] = fog ? mix(c, fog) : c; } }
  }
  var EDGE = { cow: "#FF2A1C", cowlie: "#FF2A1C", rocks: "#FF2A1C", goats: "#FF2A1C", hole: "#FF2A1C", "f-alto": "#FF2A1C", chai: "#4DFF8C", charm: "#FFD21F" }, RING = [[], [[-1, 0], [1, 0], [0, -1], [0, 1]], [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]], [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, -2], [-2, 2], [2, 2], [-3, -1], [3, -1], [-3, 1], [3, 1], [-1, -3], [1, -3], [-1, 3], [1, 3]]];
  function edge(t, f, X, Y, w, h, flip, c, n) {                             // the sprite's own shape in one colour, n pixels wider all round
    w = Math.round(w); h = Math.round(h); if (h < 3 || w < 3) return; var x0 = Math.round(X - w / 2), y0 = Math.round(Y - h), fx = t.fw / w, fy = t.h / h, off = (f || 0) * t.fw, d = t.d, R = RING[n];
    for (var y = 0; y < h; y++) { var row = (y * fy | 0) * t.w + off; for (var x = 0; x < w; x++) { var u = x * fx | 0; if (d[row + (flip ? t.fw - 1 - u : u)] >>> 24 < 128) continue; for (var i = 0; i < R.length; i++) { var a = x0 + x + R[i][0], b = y0 + y + R[i][1]; if (a < 0 || a >= W || b < 0 || b >= H || ZB && curZ > ZB[a] && b >= ZT[a]) continue; u32[b * W + a] = c; } } }
  }
  function tri(ax, ay, au, av, bx, by, bu, bv, cx, cy, cu, cv_, shade) {           // one textured (or grassy) triangle
    var y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy))), y1 = Math.min(H - 1, Math.floor(Math.max(ay, by, cy))), D = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (!D || y1 < y0) return;
    var E = [[ax, ay, bx, by], [bx, by, cx, cy], [cx, cy, ax, ay]], l1x = (by - cy) / D, l2x = (cy - ay) / D, dux = l1x * (au - cu) + l2x * (bu - cu), dvx = l1x * (av - cv_) + l2x * (bv - cv_), tex = T.wall.d;
    for (var y = y0; y <= y1; y++) {
      var lo = 1e9, hi = -1e9; for (var e = 0; e < 3; e++) { var q = E[e], p0 = q[1], p1 = q[3]; if ((p0 <= y && p1 >= y) || (p1 <= y && p0 >= y)) { if (p0 === p1) { lo = Math.min(lo, q[0], q[2]); hi = Math.max(hi, q[0], q[2]); } else { var xx = q[0] + (q[2] - q[0]) * (y - p0) / (p1 - p0); if (xx < lo) lo = xx; if (xx > hi) hi = xx; } } }
      var x0 = Math.max(0, Math.ceil(lo - .5)), x1 = Math.min(W - 1, Math.floor(hi + .5)); if (x1 < x0) continue;
      var l1 = ((by - cy) * (x0 - cx) + (cx - bx) * (y - cy)) / D, l2 = ((cy - ay) * (x0 - cx) + (ax - cx) * (y - cy)) / D, u = l1 * au + l2 * bu + (1 - l1 - l2) * cu, v = l1 * av + l2 * bv + (1 - l1 - l2) * cv_, o = y * W;
      for (var x = x0; x <= x1; x++) { var c; if (shade.g) { var a = u >> 3, b = v >> 3, n = (a * 7919 ^ b * 104729 ^ (a + b) * 31) & 7; c = n < 3 ? P.g1[shade.f] : n < 5 ? P.g2[shade.f] : n < 7 ? P.g4[shade.f] : P.g3[shade.f]; } else { c = tex[(v & 255) * 256 + (u & 255)]; if (shade.f) c = mix(c, shade.f); } u32[o + x] = c; u += dux; v += dvx; }
    }
  }
  function backdrop(dy) {
    var v = T.valley, top = Math.round(H * HOR) - 141 + (dy | 0), w2 = v.w * 2, ox = Math.floor(((sky % w2) + w2) % w2), d = v.d;
    for (var y = 0; y < H; y++) { var sv = y - top, o = y * W; if (sv < 0) sv = 0; if (sv >= v.h) { sv = (sv - v.h) % 120; sv = v.h - 1 - (sv < 60 ? sv : 119 - sv); } var r = sv * v.w; for (var x = 0; x < W; x++) { var u = (x + ox) % w2; u32[o + x] = d[r + (u < v.w ? u : w2 - 1 - u)]; } }
    var t = G.clock || 0; [["g-red", .12, 9, .2, 1], ["g-blue", .19, 6, .6, .7], ["g-yellow", .09, 8, .9, .8], ["g-red", .26, 5, .45, .5], ["g-blue", .28, 7, .05, .45]].forEach(function (a) { var s = T[a[0]]; if (!s) return; var w = s.w * a[4], sp = W + 40, x = (((a[3] * W + t * a[2] - sky * .4) % sp) + sp) % sp - 20; blit(s, 0, x, H * a[1] + Math.round(Math.sin(t / 2 + a[3] * 9) * 2) + 26, w, s.h * a[4]); });
  }
  function proj(p, cx, cy, cz) { p.s = DEPTH / (p.z - cz); p.X = W / 2 + p.s * (p.x - cx) * W / 2; p.Y = H * HOR - p.s * (p.y - cy) * H / 2; p.w = p.s * ROADW * W / 2; }
  function roadRows(a, b, sg, cz, f) {
    var y0 = Math.max(0, Math.ceil(b.Y)), y1 = Math.min(H, Math.ceil(a.Y)), hh = a.Y - b.Y || 1, hill = sg.side;
    for (var y = y0; y < y1; y++) {
      var t = (y - b.Y) / hh, s = b.s + (a.s - b.s) * t, X = b.X + (a.X - b.X) * t, w = b.w + (a.w - b.w) * t, z = DEPTH / s + cz, zi = z / 46 | 0, o = y * W, dash = ((z / 620) | 0) % 2 === 0;
      var xw = sg.top ? w * 40 : sg.fork ? w * 2.6 : w * 1.2, xa = Math.max(0, Math.ceil(X - xw)), xb = Math.min(W - 1, Math.floor(X + xw)), iw = 1 / w;
      for (var x = xa; x <= xb; x++) {
        var u = (x - X) * iw, q = u < 0 ? -u : u, c;
        if (sg.top && q > .98) { var gn = (zi * 73856093 ^ ((u * 30 + 900) | 0) * 19349663) >>> 0; gn %= 23; c = gn < 3 ? P.g2[f] : gn < 6 ? P.g3[f] : gn === 7 ? P.line[f] : P.g1[f]; }
        else if (sg.fork && q > 1 && (u > 0) !== (hill > 0)) c = ((zi * 31 ^ (u * 30 | 0) * 17) & 3) ? P.dirt[f] : P.dirt2[f];
        else if (q > 1.13) { if ((u > 0) === (hill > 0)) c = P.dirt2[f]; else c = P.lip[f]; }
        else if (q > 1) c = ((zi * 31 ^ (u * 30 | 0) * 17) & 3) ? P.dirt[f] : P.dirt2[f];
        else if (sg.line != null && t > .12 && t < .8 && (sg.line === 3 ? q < .9 : Math.abs(u - LANES[sg.line]) < .27 || sg.line2 && Math.abs(u - LANES[sg.line + 1]) < .27)) c = P.hop[f];
        else if (q > .925 && q < .962) c = P.line[f];
        else if (dash && q > .298 && q < .326) c = P.line[f];
        else { var n = (zi * 73856093 ^ ((u * 34 + 60) | 0) * 19349663) >>> 0; n = n % 41; c = n < 2 ? P.dark[f] : n < 4 ? P.lite[f] : q > .5 && q < .72 ? P.road2[f] : P.road[f]; }
        u32[o + x] = c;
      }
    }
  }
  function thing(k, a, x, o, f) {
    var t = T[k]; if (!t) return; var h = SIZE[k] * (o.size || 1) * a.s * W / 2, w = h * t.fw / t.h, X = a.X + a.w * x, Y = a.Y, fr = 0;
    if (o.up) { var q = (Math.abs(x) - 1.15); Y -= (q < ROCKL ? q / ROCKL * ROCKH : ROCKH + (q - ROCKL) / TOPL * TOPH) * a.s * H / 2; }
    if (o.rise) Y -= o.rise * a.s * H / 2; if (o.low) Y += h * o.low; if (o.high) Y -= o.high * 700 * a.s * W / 2;
    if (k === "cow") fr = ((G.clock || 0) * .8 + (o.ph || 0) | 0) % 2; if (k.indexOf("p-") === 0) fr = [0, 1, 2, 1][((G.clock || 0) * 6 + (o.ph || 0) | 0) % 4];
    if (o.road && h > 8) { var sw = Math.round(w * .9), sh = Math.max(1, h * .07 | 0); for (var y = 0; y < sh; y++) for (var i = 0; i < sw; i++) { var px = (X - sw / 2 + i) | 0, py = (a.Y - 1 + y) | 0; shade(px, py); } }
    var ec = EDGE[k], ew = h * (k === "hole" ? 2.2 : 1) > 24 ? 2 : 1; if (ec) { f = 0; if (k === "charm" && !CALM && (G.clock * 7 | 0) % 2) ec = "#FFF6C8"; edge(t, fr, X, Y, w, h, o.flip, 0xFF0E0A0A, ew + 1); edge(t, fr, X, Y, w, h, o.flip, col(ec), ew); }
    blit(t, fr, X, Y, w, h, o.flip, f); if (k === "charm") twinkle(X, Y - h / 2, w * .5 + 5, h * .5 + 5, 5);
    if (k === "board" && h > 30) { labels.push(["BILLING", X, Y - h * .80, h > 90 ? 2 : 1]); labels.push(["↑", X, Y - h * .64, h > 90 ? 2 : 1]); }
    if (k === "mile" && h > 22) labels.push([String(o.t), X, Y - h * .55, h > 40 ? 2 : 1]);
  }
  var labels = [];
  function person(map, who, x, y, put) { var c = HEAD[who], C = { h: c[0], r: c[1], c: c[2], s: c[3], b: "#39405A", k: INK, w: "#FFF8E6" }; for (var j = 0; j < map.length; j++) for (var i = 0; i < 9; i++) { var q = map[j][i]; if (q !== ".") put(x + i, y + j, C[q]); } }
  function dot(x, y, c) { if (x >= 0 && x < W && y >= 0 && y < H) u32[(y | 0) * W + (x | 0)] = col(c); }
  function shade(x, y) { if (x < 0 || x >= W || y < 0 || y >= H) return; var o = (y | 0) * W + (x | 0), c = u32[o]; u32[o] = (0xff000000 | (c >> 16 & 255) * .55 << 16 | (c >> 8 & 255) * .55 << 8 | (c & 255) * .55) >>> 0; }
  function heads(X, y, f, z) {                                         // the pilots, seen through the back window
    var t = T["car-alto"], ox = [-38, -48, -60][f], put = [[30, 33], [25, 38], [43, 38], [61, 38]]; G.crew.forEach(function (who, n) { var q = put[n]; if (!q || !who) return; var b = (G.say || G.mad) && ((G.clock * 8 + n) | 0) % 2 ? 1 : 0; person(BACK, who, 0, 0, function (a, yy, c) { if (q[1] - b + yy >= 47) return; var x0 = X + (ox + q[0] + a) * z, y0 = y + (q[1] - b + yy - t.h) * z; dot(x0, y0, c); if (z > 1) { dot(x0 + 1, y0, c); dot(x0, y0 + 1, c); } }); });
  }
  function taxi(X, Y, scale) {
    var t = T["car-alto"], lean = (LANES[G.lane] - G.x) * 3 + (G.now || 0) * .3, f = lean < -.28 ? 0 : lean > .28 ? 2 : 1, B = G.bend, y = Y - Math.round((G.hop || 0) * LIFT) + (G.land > 0 ? 2 : 0) - (G.st === "play" && !CALM && (G.clock * 9 | 0) % 2 ? 1 : 0);
    if (B && (B.on || B.fin)) { f = B.t > 0 ? 2 : 0; X -= Math.round(B.t * Math.max(0, Math.min(1, (B.a - B.av) * 3)) * 7); if (B.arc && !B.fin) for (var sk = 0; sk < 40; sk++) [-32, 30].forEach(function (o) { for (var q = 0; q < 4; q++) shade(X + o + q - Math.round(sk * sk * .012 + sk * .2) * B.t, Y - 2 + sk); }); }   // nose into the bend, tail out, two black lines behind
    if (G.st !== "fall") for (var j = 0; j < 7; j++) { var sw = Math.round((40 - (G.hop || 0) * 12)) + Math.min(j, 6 - j) * 2; for (var i = -sw; i < sw; i++) shade(X + i, Math.round(Y) - 6 + j); }
    if (G.star > 0 && (G.star > 1.5 || CALM || (G.clock * 8 | 0) % 2)) { edge(t, f, X, y, t.fw, t.h, 0, col("#FFD21F"), 3); twinkle(X, y - t.h / 2, t.fw * .56, t.h * .6, 9); }
    blit(t, f, X, y, t.fw, t.h, 0, 0, G.safe > 0 && (G.clock * 8 | 0) % 2);
    heads(X, y, f, 1); G.carTop = y - t.h;
  }
  function scene() {
    var cz = G.pos || 0, base = Math.min(N - 2, cz / SEG | 0), pct = (cz % SEG) / SEG, bs = segs[base]; G.now = bs.curve;
    var cy = bs.y1 + (bs.y2 - bs.y1) * pct + CAMH + (CALM ? 0 : (G.hop || 0) * 210), cx = (G.x || 0) * ROADW * .88; if (G.st === "play" || G.st === "intro" || G.st === "menu") sky -= bs.curve * (G.speed || 0) / SEG * .016;
    backdrop(); labels = [];
    var x = 0, dx = -(bs.curve * pct), maxy = H + 400, vis = [], le = legEnd(base), stop = le ? le.i : N - 1;
    for (var n = 0; n < DRAW; n++) { var i = base + n; if (i >= N || i > stop) break; var s = segs[i]; s.p1 = { x: x, y: s.y1, z: i * SEG }; s.p2 = { x: x + dx, y: s.y2, z: (i + 1) * SEG }; if (s.p1.z - cz < 260) { x += dx; dx += s.curve; continue; } proj(s.p1, cx, cy, cz); proj(s.p2, cx, cy, cz); x += dx; dx += s.curve; s.hid = s.p2.Y >= maxy; if (!s.hid) maxy = s.p2.Y; vis.push(s); }
    for (var k = vis.length - 1; k >= 0; k--) {
      var sg = vis[k], a = sg.p1, b = sg.p2, h = sg.side, f = fogOf(a.z - cz);
      var wa = a.X + h * a.w * 1.15, wb = b.X + h * b.w * 1.15, k1 = sg.k, k2 = segs[sg.i + 1] && segs[sg.i + 1].side === h ? segs[sg.i + 1].k : sg.k, ta = [wa + h * a.w * ROCKL, a.Y - a.s * ROCKH * k1 * H / 2], tb = [wb + h * b.w * ROCKL, b.Y - b.s * ROCKH * k2 * H / 2], ua = [ta[0] + h * a.w * TOPL, ta[1] - a.s * TOPH * k1 * H / 2], ub = [tb[0] + h * b.w * TOPL, tb[1] - b.s * TOPH * k2 * H / 2], u0 = sg.i * 24, u1 = u0 + 24;
      if (!sg.top && k1 + k2 > 0) { tri(ta[0], ta[1], u0, 0, tb[0], tb[1], u1, 0, ua[0], ua[1], u0, 160, { g: 1, f: f }); tri(tb[0], tb[1], u1, 0, ub[0], ub[1], u1, 160, ua[0], ua[1], u0, 160, { g: 1, f: f });
      tri(wa, a.Y, u0, 250, wb, b.Y, u1, 250, ta[0], ta[1], u0, 4, { f: f }); tri(wb, b.Y, u1, 250, tb[0], tb[1], u1, 4, ta[0], ta[1], u0, 4, { f: f }); }
      if (!sg.hid) roadRows(a, b, sg, cz, f);
      if (sg.end) [-.62, 0, .62].forEach(function (l) { var t = T.chev, hh = SIZE.chev * a.s * W / 2 * 1.6; blit(t, 0, a.X + a.w * l, a.Y, hh * t.w / t.h, hh, sg.end > 0, 0); });
      for (var m = 0; m < sg.sp.length; m++) thing(sg.sp[m].k, a, sg.sp[m].x, sg.sp[m], f);
      if (sg.chai && !sg.chai.done) { var bob = Math.sin((G.clock || 0) * 6 + sg.i) * .05; thing("chai", a, LANES[sg.chai.lane], { high: sg.chai.high + .12 + bob }, 0); }
      var ht = sg.hit; if (ht && !ht.done) {
        if (ht.k === "goats") { var o2 = (G.clock * 5 | 0) % 2; thing("goats", a, LANES[ht.lane] - .02, { road: 1 }, f); thing("goats", a, LANES[ht.lane + 1] + .04, { road: 1, flip: 1, high: o2 * .03 }, f); thing("shepherd", a, ht.lane ? 1.06 : -1.06, { flip: !ht.lane }, f); }
        else if (ht.all) [0, 1, 2].forEach(function (l) { thing("hole", a, LANES[l], { flip: l === 1 }, f); });
        else thing(ht.k, a, LANES[ht.lane], { flip: ht.flip, ph: ht.ph, road: ht.k !== "hole" && ht.k !== "charm", high: ht.k === "charm" ? .25 + Math.sin(G.clock * 5) * .05 : 0 }, f);
      }
      for (var q = 0; q < onc.length; q++) { var oc = onc[q]; if (!oc.done && (oc.z / SEG | 0) === sg.i) thing(oc.f, a, LANES[oc.lane], { road: 1 }, f); }
    }
  }

  // ---------- the hairpin, painted as it is: every road pixel from the plan, the hill column by column ----------
  function bendScene(b) {
    var cHI = 900 + 320 * b.lift, FX = DEPTH * W / 2, FY = DEPTH * H / 2, hor = CARY * H - FY * cHI / CARZ, hi = cHI + (CALM ? 0 : (G.hop || 0) * 210), P = Math.PI * BR, w = lane3(b.x, b.z), ph = Math.max(0, Math.min(Math.PI, w.al / BR)), a = b.av;
    var sa = Math.sin(a), ca = Math.cos(a), cx = b.x - .12 * w.inn * Math.cos(ph) - CARZ * sa, cz = b.z + .12 * w.inn * Math.sin(ph) - CARZ * ca, t = b.t, x, y, late_ = ph > 1.7; G.now = 0;
    if (b.sky != null) sky += t * (a - b.sky) * 84; b.sky = a; backdrop(Math.round(hor - H * HOR)); labels = [];
    ZB = ZB_ && ZB_.length === W ? ZB_ : (ZB_ = new Float32Array(W)); ZT = ZT_ && ZT_.length === W ? ZT_ : (ZT_ = new Float32Array(W)); ZB.fill(1e9);
    var hc = up(w.al), tex = T.wall.d, z0 = FY * hi / (H - hor) * .82, eL = up(0) + hillIn(0), eR = up(P) + hillIn(P), mid = (eL + eR) / 2, RI = BR - 1830;
    for (x = 0; x < W; x++) {                                               // each column walks out over the land: road, bank, hill or drop, nearest first
      var kx = (x - W / 2) / FX * t, dx = sa + ca * kx, dz = ca - sa * kx, z = z0, low = H, open = 1, was = 0;
      while (z < 26000 && low > 0) {
        var X = cx + dx * z, Z = cz + dz * z, inn, al, h, kind = 1, base = 0, c, y0, y1, f;
        if (Z <= 0) { if (X < BR) { inn = X; al = Z; } else { inn = 2 * BR - X; al = P - Z; } } else { var ex = BR - X, rr = Math.sqrt(ex * ex + Z * Z); inn = BR - rr; al = Math.atan2(Z, ex) * BR; }
        h = base = up(al);
        if (inn > 1830) { kind = 2; if (Z <= 0) { var l = up(Z) + hillIn(Z), rgt = up(P - Z) + hillIn(P - Z); h = l + (rgt - l) * (X - 1830) / (2 * RI); } else h = mid + (h + hillIn(al) - mid) * (BR - inn) / RI; }
        else if (inn < -1830) { var ho = hillOut(al); if (ho > 0) { kind = 3; h += ho * (1 + Math.min(2600, -inn - 1830) / 2900); } else if (inn > -2120) { kind = 4; h += (inn + 1830) * 1.5; } else kind = 0; }
        var dz_ = Math.max(1.4, Math.min(z < 9000 ? 110 : 260, z * z / (FY * Math.max(320, hi - h + hc)) * .95));
        if (!kind) { open = 0; was = 0; z += dz_; continue; }
        f = fogOf(z); y0 = Math.max(0, Math.ceil(hor + FY * (hi - h + hc) / z)); y1 = low;
        if (!open) { y1 = Math.min(low, Math.ceil(hor + FY * (hi - h + hc + 520) / z)); var tv = (al * .12 | 0) + 4096 & 255; for (y = y0; y < y1; y++) { c = tex[(Math.min(255, (y - y0) * z / FY * .3) << 8) + tv]; c = mix(c, Math.min(5, f + 0)); u32[y * W + x] = c; } }      // the wall that holds up the road, seen from below
        else if (y0 < y1) {
          if ((kind === 2 || kind === 3) && was !== kind && h - base > 150) {     // the cut rock beside the road
            var yb = hor + FY * (hi - base + hc) / z, hh = Math.max(1, yb - y0), full = Math.min(1, (h - base) / ROCKH), tu = (al * .12 | 0) + 4096 & 255;
            for (y = y0; y < y1; y++) { c = tex[(Math.max(0, Math.min(255, 250 - (yb - y) / hh * 246 * full | 0)) << 8) + tu]; u32[y * W + x] = f ? mix(c, f) : c; }
            if (kind === 2) { ZB[x] = z + 200; ZT[x] = y0; }
          } else {
            if (kind === 1) {
              var u = inn / ROADW, q = u < 0 ? -u : u, zi = (al + 1e5) / 46 | 0;
              if (q > 1.13) c = u < 0 ? P_.lip[f] : P_.dirt2[f]; else if (q > 1) c = ((zi * 31 ^ (u * 30 | 0) * 17) & 3) ? P_.dirt[f] : P_.dirt2[f]; else if (q > .925 && q < .962) c = P_.line[f]; else if (((al + 1e5) / 620 | 0) % 2 === 0 && q > .298 && q < .326) c = P_.line[f];
              else { var n = (zi * 73856093 ^ ((u * 34 + 60) | 0) * 19349663) >>> 0; n = n % 41; c = n < 2 ? P_.dark[f] : n < 4 ? P_.lite[f] : q > .5 && q < .72 ? P_.road2[f] : P_.road[f]; }
            } else if (kind === 4) c = P_.lip[f];
            else { var g0 = ((((X + 5e4) / 110 | 0) * 73856093 ^ ((Z + 5e4) / 110 | 0) * 19349663) >>> 7) & 7; c = g0 < 3 ? P_.g1[f] : g0 < 5 ? P_.g2[f] : g0 < 7 ? P_.g4[f] : P_.g3[f]; }
            for (y = y0; y < y1; y++) u32[y * W + x] = c;
            if (kind === 2 && ZB[x] < 1e9 && y0 < ZT[x]) ZT[x] = y0;
          }
        }
        if (y0 < low) low = y0; open = 1; was = kind; z += dz_;
      }
    }
    b.sp.map(function (q) { var X = q.x - cx, Z = q.z - cz; return { q: q, z: X * sa + Z * ca, x: (X * ca - Z * sa) * t }; }).filter(function (p) { return p.z > 300 && p.z < 26000 && !p.q.done && !(late_ && p.q.z < 0 && p.q.x < BR); }).sort(function (p, q) { return q.z - p.z; }).forEach(function (p) {
      var s = DEPTH / p.z; curZ = p.q.rise ? p.z - 900 : p.z; thing(p.q.k, { s: s, X: W / 2 + s * p.x * W / 2, Y: hor + FY * (hi - p.q.h + hc) / p.z, w: 0 }, 0, p.q, fogOf(p.z));
    });
    ZB = null;
  }
  var ZB_, ZT_, KEEP;
  function view() {                                                    // the plain road, the bend, or one melting into the other
    if (!(G.mixT > 0)) { if (G.bend) bendScene(G.bend); else scene(); return; }
    var i, x, y, q = (G.mixT / MIX) * 16, was = sky; if (G.bend) scene(); else if (G.old) bendScene(G.old); if (!KEEP || KEEP.length !== u32.length) KEEP = new Uint32Array(u32.length); KEEP.set(u32); if (G.bend) sky = was;
    if (G.bend) bendScene(G.bend); else scene();
    for (y = 0, i = 0; y < H; y++) for (x = 0; x < W; x++, i++) if (MELT[(y & 3) * 4 + (x & 3)] < q) u32[i] = KEEP[i];
  }

  // ---------- words (the intro's letters, always outlined) ----------
  function textW(s, k) { return s.length * 6 * k - k; }
  function text(s, x, y, k, c, ink) {
    k = k || 1; s = String(s).toUpperCase(); x = Math.round(x); y = Math.round(y); var o = Math.min(2, Math.max(1, k - 1));
    function go(dx, dy) { for (var i = 0; i < s.length; i++) { var b = F[s[i]] || F[" "]; for (var p = 0; p < 35; p++) if (b[p] === "1") g.fillRect(x + i * 6 * k + p % 5 * k + dx, y + (p / 5 | 0) * k + dy, k, k); } }
    if (ink !== 0) { g.fillStyle = ink || INK; [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1], [1, 2], [0, 2]].forEach(function (d) { go(d[0] * o, d[1] * o); }); } g.fillStyle = c; go(0, 0);
  }
  function textC(s, x, y, k, c) { while (k > 1 && textW(s, k) > W - 6) k--; var w = textW(s, k); text(s, Math.max(3, Math.min(W - w - 3, x - w / 2)), y, k, c); }
  function plate(x, y, w, h, e) { g.fillStyle = "rgba(6,9,18,.88)"; g.fillRect(x, y, w, h); if (e) { g.fillStyle = e; g.fillRect(x, y, w, 1); g.fillRect(x, y + h - 1, w, 1); } }
  function icon(n, x, y, w) { var t = T[n]; if (t) { g.imageSmoothingEnabled = false; g.drawImage(t.img, 0, 0, t.fw, t.h, x, y, w, Math.round(w * t.h / t.fw)); } }
  function frect(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
  function hud() {
    g.fillStyle = "#000"; g.fillRect(0, 0, W, 20); var v = G.mad ? 1 : G.fur, bl = (G.mad || v > .8) && !CALM && (G.clock * 6 | 0) % 2, c = G.sip > 0 ? "#FFF8E6" : v > .7 ? bl ? AMBER : "#FF2A1C" : v > .4 ? AMBER : MINT;
    text(G.mad ? "FURIOUS!" : "FURIOUS", 5, 7, 1, v > .7 ? c : AMBER); if (G.mad) v = Math.max(0, (G.fur - CALMED) / (1 - CALMED)); frect(58, 7, 72, 7, "#3A4566"); frect(59, 8, 70, 5, "#06080E"); frect(59, 8, Math.round(70 * v), 5, c);      // his temper: it fills by itself, chai empties it
    var ps = plane(), pr = Math.min(1, ps / (N - 60)); frect(0, 19, W, 1, "#3A4566"); frect(0, 19, Math.round(W * pr), 1, AMBER);
    plate(4, 24, 76, 35); text(toGo(ps).toFixed(1), 8, 28, 2, CREAM); text("KM", 8 + textW(toGo(ps).toFixed(1), 2) + 5, 35, 1, AMBER); plate(4, 61, 46, 12); text(height(ps) + " M", 8, 64, 1, MINT);
    for (var i = 0; i < SEATS; i++) { var x = 10 + i * 17; if (G.crew[i]) person(G.mad || (G.say && G.clock < G.say.until && SHOUT.close.indexOf(G.say.t) >= 0) ? SCARE : FACE, G.crew[i], x - 2, 47, function (a, b, cc) { frect(a, b, 1, 1, cc); }); else { g.fillStyle = "#6C7690"; for (var d = 0; d < 8; d += 2) { g.fillRect(x - 1 + d, 46, 1, 1); g.fillRect(x - 1 + d, 55, 1, 1); g.fillRect(x - 1, 46 + d, 1, 1); g.fillRect(x + 7, 47 + d, 1, 1); } } }
    var sc = String(Math.floor(G.score)), w = Math.max(50, textW(sc, 2) + 8); plate(W - 4 - w, 24, w, 35); text(sc, W - 7 - textW(sc, 2), 28, 2, CREAM); icon("chai", W - w, 45, 8); text(G.spare, W - w + 11, 48, 1, CREAM);
    plate(W - 4 - 36, 61, 36, 21, G.charm ? "#FFD21F" : 0); g.globalAlpha = G.charm ? 1 : .4; icon("charm", W - 38, 63, 13); g.globalAlpha = 1; text("X" + G.charm, W - 21, 68, 1, G.charm ? CREAM : "#A9B3C7");      // nimbu-mirchi: how many ways back from the edge
    if (G.star > 0) { frect(W - 40, 84, 36, 4, "#3A4566"); frect(W - 40, 84, Math.round(36 * G.star / STAR), 4, "#FFD21F"); }
    if (G.st === "play" && G.win) {                                  // a village track beside the road: hands off
      var c0 = G.win.c, y = Math.round(H * .215), px = W / 2 - 66, left = Math.max(0, (c0.i - ps - 10) / (WIN - 10)), pk = G.win.pick; plate(px, y, 132, 72, pk ? RED : AMBER);
      textC("WAY TO BILLING?", W / 2, y + 5, 1, CREAM); sign(W / 2 - 15, y + 14, 0); textC(pk ? "NOT THERE, BHAIYA!" : "STRAIGHT. HANDS OFF.", W / 2, y + 50, 1, pk ? RED : MINT); frect(px + 6, y + 63, 120, 4, "#3A4566"); frect(px + 6, y + 63, Math.round(120 * left), 4, AMBER);
    }
    if (G.st === "play" && G.bend) {
      var b = G.bend, on = b.on || b.fin, bad = !on && b.arc, bl2 = CALM || (G.clock * 5 | 0) % 2, done = Math.max(0, Math.min(1, b.al / (Math.PI * BR * .86))), y2 = Math.round(H * .42), c2 = bad ? RED : AMBER;
      if (!on) {                                                      // what to do, below the bend so the road stays in sight
        plate(W / 2 - 62, y2, 124, 42, c2); sign(W / 2 - 57, y2 + 6, b.c.dir); text("HAIRPIN " + b.c.no, W / 2 - 20, y2 + 7, 1, CREAM); text("HOLD", W / 2 - 20, y2 + 20, 2, bad && !bl2 ? CREAM : c2); way(W / 2 + 34, y2 + 18, b.t, 2, bad && !bl2 ? CREAM : c2);
        if (b.wait) { textC("PRESS AND HOLD THIS SIDE", W / 2, y2 + 50, 1, CREAM); textC(b.wrong ? "THE OTHER SIDE, BHAIYA!" : "ALL THE WAY ROUND THE BEND", W / 2, y2 + 62, 1, b.wrong ? RED : AMBER); }
      } else {                                                        // how far round, under the taxi
        y2 = H - 32; plate(W / 2 - 50, y2, 100, 24, MINT); textC(b.fin ? "LET GO!" : "KEEP HOLDING", W / 2, y2 + 5, 1, MINT); frect(W / 2 - 44, y2 + 16, 88, 4, "#3A4566"); frect(W / 2 - 44, y2 + 16, Math.round(88 * (b.fin ? 1 : done)), 4, MINT);
      }
      if (!b.fin) [-1, 1].forEach(function (d) {                      // the pads: the side to hold beats, the other one is dim
        var hot = d === b.t, hh = held() === d, sz = 38, x0 = d < 0 ? 3 : W - 41, y0 = Math.round(H * CARY) - 58 + (hh ? 2 : 0), c = hot ? (hh ? MINT : bl2 ? AMBER : "#C9801F") : hh ? RED : "#3A4566";
        if (hot && !hh && !CALM) { var e = 1 + (G.clock * 5 | 0) % 3; frect(x0 - e, y0 - e, sz + e * 2, sz + e * 2, INK); }
        frect(x0, y0, sz, sz, c); frect(x0 + 2, y0 + 2, sz - 4, sz - 4, hot && hh ? "#1E5B3E" : "#0B1122"); way(x0 + (hot ? 5 : 10), y0 + (hot ? 5 : 10), d, hot ? 3 : 2, hot ? (hh ? CREAM : AMBER) : "#6C7690"); if (hot) text("HOLD", x0 + 8, y0 + sz + 3, 1, hh ? MINT : AMBER);
      });
    }
    labels.forEach(function (l) { var w = textW(l[0], l[3]); g.fillStyle = INK; text(l[0], l[1] - w / 2, l[2], l[3], INK, 0); });
    if (G.say && G.clock < G.say.until && G.st !== "won") { var t = G.say.t, bw = textW(t, 1) + 10, bx = Math.max(4, Math.min(W - bw - 4, carX() - bw / 2 - 10)), by = Math.round((G.carTop || H * .6) - 17 + (G.clock * 6 | 0) % 2); frect(bx - 1, by - 1, bw + 2, 17, INK); frect(bx, by, bw, 15, "#FFF8E6"); frect(bx + 14, by + 15, 5, 2, "#FFF8E6"); frect(bx + 14, by + 17, 2, 2, "#FFF8E6"); text(t, bx + 5, by + 4, 1, "#B3261C", 0); }
    if (G.mad && !CALM) { g.fillStyle = "rgba(255,248,230,.75)"; for (var r = 0; r < 12; r++) { var yy = (r * 37 + (G.clock * 260 | 0)) % (H - 60) + 40, side = r % 2; g.fillRect(side ? W - 6 - r : 0, yy, 6 + r, 1); } }
  }
  var BEND = ["...kkkk....", "..kkkkkk...", ".kkk..kkk..", ".kk....kk..", ".kk....kk..", "kkkk...kk..", "kkkkk..kk..", ".kkk...kk..", "..k....kk..", ".......kk..", ".......kk.."], AHEAD = [".....k.....", "....kkk....", "...kkkkk...", "..kkkkkkk..", "....kkk....", "....kkk....", "....kkkkkk.", "....kkkkkk.", "....kkk....", "....kkk....", "....kkk...."];
  var WAY = ["....k....", "...kk....", "..kkk....", ".kkkkkkkk", "kkkkkkkkk", ".kkkkkkkk", "..kkk....", "...kk....", "....k...."];
  function way(x, y, d, k, c) { WAY.forEach(function (r, j) { for (var i = 0; i < 9; i++) if (r[d < 0 ? i : 8 - i] === "k") frect(x + i * k, y + j * k, k, k, c); }); }      // a clear arrow
  function sign(x, y, dir) {                                         // the yellow road sign: a bend to the left or right, or straight on past a side track
    for (var j = 0; j < 31; j++) { var h = 15 - Math.abs(j - 15); frect(x + 15 - h, y + j, h * 2 + 1, 1, INK); if (h > 1) frect(x + 17 - h, y + j, h * 2 - 3, 1, AMBER); }
    (dir ? BEND : AHEAD).forEach(function (r, b) { for (var a = 0; a < 11; a++) if (r[a] === "k") frect(x + 10 + (dir < 0 ? 10 - a : a), y + 10 + b, 1, 1, INK); });
  }
  function still(t, sc, x0, y0, q, B) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { if (q && B[(y & 3) * 4 + (x & 3)] < q * 16) continue; if (x < x0 || y < y0) continue; var sx_ = (x - x0) / sc | 0, sy_ = (y - y0) / sc | 0; if (sx_ >= t.w || sy_ >= t.h) continue; u32[y * W + x] = t.d[sy_ * t.w + sx_]; } }
  var MELT = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  // a film picture inside the black bars: m = [middle x, middle y, zoom]. Gives back where it stands, so sparkles and names can sit on it
  function shot(t, m, y0, y1) {
    var sc = Math.max(W / t.w, (y1 - y0) / t.h) * m[2], w = t.w * sc, h = t.h * sc, x = Math.min(0, Math.max(W - w, W / 2 - m[0] * w)), y = Math.min(y0, Math.max(y1 - h, (y0 + y1) / 2 - m[1] * h)); still(t, sc, x, y, 0); return { x: x, y: y, sc: sc, X: function (a) { return Math.round(x + a * sc); }, Y: function (b) { return Math.round(y + b * sc); } };
  }
  function bars(y0, y1) { for (var yy = 0; yy < H; yy++) if (yy < y0 || yy >= y1) u32.fill(0xFF080606, yy * W, yy * W + W); }
  function party(y0, y1, t) {                                           // marigold petals and prayer-flag colours, falling
    if (CALM) return; var C = [0xFF2882F0, 0xFF3CA0FF, 0xFFE8F4F8, 0xFF3A34C4, 0xFF4E9A3E, 0xFFC08A2E, 0xFF30C8F0]; for (var i = 0; i < 90; i++) { var a = (t * (26 + i % 6 * 7) + i * 53) % (y1 - y0), x = Math.round((i * 71 % W) + Math.sin(t * 2 + i) * 7), y = Math.round(y0 + a), c = C[i % 7], w = (t * 5 + i | 0) % 3; px(x, y, c); px(x + 1, y, c); if (w) { px(x, y + 1, c); px(x + 1, y + 1, c); } if (w > 1) px(x + 2, y + 1, c); }
  }
  function px(x, y, c) { if (x >= 0 && y >= 0 && x < W && y < H) u32[y * W + x] = c; }
  function twinkle(X, Y, rx, ry, n) { for (var i = 0; i < n; i++) { var a = (CALM ? 0 : G.clock * 2.6) + i * 6.283 / n, q = CALM ? 1 : (G.clock * 5 + i * 1.7) % 3; star(Math.round(X + Math.cos(a) * rx), Math.round(Y + Math.sin(a) * ry), q, col(i % 2 ? "#FFD21F" : "#FFF8E6")); } }
  function star(x, y, r, c) { r = Math.round(r); for (var i = -r; i <= r; i++) { var a = Math.abs(i), n = a < r * .35 ? 1 : 0; for (var j = -n; j <= n; j++) { px(x + i, y + j, c); px(x + j, y + i, c); } } }
  function glow(x, y, r, c, f) { for (var j = -r; j <= r; j++) for (var i = -r; i <= r; i++) { var d = Math.sqrt(i * i + j * j) / r; if (d < 1 && MELT[((y + j) & 3) * 4 + ((x + i) & 3)] / 16 > d + 1 - f) px(x + i, y + j, c); } }
  function between(a, b, u) { return a.map(function (v, i) { return v + (b[i] - v) * u; }); }
  function caption(c, y1, t, up) { var left = Math.floor(t * 34); c.forEach(function (l, q) { if (left > 0) text(l.slice(0, left), W / 2 - textW(l, 1) / 2, y1 + (up ? 6 + q * 12 : 18 + q * 15), 1, CREAM); left -= l.length; }); }
  function titlePic() {                                              // the cinema bars open: the intro's last picture grows to fill the screen, wheels still turning
    var u = CALM || !G.from0 ? 1 : Math.round(Math.min(1, G.t / .6) * 12) / 12, full = Math.max(W / 180, H / 320), sc = G.from0 ? G.from0 + (full - G.from0) * u : full, y0 = (H - 320 * sc) * (.5 + .5 * u);
    u32.fill(0xFF000000); still(CALM || (G.t * 6 | 0) % 2 === 0 ? T.start : T.start2, sc, W / 2 - 90 * sc, y0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(img, 0, 0);
  }
  function fallPic() {
    var n = G.fallL[G.fallK][0], len = G.fallL[G.fallK][1], t = G.fallT, u = Math.min(1, t / len), d = G.fallD, y0 = 34, y1 = H - 84, WHITE = 0xFFFFFFFF, s, B, k, i;     // d: the side with no rock wall
    G.film = 0; if (G.st === "over") { u = 1; t = 9; }
    if (n === "skid" || n === "leap") {                               // the tail slides out, tyres smoking, then nothing under the wheels
      view(); var c = T["car-alto"], z = n === "leap" ? 1 - u * .62 : 1, y = H * CARY - (n === "leap" ? H * .36 * u + Math.sin(u * Math.PI) * 26 : 0), X = n === "skid" ? carX() + d * u * u * 30 : (carX() + d * 30) * (1 - u) + (W / 2 + d * 20) * u;      // over the far edge, on the outside
      if (n === "skid") for (k = 0; k < 46; k++) [-32, 30].forEach(function (o) { for (var q = 0; q < 4; q++) shade(Math.round(X + o + q - d * k * u * .8), Math.round(y) - 2 + k); });
      if (n === "skid") taxi(X, y); else { blit(c, d > 0 ? 0 : 2, X, y, c.fw * z, c.h * z); heads(X, y, d > 0 ? 0 : 2, z); } G.carTop = y - c.h * z; return;
    }
    G.film = 1;
    if (n === "fly") {                                                // up and away past the ridge
      sky += CALM ? 0 : .5; backdrop(Math.round(u * 14)); var e = u * u * (3 - 2 * u), z2 = 1.05 - e * .85, fx = W / 2 + Math.sin(e * 2.6) * 34, fy = H * .74 - e * H * .46;
      for (k = 1; k < 9 && G.st !== "over"; k++) { var e2 = Math.max(0, e - k * .035), q2 = 1.05 - e2 * .85; if (e2 <= 0) break; glow(Math.round(W / 2 + Math.sin(e2 * 2.6) * 34), Math.round(H * .74 - e2 * H * .46 - 12 * q2), Math.max(2, Math.round((3 + k * 1.1) * q2 * 1.6)), 0xFFF0F2F4, .75 - k * .07); }
      s = T.jet; blit(s, u > .35 && u < .8 ? 2 : (t * 12 | 0) % 2, fx, fy, G.st === "over" ? 0 : s.fw * z2, s.h * z2); if (u > .93) star(Math.round(fx), Math.round(fy - 8), Math.sin((u - .93) / .07 * Math.PI) * 11, WHITE); bars(y0, y1); return;
    }
    var jig = CALM ? 0 : Math.sin(t * 31) * .006;
    if (n === "panic") shot(late((t * 5 | 0) % 2 && !CALM ? "f1b-panic" : "f1a-panic"), between([.5 + jig, .60, 1.25], [.5 - jig, .56, 1.42], u), y0, y1);
    if (n === "calm") {
      s = u > .45 ? "f2b-smile" : "f2a-calm"; B = shot(late(s), between([.5, .44, 1.12], [.5, .47, 1.6], CALM ? 1 : Math.round(u * 24) / 24), y0, y1);
      k = (t - len * .55) / .5; if (k > 0 && k < 1) star(B.X(109), B.Y(146), Math.sin(k * Math.PI) * 17, WHITE); k -= .35; if (k > 0 && k < 1) star(B.X(66), B.Y(144), Math.sin(k * Math.PI) * 10, WHITE);
    }
    if (n === "switch") { B = shot(late(t > .5 ? "f3b-switch" : "f3a-switch"), between([.32, .50, 1.35], [.28, .50, 1.6], u), y0, y1); if (t > .5 && (CALM || (t * 8 | 0) % 2)) glow(B.X(50), B.Y(155), 20, 0xFF3C5AFF, .8); }
    if (n === "wings") {
      k = u < .28 ? "f4a-air" : u < .55 ? "f4b-wings" : "f4c-jet"; s = d > 0 ? mirror(k, 100, 116, 117, 124) : late(k); B = shot(s, between([.5, .46 + jig, 1.1], [.5, .46 - jig, 1.3], u), y0, y1);
      if (u >= .55) { var fl = function (a) { return B.X(d > 0 ? 179 - a : a); }; for (i = 0; i < 26; i++) { var a = Math.random(); px(fl(142 + a * 30), B.Y(158 + (Math.random() - .5) * 5 * (1 - a) + a * 2), a < .35 ? 0xFFFFF4E0 : a < .7 ? 0xFF46B4FF : 0xFF3264F0); } if (u < .62) glow(fl(142), B.Y(158), 34, WHITE, 1 - (u - .55) * 9); }
    }
    bars(y0, y1);
  }
  function savePic() {
    var t = G.saveT, c = T["car-alto"], d = G.fallD, u, X, y, z, m = T.charm, f, k; view(); G.film = 0;
    if (!G.away) { u = Math.min(1, t / .75); var e = u * u; z = .7 + e * .25; X = (carX() + d * 30) * .4 + (W / 2 + d * 20) * .6; y = H * .67 - e * H * .85 + Math.sin(u * 9) * 3; f = 1; }      // caught in mid air, then straight up
    else { u = Math.min(1, (t - .75) / 1.2); var o = 1 - Math.pow(1 - u, 3); z = 1.25 - .25 * o; X = W / 2 + Math.sin(u * 7) * 16 * (1 - u); y = -20 + (H * CARY + 20) * o; f = [0, 1, 2, 1][(t * 7 | 0) % 4]; for (var j = 0; j < 7; j++) { var sw = Math.round(14 + 26 * o) + Math.min(j, 6 - j) * 2; for (var i = -sw; i < sw; i++) if ((i + j) % 2 === 0 || o > .9) shade(W / 2 + i, Math.round(H * CARY) - 6 + j); } }
    for (k = 0; k < 9; k++) { var a = t * 5 + k * .7; star(Math.round(X + Math.cos(a) * 62 * z), Math.round(y - c.h * z * .5 + Math.sin(a) * 26 * z), 2 + k % 3, col(k % 2 ? AMBER : "#FFF8E6")); }
    blit(c, f, X, y, c.fw * z, c.h * z); heads(X, y, f, z); if (m && t < 1.5) blit(m, 0, X + Math.sin(t * 9) * 5, y - c.h * z - 6, m.fw * .16 * (m.fw > 120 ? 1 : 4), m.h * .16 * (m.fw > 120 ? 1 : 4)); G.carTop = y - c.h * z;
  }
  function fallWords() {
    var n = G.fallL[G.fallK][0], t = G.fallT, y1 = H - 84; if (!G.film) return;
    if (n === "panic") { textC(["AAAAAH!", "AAAAAAAH!"][(t * 4 | 0) % 2], W / 2, y1 + 20, 3, AMBER); } if (n === "calm") caption(["CHINTU BHAI?", "..."], y1, t); if (n === "switch") caption(["HE HAS A SWITCH", "FOR THAT."], y1, t + .2); if (n === "wings") textC(t > G.fallL[G.fallK][1] * .55 ? "WHOOSH!" : "CLICK. CLACK.", W / 2, y1 + 22, t > G.fallL[G.fallK][1] * .55 ? 3 : 2, AMBER); if (n === "fly") caption(G.fallCap, y1, t);
  }
  // ---------- the ending: four dizzy pilots, one hero, and a look at the sky ----------
  // at = second when the second picture takes over; fps = the two pictures take turns; who = names for the state of each head
  var FILM = [
    { f: ["e2a-dizzy"], cam: [[.54, .36, 2.1], [.52, .40, 1.7]], cap: ["BILLING. 2,400 METRES.", "EVERYBODY OUT. SLOWLY."] },
    { f: ["e2a-dizzy", "e2b-dizzy"], fps: 2, cam: [[.5, .66, 1.5], [.5, .68, 1.2]], sway: 1, cap: ["GYROS TOPPLED. HORIZON GONE.", "INNER EARS IN A SPIRAL DIVE."] },
    { f: ["e2a-dizzy", "e2b-dizzy"], fps: 1.5, cam: [[.5, .74, 1.16], [.5, .74, 1.16]], sway: 1, s: 5.4, who: [["WINGOVER", 38, 156], ["FULL STALL", 74, 198], ["PARKED", 107, 160], ["READY TO LAUNCH", 140, 298]], cap: ["FOUR WINGS IN THE BAGS.", "FOUR HEADS IN AUTOROTATION."] },
    { f: ["e2b-dizzy"], cam: [[.5, .68, 1.3], [.5, .68, 1.36]], big: ["PILOT PEOPLE", "SHOCK."], s: 2.3, snd: "shock" },
    { f: ["e4a-hero", "e4b-hero"], at: 1.7, cam: [[.5, .30, 1.7], [.5, .40, 1.08]], big: ["CHINTU BHAI", "ROXX!"], s: 4.4, snd: "roxx", petals: 1 },
    { f: ["e4b-hero"], cam: [[.5, .27, 2.0], [.5, .26, 2.5]], cap: ["13 HAIRPINS. PULSE: 61.", "BRAKES: STILL A RUMOUR."], petals: 1, spark: 1.4 },
    { black: 1, clean: 1, big: ["KRRK...", "BHAIYA?"], cap: ["NOBODY LOST! ONE MORE", "RIDE TOMORROW MORNING?"], snd: "radio" },                // only after a trip that lost nobody
    { f: ["e6a-view", "e6b-view"], at: 1.8, cam: [[.5, .74, 1.35], [.5, .5, 1.0]], cap: ["WIND? CLOUD BASE?", "HE JUST LOOKS UP."] },
    { wx: 1, cap: ["NOT CHINTU BHAI?", "BETTER CHECK THE WEATHER."] }
  ];
  function showFilm(run) { G = blank("film"); G.run = run && run.st ? run : null; G.cuts = FILM.filter(function (c) { return !c.clean || (G.run && G.run.clean); }); G.t = 0; G.cut = 0; hide(); var b = $("g-skip"); if (b) b.hidden = false; music(false); filmTune(); }
  function filmLen(c) { return c.s || Math.max(3.6, c.cap.join("").length / 30 + 2.5); }
  function filmStep(dt) {
    G.t += dt; var c = G.cuts[G.cut]; if (G.t - dt <= 0 && c.snd) sfx(c.snd); if (c.spark && G.t >= c.spark && G.t - dt < c.spark) sfx("spark");
    if (c.wx) { if (G.t > 4.6 && !G.asked) filmAsk(); return; }                        // the last picture stays, and the score comes up over it
    if (G.t >= filmLen(c)) filmNext();
  }
  function filmNext() { if (G.cut < G.cuts.length - 1) { G.cut++; G.t = 0; } }
  function filmAsk() { G.asked = 1; var b = $("g-skip"); if (b) b.hidden = true; card("won"); }
  function filmSkip() { if (G.st !== "film" || G.asked) return; G.cut = G.cuts.length - 1; G.t = 2; sfx("tick"); filmPic(); filmAsk(); }                       // painted first: the weather button needs to know where the picture is
  function toWeather() { var q = G.at; music(false); if (!q || !EMB || !EMB.weather) return; var k = K / DPR; EMB.weather({ x: q.x * k, y: q.y * k, w: 360 * q.sc * k, h: 240 * q.sc * k, top: 34 * k, bottom: (H - 84) * k, wide: W * k }); }
  function filmTune() {                                             // slow and open: the ride's chords, half asleep in the evening sun
    if (!AC) return; musicOn = true; var t = AC.currentTime + .1, k = 0, run = G;
    (function sched() { if (G !== run) return; while (t < AC.currentTime + .7) { var ch = [[57, 64, 69, 73], [54, 61, 69, 73], [50, 57, 66, 69], [52, 59, 64, 71]][(k / 8 | 0) % 4], i = k % 8; live.push(tone("triangle", ch[[0, 1, 2, 3, 2, 3, 1, 2][i]] + 12, t, .5, .22)); if (!i) live.push(tone("sine", ch[0] - 12, t, 1.7, .4)); if (k > 15 && i % 4 === 2) live.push(tone("square", [81, 78, 76, 73, 74, 76, 78, 83][(k / 4 | 0) % 8], t, .55, .035)); t += .23; k++; } live = live.slice(-80); loopT = setTimeout(sched, 200); })();
  }
  function filmPic() {
    var c = G.cuts[G.cut], y0 = 34, y1 = H - 84, B = null, n = c.wx ? 2.6 : filmLen(c), u = Math.min(1, G.t / n), t = null, i, a; u32.fill(0xFF080606);
    if (c.f) {
      a = c.fps ? (CALM ? 0 : (G.t * c.fps | 0) % 2) : c.at && G.t >= c.at ? 1 : 0; t = late(c.f[a] || c.f[0]); var st = CALM ? 1 : Math.round(u * n * 12) / (n * 12), m = between(c.cam[0], c.cam[1], st); if (c.sway && !CALM) { m[0] += Math.sin(G.t * 1.7) * .035; m[1] += Math.sin(G.t * 2.3) * .008; m[2] += .06; }
      if (t) B = shot(t, m, y0, y1);
    } else if (c.wx && late("wx-view") && (t = late("e6b-view"))) {      // the Weather page's own picture, exactly behind the last frame: the five melt away
      B = shot(t, [.5, .5, 1], y0, y1); var w = T["wx-view"], k = B.sc * 320 / w.h; G.at = { x: B.x - .3625 * w.w * k, y: B.y, sc: k }; still(w, k, G.at.x, G.at.y, CALM ? 0 : Math.max(0, 1 - Math.max(0, G.t - .3) / 1.1), MELT);
      for (i = 0; i < 4; i++) { a = (G.t - 1.6 - i * 1.5) % 14; if (a < 0) continue; var s = T[["g-red", "g-blue", "g-yellow"][i % 3]], z = Math.max(.35, 1.5 - a * .13); blit(s, 0, W * (.62 - i * .1) + Math.sin(a * .7 + i) * 16, y0 + (y1 - y0) * .80 - a * 13, s.w * z, s.h * z); }       // they run, one by one
    }
    if (B && c.who && !CALM) [[36, 172], [72, 217], [108, 178], [146, 191]].forEach(function (p, j) { for (var q = 0; q < 3; q++) { var r = G.t * 3 + q * 2.1 + j; star(B.X(p[0]) + Math.round(Math.cos(r) * 15), B.Y(p[1]) - 10 + Math.round(Math.sin(r) * 4), 1.6 + q % 2, col(AMBER)); } });
    if (c.petals && !CALM) for (i = 0; i < 16; i++) { a = (G.t * (22 + i % 5 * 5) + i * 47) % (y1 - y0); var fx = Math.round((i * 59 % W) + Math.sin(G.t * 2 + i) * 6); px(fx, y0 + (a | 0), 0xFF2882F0); px(fx + 1, y0 + (a | 0), 0xFF3CA0FF); px(fx, y0 + (a | 0) + 1, 0xFF1E64DC); }
    if (B && c.spark) { a = (G.t - c.spark) / .6; if (a > 0 && a < 1) star(B.X(101), B.Y(84), Math.sin(a * Math.PI) * 18, 0xFFFFFFFF); }
    if (c.wx && G.asked) party(y0, y1, G.t);
    bars(y0, y1); g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(img, 0, 0);
    if (B && c.who) c.who.forEach(function (p, j) { if (G.t > .4 + j * .75) textC(p[0], B.X(p[1]), B.Y(p[2]) - 14, 1, j === 3 ? MINT : CREAM); });
    if (c.big) c.big.forEach(function (b, q) { if (G.t > q * .7) textC(b, W / 2, (c.black ? H * .36 : y1 + 10) + q * 28, 3, q ? AMBER : CREAM); });
    if (c.cap) caption(c.cap, c.wx ? y0 + 6 : y1, G.t - (c.big ? 1.2 : c.wx ? 1.2 : .15), c.wx); if (!c.wx) text("TAP: NEXT", W - 60, H - 14, 1, "#6C7690");
  }
  function frame() {
    if (G.st === "load") return; if (!u32) return;
    if (G.st === "film") { filmPic(); return; }
    if (G.st === "title") { titlePic(); return; }
    if (G.st === "fall") fallPic(); else if (G.st === "save") savePic(); else if (G.st === "over" && G.fell) fallPic(); else { view(); if (G.st !== "menu") taxi(carX(), Math.round(H * CARY)); }
    if (G.st === "intro" && G.fresh && G.t < 1.25) {                             // the intro's last picture melts into the game
      var t = T.start, u = CALM ? (G.t < .6 ? 0 : 1) : Math.max(0, Math.min(1, (G.t - .35) / .8)), q = Math.round(u * 12) / 12, z = 1 - q * .33, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], sc = Math.max(W / 180, H / 320) * z, w = 180 * sc, hh = 320 * sc, x0 = W / 2 - w / 2, y0 = H * CARY - 275 * sc * (1 - q) - 275 * sc * q + (H - H * CARY - (320 - 275) * sc) * (1 - q) ;
      still(t, sc, x0, y0, q, B);
    }
    parts.forEach(function (p) { if (p.k === "dust") { var r = Math.round(p.r), c = col(p.c || "#CDB892"); for (var yy = -r; yy <= r; yy++) for (var xx = -r; xx <= r; xx++) if (xx * xx + yy * yy <= r * r && (xx + yy + (p.x | 0)) % 2 === 0) { var X = p.x + xx | 0, Y = p.y + yy | 0; if (X >= 0 && X < W && Y >= 0 && Y < H) u32[Y * W + X] = c; } } else if (p.k === "walk") { var M = FACE.slice(0, 8).concat(WALK, LEGS[(p.a * 7 | 0) % 2]); person(M, p.who, 0, 0, function (a, b, c) { for (var m = 0; m < 4; m++) dot((p.x | 0) + a * 2 + m % 2, (p.y | 0) + b * 2 + (m >> 1), c); }); } else if (p.k === "in") { var a = p.a / .35, tt = T[p.who]; blit(tt, 2, carX() + p.side * 46 * a, H * CARY - 52 - 26 * Math.sin(a * 3.14), tt.fw * (.35 + a * .5), tt.h * (.35 + a * .5)); } });
    if (G.st === "won") { var ng = G.crew.length; for (var i = 0; i < ng; i++) { var a = G.endT - .3 - i * .45; if (a < 0) continue; if (!G["f" + i]) { G["f" + i] = 1; G.crew[ng - 1 - i] = null; } var s = T[["g-red", "g-blue", "g-yellow"][i % 3]], sc2 = Math.max(.8, 2.4 - a * .5); blit(s, 0, W / 2 + Math.sin(a * 1.1 + i) * 46 + (i - ng / 2) * 16, H * .74 - a * 70, s.w * sc2, s.h * sc2); } }
    if (G.st === "won") party(20, H, G.endT);
    g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(img, 0, 0);
    if (G.shake > 0) { var m = Math.ceil(G.shake * 8); g.drawImage(cv, (Math.random() * m * 2 - m) | 0, (Math.random() * m * 2 - m) | 0); }
    if (G.flash > 0) { g.fillStyle = "rgba(255,248,230,.35)"; g.fillRect(0, 0, W, H); }
    if ((G.st === "fall" || G.fell) && G.film) { if (!G.fell) fallWords(); } else if (G.st !== "menu") hud();
    pops.forEach(function (p) { var k = p.k, yy = p.y; if (!CALM && p.a < .08 && k > 1) k++; if (p.a > (p.big ? 1.2 : .85) && (p.a * 20 | 0) % 2) return; textC(p.t, p.x, yy, k, p.c); });
  }

  // ---------- start and end cards (real buttons, so every phone and screen reader can use them) ----------
  function words(el, s, k, c) { var r = document.createElement("canvas"), keep = g, kw = textW(s, k) + 4; r.width = kw; r.height = 7 * k + 4; r.style.width = kw * K / DPR + "px"; r.style.height = (7 * k + 4) * K / DPR + "px"; r.setAttribute("aria-hidden", "true"); g = r.getContext("2d"); text(s, 2, 2, k, c, 0); g = keep; el.textContent = ""; el.appendChild(r); el.setAttribute("aria-label", s.toLowerCase()); }
  function btn(s, cls, fn) { var b = document.createElement("button"); b.type = "button"; b.className = "pb " + (cls || ""); words(b, s, 1 + (cls === "main" ? 1 : 0), cls === "main" || cls === "on" ? INK : CREAM); b.onclick = fn; return b; }
  function line(s, k, c) { var d = document.createElement("div"); d.className = "ln"; d.setAttribute("role", "text"); words(d, s, k, c); return d; }
  function hide() { $("g-card").hidden = true; var b = $("g-skip"); if (b) b.hidden = true; }
  function row(a, b, c) { var d = document.createElement("div"); d.className = "rw"; d.appendChild(line(a, 1, "#A9B3C7")); d.appendChild(line(b, 1, c || CREAM)); return d; }
  function rule(k, L, ec) {                                               // a small picture and what it means
    var d = document.createElement("div"), r = document.createElement("canvas"), keep = g, t = T[k], x = document.createElement("div"), z; d.className = "hth-rule"; r.width = 20; r.height = 20; r.style.width = r.style.height = 20 * K / DPR + "px"; r.setAttribute("aria-hidden", "true"); g = r.getContext("2d");
    if (k === "face") person(FACE, "cap", 1, 1, function (a, b, c) { frect(a * 2 - 1, b * 2 - 1, 2, 2, c); }); else if (t) { z = Math.min(20 / t.fw, 20 / t.h); g.imageSmoothingEnabled = false; g.drawImage(t.img, 0, 0, t.fw, t.h, Math.round(10 - t.fw * z / 2), Math.round(10 - t.h * z / 2), Math.round(t.fw * z), Math.round(t.h * z)); }
    if (ec && k !== "face") r.style.outline = "2px solid " + ec; g = keep; L.forEach(function (l) { x.appendChild(line(l, 1, CREAM)); }); d.appendChild(r); d.appendChild(x); return d;
  }
  // the game's own link (/g): its picture and words are the game's, not Ride Up's
  function share(me, won, R) {
    var t = (won ? "🏁 Up to Billing in Chintu Bhai's taxi: " : "🚕 " + R.high + " m up the Billing road: ") + Math.floor(R.score).toLocaleString("en-IN") + " points. Beat me?"; if (EMB) t += "\n" + location.origin + "/g";
    function copy() { if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { words(me, "COPIED!", 1, MINT); me.classList.remove("main"); }).catch(function () {}); }
    if (navigator.share) navigator.share({ text: t }).catch(function (e) { if (e.name !== "AbortError") copy(); }); else copy();
  }
  function card(kind) {
    var c = $("g-card"); c.textContent = ""; c.hidden = false; c.className = kind === "won" && G.st === "film" ? "card end" : "card"; var R = G.run && G.run.st ? G.run : G;
    if (kind === "start") {
      c.appendChild(line("HIGHWAY", 3, AMBER)); c.appendChild(line("TO HEAVEN", 3, AMBER)); c.appendChild(line("15.6 KM. 13 HAIRPINS.", 1, CREAM)); c.appendChild(line("GET AT LEAST 1 PILOT UP.", 1, CREAM));
      var m = document.createElement("div"); m.className = "two"; m.setAttribute("role", "group"); m.setAttribute("aria-label", "Speed"); c.appendChild(line("SPEED", 1, AMBER));
      [["easy", "EASY"], ["full", "FAST"]].forEach(function (q) { var b = btn(q[1], mode === q[0] ? "on" : "", function () { mode = q[0]; store("hth_px_mode", mode); card("start"); }); b.setAttribute("aria-pressed", mode === q[0]); m.appendChild(b); }); c.appendChild(m); c.appendChild(line(mode === "easy" ? "SLOWER. 2 NIMBU-MIRCHI." : "FULL CHINTU BHAI SPEED.", 1, CREAM));
      c.appendChild(btn("START", "main", function () { start(0); })); if (high) c.appendChild(line("YOUR HIGHEST: " + high + " M", 1, MINT));
      c.appendChild(line("SWIPE LEFT, RIGHT, UP TO HOP.", 1, "#A9B3C7")); c.appendChild(line("HAIRPINS: PRESS AND HOLD.", 1, "#A9B3C7"));
      var wi = document.createElement("div"); wi.className = "two"; wi.appendChild(btn("HOW TO PLAY", "", function () { card("rules"); })); if (EMB) wi.appendChild(btn("THE INTRO", "", EMB.intro)); c.appendChild(wi);
    } else if (kind === "ask") {                                       // over the edge, everything stands still
      c.className = "card low"; c.appendChild(line("DIVINE", 2, AMBER)); c.appendChild(line("INTERVENTION?", 2, AMBER)); c.appendChild(line("USE 1 NIMBU-MIRCHI TO GET", 1, CREAM)); c.appendChild(line("BACK ON THE ROAD?", 1, CREAM)); c.appendChild(line("YOU HAVE " + G.charm, 1, MINT)); var yn = document.createElement("div"); yn.className = "two"; yn.appendChild(btn("YES", "main", function () { answer(true); })); yn.appendChild(btn("NO", "", function () { answer(false); })); c.appendChild(yn);
    } else if (kind === "rules") {
      c.classList.add("rules"); c.appendChild(line("HOW TO PLAY", 2, AMBER));
      [["face", CREAM, "4 PILOTS, 4 CHANCES: GET AT", "LEAST 1 UP TO BILLING."], ["cow", "#FF2A1C", "RED EDGE: A HIT COSTS 1", "PILOT. DODGE IT, OR SWIPE", "UP AT THE YELLOW LINE."], ["chai", "#4DFF8C", "GREEN EDGE: CHAI KEEPS HIM", "CALM. WITHOUT IT HE GETS", "FURIOUS AND DRIVES CRAZY."], ["charm", "#FFD21F", "GOLD EDGE: NOTHING HURTS", "FOR 6 S. ALSO BRINGS YOU", "BACK FROM THE EDGE ONCE."], ["chev", 0, "HAIRPIN: HOLD ITS SIDE.", "SIDE TRACK: HANDS OFF."], ["mile", 0, "POINTS: 100 PER PILOT PER", "KM, 10 PER SPARE CHAI."]].forEach(function (q) { c.appendChild(rule(q[0], q.slice(2), q[1])); });
      c.appendChild(btn("START", "main", function () { start(0); })); c.appendChild(btn("BACK", "", function () { card("start"); }));
    } else if (kind === "pause") {
      c.appendChild(line("PAUSED", 3, AMBER)); c.appendChild(btn("KEEP DRIVING", "main", go)); if (EMB) c.appendChild(btn("BACK TO RIDE UP", "", EMB.close));
    } else if (kind === "won") {                                       // the score, then: post it, play again, or a look at the sky
      var p = document.createElement("div"), q = document.createElement("div"), tw = document.createElement("div"), sum = 0, all = Math.floor(R.score), num = line(String(CALM ? all : sum), 4, AMBER), n = 0, T0 = R.tally || []; p.className = "hth-sc"; q.className = "hth-sc hth-go"; tw.className = "two";
      p.appendChild(line("YOU MADE IT!", 3, MINT)); p.appendChild(line(R.up + (R.up === 1 ? " PILOT UP" : " PILOTS UP"), 1, CREAM)); T0.forEach(function (k) { p.appendChild(row(k[0], "+" + k[1])); }); p.appendChild(num); if (R.newBest || R.clean) p.appendChild(line(R.clean ? "NOBODY LOST. SHABASH, BHAIYA!" : "YOUR BEST SCORE!", 1, MINT));
      q.appendChild(line("TELL YOUR FRIENDS?", 1, CREAM)); q.appendChild(btn("POST MY SCORE", "main", function () { share(this, true, R); })); tw.appendChild(btn("PLAY AGAIN", "", function () { start(0); })); if (G.at && EMB && EMB.weather) tw.appendChild(btn("THE WEATHER", "", toWeather)); q.appendChild(tw); c.appendChild(p); c.appendChild(q);
      if (!CALM) { q.style.visibility = "hidden"; sfx("win"); var steps = 24, tick = setInterval(function () { if (!num.isConnected || !running) { clearInterval(tick); return; } n++; words(num, String(Math.round(sum + (all - sum) * Math.min(1, n / steps))), 4, AMBER); if (n % 3 === 0 && n < steps) sfx("chai", n / 5 | 0); if (n === steps) sfx("cheer"); if (n >= steps + 8) { clearInterval(tick); q.style.visibility = ""; var m = q.querySelector("button.main"); if (m) m.focus({ preventScroll: true }); } }, 65); }      // the score counts up first; the question comes after
    } else {
      c.appendChild(line("GAME OVER", 3, AMBER)); c.appendChild(line(G.fell ? (G.fallC.dir ? "OFF THE ROAD AT HAIRPIN " + G.fallC.no : "THAT TRACK HAD NO ROAD") : "THE TAXI IS EMPTY", 1, CREAM)); c.appendChild(line(G.kmLeft.toFixed(1) + " KM SHORT OF BILLING", 1, CREAM));
      c.appendChild(row("HEIGHT", G.high + " M", MINT)); if (G.newHigh) c.appendChild(line("YOUR HIGHEST YET!", 1, MINT));
      [["HAIRPINS", G.drifts + " OF " + G.bends], ["PILOT POINTS", String(G.tally[0][1])], [G.tally[1][0], String(G.tally[1][1])]].forEach(function (r) { c.appendChild(row(r[0], r[1])); });
      c.appendChild(row("SCORE", String(Math.floor(G.score)), AMBER)); if (G.newBest) c.appendChild(line("YOUR BEST SCORE!", 1, MINT));
      var d = document.createElement("div"), r = G.resume; d.className = "two"; c.appendChild(btn("PLAY AGAIN", "main", function () { start(0); })); if (r) d.appendChild(btn("FROM " + r + " KM", "", function () { start(r); })); d.appendChild(btn("POST SCORE", "", function () { share(this, false, G); })); c.appendChild(d);
    }
    var f = c.querySelector("button.main"); if (f) f.focus({ preventScroll: true });
  }

  // ---------- screen size and the loop ----------
  var DPR = 1;
  function size() {
    var st = $("g-stage"), box = { width: st.offsetWidth, height: st.offsetHeight }; if (!box.width || !box.height) return; DPR = window.devicePixelRatio || 1; K = Math.max(1, Math.floor(box.width * DPR / 180)); W = Math.ceil(box.width * DPR / K); H = Math.ceil(box.height * DPR / K); cv.width = W; cv.height = H; cv.style.width = W * K / DPR + "px"; cv.style.height = H * K / DPR + "px";
    img = g.createImageData(W, H); u32 = new Uint32Array(img.data.buffer); CARZ = DEPTH * CAMH / (2 * (CARY - HOR)); g.imageSmoothingEnabled = false;
  }
  var last = 0;
  var running = true;
  function loop(now) { if (!running) return; var dt = Math.min(.05, (now - last) / 1000); last = now; if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 1.6); if (!G.hold && !G.paused) update(dt); if (G.st === "menu") { G.pos += 1500 * dt; G.clock += 0; if (plane() > 1500) G.pos = 400 * SEG; legEnds.forEach(function (l) { if (l.i - plane() < 12 && l.i > plane()) G.pos = (l.i + 2) * SEG; }); } frame(); requestAnimationFrame(loop); }
  function showMute() { var b = $("g-mute"); b.setAttribute("aria-pressed", muted); b.setAttribute("aria-label", muted ? "Sound on" : "Sound off"); $("g-waves").style.display = muted ? "none" : ""; $("g-cross").style.display = muted ? "" : "none"; }
  $("g-mute").onclick = function () { muted = !muted; store("hth_intro_muted", muted ? "1" : "0"); if (AC) master.gain.value = muted ? 0 : .16; showMute(); };
  document.addEventListener("visibilitychange", function () { if (!running) return; if (document.hidden) { music(false); G.hold = 1; pause(); } else { G.hold = 0; last = performance.now(); if (G.st === "film") filmTune(); } });
  function pause() { if ((G.st !== "play" && G.st !== "intro" && G.st !== "fall" && G.st !== "save") || G.paused) return; G.paused = 1; music(false); card("pause"); }
  function go() { G.paused = 0; G.safe = Math.max(G.safe, 1.5); hide(); last = performance.now(); if (G.st === "play") music(true); if (G.ask) card("ask"); }
  if ($("g-skip")) { words($("g-skip"), "SKIP", 1, CREAM); $("g-skip").onclick = filmSkip; } build(); size(); showMute(); addEventListener("resize", function () { size(); });
  function blank(st) { return { st: st, t: 0, pos: 400 * SEG, speed: 1500, x: 0, lane: 1, crew: [], whip: 0, dir: 0, turned: {}, clock: 0, hop: 0, safe: 0, fur: 0, mad: 0, star: 0 }; }
  if (EMB) {
    EMB.game = {
      title: function (w) { muted = store("hth_intro_muted") === "1"; if (AC) master.gain.value = muted ? 0 : .16; showMute(); size(); hide(); G = blank("title"); G.from0 = w ? w * DPR / K / 180 : 0; running = true; last = performance.now(); requestAnimationFrame(loop); setTimeout(function () { if (G.st === "title") card("start"); }, w && !CALM ? 750 : 0); },
      pause: function () { if (G.st === "film") filmSkip(); else pause(); }, busy: function () { return ((G.st === "film" && !G.asked) || G.st === "play" || G.st === "intro" || G.st === "fall" || G.st === "save") && !G.paused; },
      stop: function () { running = false; music(false); hide(); G = blank("title"); }
    }; running = false; load(dress);
  } else load(function () { dress(); G = blank("menu"); if (/[?&]go/.test(location.search)) start(0); else card("start"); last = performance.now(); requestAnimationFrame(loop); });
  window.__hth = { choices: choices, over: over, end: end, answer: answer, up: up, film: showFilm, hold: function (d) { keyd = d; }, BR: BR, FILM: FILM, FALLS: FALLS, LOST: LOST, late: function () { return have(FALLART) && have(ENDART); }, next: function () { fallNext(); }, WIN: WIN, get G() { return G; }, segs: segs, legEnds: legEnds, get onc() { return onc; }, act: act, start: start, plane: plane, LANES: LANES, update: update, frame: frame, SEG: SEG, N: function () { return N; }, mode: function (m) { mode = m; } };
};
