/* Balaji's portfolio — interactions. GSAP + ScrollTrigger + Lenis from CDN. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined";
  var hasST = hasGsap && typeof window.ScrollTrigger !== "undefined";
  if (hasST) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scrolling ---------- */
  if (!reduce && typeof window.Lenis !== "undefined" && hasGsap) {
    var lenis = new Lenis({ anchors: true, lerp: 0.12 });
    window.__lenis = lenis;
    if (hasST) lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- Header: clock ---------- */
  var clockTime = document.getElementById("clockTime");
  var clockIcon = document.getElementById("clockIcon");
  function tickClock() {
    if (!clockTime) return;
    var fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false });
    var t = fmt.format(new Date());
    clockTime.textContent = t;
    var h = Number(t.slice(0, 2));
    if (clockIcon) clockIcon.className = h >= 6 && h < 18 ? "sun" : "moon";
  }
  tickClock();
  window.setInterval(tickClock, 15000);

  /* ---------- Header: mobile menu ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobile-menu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") !== "true";
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.hidden = !open;
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (window.__lenis) { if (open) window.__lenis.stop(); else window.__lenis.start(); }
    });
    Array.prototype.forEach.call(menu.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () {
        burger.setAttribute("aria-expanded", "false");
        menu.hidden = true;
        document.documentElement.style.overflow = "";
        if (window.__lenis) window.__lenis.start();
      });
    });
  }

  /* ---------- Header: underline the section in view ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  if (navLinks.length && "IntersectionObserver" in window) {
    var ids = ["work", "about", "contact"];
    var els = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
      var best = null, bestRatio = 0;
      ids.forEach(function (id) { if ((visible[id] || 0) > bestRatio) { bestRatio = visible[id]; best = id; } });
      navLinks.forEach(function (a) {
        var target = a.getAttribute("href").slice(1);
        if (target === best) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.5, 1] });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- "F" lays the page flat ---------- */
  window.addEventListener("keydown", function (e) {
    if (e.key !== "f" && e.key !== "F") return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && t.closest && t.closest("input, textarea, select, [contenteditable='true']")) return;
    if (!document.getElementById("hero")) return;
    window.location.href = "flat.html";
  });

  /* ---------- 1. The folding desk ---------- */
  (function foldHero() {
    var root = document.getElementById("hero");
    if (!root || !hasST || reduce) return;
    var q = function (s) { return root.querySelectorAll(s); };

    var tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 }
    });

    tl.to(q("[data-desk='left']"), { xPercent: -90, yPercent: 10, rotate: -14, autoAlpha: 0, duration: 0.12 }, 0)
      .to(q("[data-desk='right']"), { xPercent: 90, yPercent: -10, rotate: 10, autoAlpha: 0, duration: 0.12 }, 0)
      .to(q("[data-desk='low']"), { xPercent: 60, yPercent: 50, rotate: 18, autoAlpha: 0, duration: 0.12 }, 0)
      .to(q("[data-hint]"), { autoAlpha: 0, duration: 0.04 }, 0)
      .to(q("[data-sheet-content]"), { autoAlpha: 0, duration: 0.06 }, 0.05)
      .to(q("[data-sheet]"), { rotate: 0, rotateX: 18, scale: 0.9, xPercent: 0, duration: 0.12 }, 0)
      .to(q("[data-flap='l']"), { "--turn": 180, duration: 0.14, ease: "power1.inOut" }, 0.12)
      .to(q("[data-flap='r']"), { "--turn": 180, duration: 0.14, ease: "power1.inOut" }, 0.2)
      .to(q("[data-sheet]"), { rotateY: 72, scaleX: 0.55, rotateX: 8, duration: 0.12, ease: "power1.in" }, 0.36)
      .to(q("[data-sheet]"), { autoAlpha: 0, duration: 0.03 }, 0.47)
      .fromTo(q("[data-plane]"), { autoAlpha: 0, x: 0, y: 0, rotate: -45, scale: 0.6 }, { autoAlpha: 1, rotate: -30, scale: 0.8, duration: 0.05 }, 0.46)
      .fromTo(q("[data-plane-shadow]"), { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 0.05 }, 0.46)
      .to(q("[data-plane]"), { x: "18vw", y: "-8vh", rotate: 4, scale: 1.25, duration: 0.18, ease: "sine.inOut" }, 0.51)
      .to(q("[data-plane-shadow]"), { x: "14vw", y: "8vh", scale: 1.4, autoAlpha: 0.35, duration: 0.18, ease: "sine.inOut" }, 0.51)
      .to(q("[data-plane]"), { x: "70vw", y: "-75vh", rotate: -14, scale: 0.6, duration: 0.2, ease: "power2.in" }, 0.69)
      .to(q("[data-plane-shadow]"), { x: "60vw", y: "-10vh", scale: 0.6, autoAlpha: 0, duration: 0.2, ease: "power2.in" }, 0.69);

    var words = q("[data-word]");
    Array.prototype.forEach.call(words, function (w, i) {
      tl.fromTo(w, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.03, ease: "power2.out" }, 0.5 + i * 0.03);
    });
    tl.to(q("[data-kinetic]"), { autoAlpha: 0, y: -30, duration: 0.06 }, 0.92);
    tl.to(q("[data-fade]"), { autoAlpha: 1, duration: 0.1 }, 0.88);
  })();

  /* ---------- 2. Statement: plane draws its trail ---------- */
  (function statement() {
    var section = document.getElementById("statement");
    var path = document.getElementById("trailPath");
    var mask = document.getElementById("trailReveal");
    var plane = document.getElementById("statementPlane");
    if (!section || !path || !mask || !plane) return;
    var len = path.getTotalLength();
    mask.style.strokeDasharray = String(len);
    var VB_W = 1200, VB_H = 760;

    function place(progress) {
      var at = Math.max(0.001, progress) * len;
      mask.style.strokeDashoffset = String(len - at);
      var r = section.getBoundingClientRect();
      var sx = r.width / VB_W, sy = r.height / VB_H;
      var a = path.getPointAtLength(at);
      var b = path.getPointAtLength(Math.min(len, at + 2));
      var angle = Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180 / Math.PI;
      plane.style.transform = "translate(" + (a.x * sx) + "px," + (a.y * sy) + "px) translate(-50%,-50%) rotate(" + (angle + 45) + "deg)";
    }

    if (reduce || !hasST) { place(1); return; }
    place(0);
    ScrollTrigger.create({
      trigger: section, start: "top 75%", end: "bottom 25%", scrub: 0.5,
      onUpdate: function (self) { place(self.progress); },
      onRefresh: function (self) { place(self.progress); }
    });
  })();

  /* ---------- 4. About desk: draggable items ---------- */
  (function draggables() {
    var topZ = 10;
    Array.prototype.forEach.call(document.querySelectorAll("[data-draggable]"), function (node) {
      var rotate = Number(node.getAttribute("data-rotate") || 0);
      var pos = { x: 0, y: 0 };
      var drag = null;

      function apply(lift) {
        node.style.transform = "translate(" + pos.x + "px," + pos.y + "px) rotate(" + (rotate + (lift ? -1.5 : 0)) + "deg) scale(" + (lift ? 1.03 : 1) + ")";
      }
      apply(false);

      node.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0) return;
        if (window.matchMedia("(max-width: 820px)").matches) return;
        drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, moved: false };
        node.style.zIndex = String(++topZ);
      });
      node.addEventListener("pointermove", function (e) {
        if (!drag || drag.id !== e.pointerId) return;
        var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
        if (!drag.moved && Math.hypot(dx, dy) < 4) return;
        if (!drag.moved) {
          drag.moved = true;
          try { node.setPointerCapture(e.pointerId); } catch (err) {}
          node.setAttribute("data-dragging", "true");
        }
        pos.x = drag.ox + dx; pos.y = drag.oy + dy;
        apply(true);
      });
      function end(e) {
        if (!drag || drag.id !== e.pointerId) return;
        if (drag.moved) {
          node.removeAttribute("data-dragging");
          apply(false);
          var stop = function (ev) { ev.preventDefault(); ev.stopPropagation(); };
          node.addEventListener("click", stop, { capture: true, once: true });
          window.setTimeout(function () { node.removeEventListener("click", stop, { capture: true }); }, 0);
        }
        drag = null;
      }
      node.addEventListener("pointerup", end);
      node.addEventListener("pointercancel", end);

      node.addEventListener("keydown", function (e) {
        if (e.target !== node) return;
        var step = e.shiftKey ? 40 : 12;
        var moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
        var m = moves[e.key];
        if (!m) return;
        e.preventDefault();
        pos.x += m[0]; pos.y += m[1];
        node.style.zIndex = String(++topZ);
        apply(false);
      });
    });
  })();

  /* ---------- 5. Timeline: click the mat for wind ---------- */
  (function wind() {
    var board = document.getElementById("tlBoard");
    if (!board || !hasGsap || reduce) return;
    board.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-card]")) return;
      var rect = board.getBoundingClientRect();
      var fromX = e.clientX - rect.left;
      Array.prototype.forEach.call(board.querySelectorAll("[data-card]"), function (card, i) {
        var c = card.getBoundingClientRect();
        var dir = c.left + c.width / 2 - rect.left > fromX ? 1 : -1;
        gsap.fromTo(card, { x: 0, y: 0, rotate: 0 }, {
          keyframes: [
            { x: dir * (20 + Math.random() * 26), y: -26 + Math.random() * 32, rotate: dir * (5 + Math.random() * 9), duration: 0.28, ease: "power2.out" },
            { x: 0, y: 0, rotate: 0, duration: 1.3, ease: "elastic.out(1, 0.35)" }
          ],
          delay: i * 0.03, overwrite: true
        });
      });
    });
  })();

  /* ---------- 6. Contact: copy, date, letter form ---------- */
  (function contact() {
    var pmDate = document.getElementById("pmDate");
    if (pmDate) {
      var d = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date()).toUpperCase();
      pmDate.textContent = d;
    }

    var copyBtn = document.getElementById("copyBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var email = "balajibonthu32@gmail.com";
        var done = function () { copyBtn.textContent = "Copied!"; window.setTimeout(function () { copyBtn.textContent = "Copy address"; }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done, function () { fallbackCopy(email); done(); });
        } else { fallbackCopy(email); done(); }
      });
    }
    function fallbackCopy(text) {
      var t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch (e) {}
      t.remove();
    }

    var form = document.getElementById("letterForm");
    if (!form) return;
    var message = document.getElementById("letter-message");
    var from = document.getElementById("letter-from");
    var note = document.getElementById("sendNote");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = (message.value || "").trim();
      var name = (from.value || "").trim();
      if (!text) {
        note.innerHTML = '<span class="error" role="alert">Write a few words first.</span>';
        message.focus();
        return;
      }
      note.textContent = "Opening your mail app…";
      form.setAttribute("data-sent", "true");
      var subject = name ? "A letter from " + name : "A letter from your portfolio";
      var body = "Dear Balaji,\n\n" + text + "\n\nfrom,\n" + (name || "a visitor");
      window.setTimeout(function () {
        window.location.href = "mailto:balajibonthu32@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      }, reduce ? 0 : 1100);
      window.setTimeout(function () { form.removeAttribute("data-sent"); note.textContent = "Opens your mail app with this letter inside."; }, 4500);
    });
  })();

  /* ---------- Footer: back to top ---------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      if (window.__lenis) window.__lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: "smooth" });
      var main = document.getElementById("main");
      if (main) main.focus({ preventScroll: true });
    });
  }
})();
