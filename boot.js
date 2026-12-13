/*
 * AI assistance: generated and refined the CRT startup, typed loading sequence, skip controls, and startup cleanup.
 * Source: OpenAI, ChatGPT/Codex assistance, https://chatgpt.com/ (2026-11-12).
 * Developed iteratively from the portfolio owner's requests and feedback.
 */
(() => {
  "use strict";
  const root = document.documentElement;
  // Read motion preferences before the first paint, including on deep links.
  const systemMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let motion = null;
  let skipIntro = false;
  try {
    const saved = localStorage.getItem("portfolio-motion");
    if (saved === "on" || saved === "off") motion = saved;
    skipIntro = localStorage.getItem("portfolio-skip-intro") === "true";
  } catch {
    // The switches still work for this visit when storage is unavailable.
  }
  const currentMotion = () => motion ?? (systemMotion.matches ? "off" : "on");
  root.dataset.motion = currentMotion();

  document.addEventListener("DOMContentLoaded", () => {
    const skip = document.getElementById("skip-intro-toggle");
    const animations = document.getElementById("animations-toggle");
    function save(key, value) {
      try { localStorage.setItem(key, value); } catch { /* Session only. */ }
    }
    function applyMotion() {
      root.dataset.motion = currentMotion();
      animations.checked = root.dataset.motion === "off";
      document.dispatchEvent(new Event("portfolio-motion-change"));
    }
    skip.checked = skipIntro;
    animations.checked = root.dataset.motion === "off";
    skip.addEventListener("change", () => save("portfolio-skip-intro", String(skip.checked)));
    animations.addEventListener("change", () => {
      motion = animations.checked ? "off" : "on";
      save("portfolio-motion", motion);
      applyMotion();
    });
    systemMotion.addEventListener("change", () => {
      if (motion === null) applyMotion();
    });
  }, { once: true });

  // Only Skip intro bypasses startup. Motion preferences apply to the site after it.
  if (skipIntro) {
    // Deferred scripts can still run the selected section's normal entrance.
    document.addEventListener("DOMContentLoaded", () => document.dispatchEvent(new Event("portfolio-ready")), { once: true });
    return;
  }
  root.classList.add("booting");
  let overlay;
  let typing;
  let sequence;
  let finished = false;
  let surfaces = [];
  const previousFocus = document.activeElement;

  function cleanup() {
    root.classList.remove("booting");
    surfaces.forEach(({ element, inert }) => {
      element.inert = inert;
      element.style.removeProperty("opacity");
    });
    if (typing) typing.destroy();
    if (overlay) overlay.remove();
    document.removeEventListener("keydown", onKey);
    document.dispatchEvent(new Event("portfolio-ready"));
  }

  function finish(immediate = false) {
    if (finished) return;
    finished = true;
    clearTimeout(watchdog);
    if (typing) typing.stop();
    if (sequence) sequence.kill();
    const skipHadFocus = overlay && overlay.contains(document.activeElement);
    const complete = () => {
      cleanup();
      if (skipHadFocus) {
        const heading = document.querySelector("main .is-target")?.closest("main > section")?.querySelector("h1, h2") || document.querySelector("#home-heading");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        } else if (previousFocus) previousFocus.focus({ preventScroll: true });
      }
    };
    if (immediate || !window.gsap || !overlay) {
      complete();
      return;
    }
    // Reveal the real theme underneath the fading black CRT screen.
    window.gsap.to(surfaces.map(({ element }) => element), { opacity: 1, duration: 0.9 });
    window.gsap.to(overlay, { opacity: 0, duration: 0.9, onComplete: complete });
  }

  function onKey(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      finish(true);
    }
  }

  // Never leave content hidden if a library or startup callback fails.
  const watchdog = setTimeout(() => finish(true), 12000);
  document.addEventListener("DOMContentLoaded", () => {
    if (finished) return;
    if (!window.gsap || typeof window.Typed !== "function") {
      finish(true);
      return;
    }
    surfaces = [...document.querySelectorAll("body > header, body > main, body > footer, body > .section-rail")]
      .map(element => ({ element, inert: element.inert }));
    surfaces.forEach(({ element }) => { element.inert = true; });
    overlay = document.createElement("div");
    overlay.className = "boot-screen";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Portfolio startup");
    overlay.innerHTML = '<div class="boot-screen__scanlines" aria-hidden="true"></div><div class="boot-screen__content"><p class="boot-screen__tag" aria-hidden="true">PM / PERSONAL TERMINAL</p><h2 class="boot-screen__title" aria-label="Palash Mathur Portfolio"><span class="boot-screen__typed" aria-hidden="true"></span></h2><p class="boot-screen__status" aria-hidden="true"></p><div class="boot-screen__track" aria-hidden="true"><span></span></div></div><button class="boot-screen__skip" type="button">SKIP INTRO <span aria-hidden="true">[ESC]</span></button>';
    document.body.append(overlay);
    const skipButton = overlay.querySelector("button");
    skipButton.addEventListener("click", () => finish(true));
    // Fragment navigation can move focus back to the body after DOMContentLoaded.
    const focusSkip = () => {
      if (!finished && document.activeElement === document.body) skipButton.focus({ preventScroll: true });
    };
    focusSkip();
    window.addEventListener("load", () => requestAnimationFrame(focusSkip), { once: true });
    document.addEventListener("keydown", onKey);
    const status = overlay.querySelector(".boot-screen__status");
    const progress = overlay.querySelector(".boot-screen__track span");

    function showMessages() {
      if (finished) return;
      sequence = window.gsap.timeline({ onComplete: () => finish() });
      ["Welcome.", "Loading assets...", "Calibrating systems...", "Startup Complete"].forEach((message, index) => {
        sequence
          .call(() => { status.textContent = message; })
          .fromTo(status, { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.3 })
          .to(progress, { scaleX: (index + 1) / 4, duration: 0.45, ease: "power1.inOut" }, "<")
          .to(status, { opacity: 0, duration: 0.25 }, "+=0.45");
      });
    }

    // Brief darkness, then a terminal title. No flashing or rapid flicker.
    typing = new window.Typed(overlay.querySelector(".boot-screen__typed"), {
      strings: ["Palash Mathur Portfolio"],
      startDelay: 450,
      typeSpeed: 65,
      showCursor: true,
      cursorChar: "_",
      autoInsertCss: false,
      contentType: "null",
      onComplete: showMessages
    });
  }, { once: true });
})();
