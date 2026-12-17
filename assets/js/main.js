/* Tattoosh — small site script. No libraries needed. */
(function () {
  "use strict";

  /* Mobile menu */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Reveal sections as they scroll into view */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Timeline photo slots: show the photo if the file exists, keep the placeholder if not */
  document.querySelectorAll(".tl-photo[data-src]").forEach(function (fig) {
    var img = new Image();
    img.onload = function () {
      img.alt = fig.getAttribute("data-alt") || "";
      img.loading = "lazy";
      fig.innerHTML = "";
      fig.appendChild(img);
    };
    img.src = fig.getAttribute("data-src");
  });

  /* Timeline: click or tap a polaroid to see it big (photos and clips), with arrows, Esc and swipe-free close */
  var journey = document.querySelector(".journey");
  if (journey) {
    var tlv = document.createElement("div");
    tlv.className = "lightbox tl-viewer";
    tlv.setAttribute("role", "dialog"); tlv.setAttribute("aria-modal", "true"); tlv.setAttribute("aria-label", "Photo viewer");
    tlv.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<button class="lb-next" aria-label="Next photo">&#8250;</button>' +
      '<div class="tlv-frame"></div><p></p>';
    document.body.appendChild(tlv);
    var frame = tlv.querySelector(".tlv-frame"), cap = tlv.querySelector("p"), tIdx = 0, tLast = null;
    var slots = function () {
      return Array.prototype.filter.call(journey.querySelectorAll(".tl-photo"), function (f) {
        return !f.classList.contains("tl-emblem") && f.querySelector("img, video");
      });
    };
    var yearOf = function (f) { var li = f.closest("li"); var y = li && li.querySelector(".year"); return y ? y.textContent.trim() : ""; };
    var tShow = function (i) {
      var list = slots(); if (!list.length) return;
      tIdx = (i + list.length) % list.length;
      var f = list[tIdx], v = f.querySelector("video"), im = f.querySelector("img");
      frame.innerHTML = "";
      if (v) {
        var big = document.createElement("video");
        big.src = v.currentSrc || v.getAttribute("src"); big.poster = v.getAttribute("poster") || "";
        big.muted = true; big.loop = true; big.playsInline = true; big.autoplay = true; big.controls = false;
        big.setAttribute("aria-label", v.getAttribute("aria-label") || "");
        frame.appendChild(big); var pp = big.play(); if (pp && pp.catch) pp.catch(function () {});
        cap.textContent = yearOf(f) + (v.getAttribute("aria-label") ? " \u00b7 " + v.getAttribute("aria-label") : "");
      } else {
        var bi = document.createElement("img"); bi.src = im.currentSrc || im.src; bi.alt = im.alt || "";
        frame.appendChild(bi);
        cap.textContent = yearOf(f) + (im.alt ? " \u00b7 " + im.alt : "");
      }
    };
    var tOpen = function (f) {
      var list = slots(), i = list.indexOf(f); if (i < 0) return;
      tLast = document.activeElement; tShow(i); tlv.classList.add("open");
      tlv.querySelector(".lb-close").focus(); document.body.style.overflow = "hidden";
    };
    var tClose = function () {
      tlv.classList.remove("open"); frame.innerHTML = ""; document.body.style.overflow = "";
      if (tLast && tLast.focus) tLast.focus();
    };
    journey.addEventListener("click", function (e) {
      var f = e.target.closest(".tl-photo");
      if (f && !f.classList.contains("tl-emblem") && f.querySelector("img, video")) tOpen(f);
    });
    journey.addEventListener("keydown", function (e) {
      var f = e.target.closest && e.target.closest(".tl-photo");
      if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tOpen(f); }
    });
    /* make filled slots reachable by keyboard */
    var markFocusable = function () {
      slots().forEach(function (f) { if (!f.hasAttribute("tabindex")) { f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-label", "Enlarge " + yearOf(f) + " photo"); } });
    };
    markFocusable(); setTimeout(markFocusable, 1500); window.addEventListener("load", markFocusable);
    tlv.querySelector(".lb-close").addEventListener("click", tClose);
    tlv.querySelector(".lb-prev").addEventListener("click", function () { tShow(tIdx - 1); });
    tlv.querySelector(".lb-next").addEventListener("click", function () { tShow(tIdx + 1); });
    tlv.addEventListener("click", function (e) { if (e.target === tlv || e.target === frame) tClose(); });
    document.addEventListener("keydown", function (e) {
      if (!tlv.classList.contains("open")) return;
      if (e.key === "Escape") tClose();
      if (e.key === "ArrowLeft") tShow(tIdx - 1);
      if (e.key === "ArrowRight") tShow(tIdx + 1);
    });
  }

  /* Timeline video slots: play only while on screen, stay still for reduced-motion users */
  var tlVideos = document.querySelectorAll(".tl-video video");
  if (tlVideos.length) {
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    tlVideos.forEach(function (v) {
      v.muted = true;
      if (still) { v.removeAttribute("autoplay"); v.pause(); }
    });
    if (!still && "IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { var p = e.target.play(); if (p && p.catch) p.catch(function () {}); }
          else e.target.pause();
        });
      }, { threshold: 0.25 });
      tlVideos.forEach(function (v) { vio.observe(v); });
    }
  }

  var photos = window.TATTOOSH_GALLERY || [];

  /* Home page: featured photo strip */
  var strip = document.querySelector("[data-feature-strip]");
  if (strip && photos.length) {
    var featured = photos.filter(function (p) { return p.feature; });
    if (!featured.length) featured = photos;
    strip.innerHTML = featured.slice(0, 4).map(function (p) {
      return '<a href="gallery.html"><img src="' + p.src + '" alt="' + esc(p.alt) + '" loading="lazy"></a>';
    }).join("");
  }

  /* Gallery page: grid, filters and lightbox */
  var grid = document.querySelector("[data-gallery]");
  if (grid) {
    var current = [];
    var render = function (tag) {
      current = photos.filter(function (p) {
        var isTeam = (p.tags || []).indexOf("team") > -1;
        return tag === "team" ? isTeam : !isTeam;
      });
      grid.innerHTML = current.map(function (p, i) {
        return '<figure><img src="' + p.src + '" alt="' + esc(p.alt) + '" loading="lazy">' +
          '<figcaption>' + esc(p.alt) + '</figcaption>' +
          '<button class="open" data-i="' + i + '" aria-label="Enlarge: ' + esc(p.alt) + '"></button></figure>';
      }).join("");
    };
    render("gallery");

    document.querySelectorAll(".filters button").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        render(b.dataset.filter);
      });
    });

    var lb = document.querySelector(".lightbox");
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("p");
    var idx = 0, lastFocus = null;
    var show = function (i) {
      idx = (i + current.length) % current.length;
      lbImg.src = current[idx].src; lbImg.alt = current[idx].alt; lbCap.textContent = current[idx].alt;
    };
    var open = function (i) { lastFocus = document.activeElement; show(i); lb.classList.add("open"); lb.querySelector(".lb-close").focus(); document.body.style.overflow = "hidden"; };
    var close = function () { lb.classList.remove("open"); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); };

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("button.open");
      if (btn) open(parseInt(btn.dataset.i, 10));
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
})();
