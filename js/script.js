/* Nimra Mushtaq — Portfolio interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");
  var toTop = document.querySelector(".to-top");

  /* ---- Mobile navigation ---- */
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---- Header border + back-to-top visibility ---- */
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > window.innerHeight * 0.9);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      var skipTarget = document.querySelector(".nav__brand");
      if (skipTarget) skipTarget.focus({ preventScroll: true });
    });
  }

  /* ---- Active nav link based on visible section ---- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link[href^='#']"));
  if (navLinks.length && "IntersectionObserver" in window) {
    var sections = navLinks
      .map(function (link) { return document.querySelector(link.getAttribute("href")); })
      .filter(Boolean);

    var visible = new Map();
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0); });
      var bestId = null, best = 0;
      visible.forEach(function (ratio, id) { if (ratio > best) { best = ratio; bestId = id; } });
      navLinks.forEach(function (link) {
        var active = bestId && link.getAttribute("href") === "#" + bestId;
        link.classList.toggle("is-active", !!active);
        if (active) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { revealer.observe(el); });
  }

  /* ---- Before / after comparison slider ---- */
  document.querySelectorAll("[data-compare]").forEach(function (wrap) {
    var range = wrap.querySelector(".compare__range");
    if (!range) return;
    function update() {
      wrap.style.setProperty("--pos", range.value + "%");
      range.setAttribute("aria-valuetext", (100 - Number(range.value)) + "% of the redesigned version visible");
    }
    range.addEventListener("input", update);
    update();
  });


  /* ---- Video previews: play on hover/focus; autoplay in view on touch screens ---- */
  var previews = Array.prototype.slice.call(document.querySelectorAll("video[data-preview], video[data-autoplay]"));
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); v.classList.add("is-playing"); }
  function stop(v) { v.pause(); v.classList.remove("is-playing"); }
  var noHover = window.matchMedia("(hover: none)").matches;

  previews.forEach(function (v) {
    v.muted = true;
    var host = v.closest("a") || v.parentElement;
    if (v.hasAttribute("data-preview") && !noHover) {
      host.addEventListener("mouseenter", function () { play(v); });
      host.addEventListener("mouseleave", function () { stop(v); });
      host.addEventListener("focusin", function () { play(v); });
      host.addEventListener("focusout", function () { stop(v); });
    }
  });

  if ("IntersectionObserver" in window && !reduceMotion) {
    var inView = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        var auto = v.hasAttribute("data-autoplay") || noHover;
        if (!auto) return;
        if (e.isIntersecting && e.intersectionRatio >= 0.5) play(v); else stop(v);
      });
    }, { threshold: [0, 0.5] });
    previews.forEach(function (v) { inView.observe(v); });
  }

  /* ---- Footer year ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
