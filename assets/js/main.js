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
