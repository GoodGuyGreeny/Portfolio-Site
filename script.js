/*
 * AI assistance: generated and refined theme persistence, local panel selection, animated section navigation, progress controls, and section entrance effects, including keyboard and reduced-motion handling.
 * Source: OpenAI, ChatGPT/Codex assistance, https://chatgpt.com/ (2026-11-12).
 * Developed iteratively from the portfolio owner's requests and feedback.
 */
(() => {
  "use strict";

  const root = document.documentElement;
  const animationsOn = () => root.dataset.motion !== "off";
  const toggle = document.querySelector("#theme-toggle");
  const systemTheme = window.matchMedia("(prefers-color-scheme: light)");
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch {
    // The toggle still works when browser storage is unavailable.
  }
  let followsSystem = savedTheme !== "light" && savedTheme !== "dark";

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const isLight = theme === "light";
    toggle.checked = !isLight;
  }

  applyTheme(followsSystem ? (systemTheme.matches ? "light" : "dark") : savedTheme);
  toggle.addEventListener("change", () => {
    const theme = toggle.checked ? "dark" : "light";
    followsSystem = false;
    applyTheme(theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Keep the current choice for this page even without persistence.
    }
  });
  systemTheme.addEventListener("change", (event) => {
    if (followsSystem) applyTheme(event.matches ? "light" : "dark");
  });

  const settingsToggle = document.querySelector("#settings-toggle");
  const settingsPanel = document.querySelector("#settings-panel");
  const settingsControls = settingsToggle.closest(".utility-controls");
  function closeSettings(restoreFocus = false) {
    settingsPanel.hidden = true;
    settingsToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) settingsToggle.focus({ preventScroll: true });
  }
  settingsToggle.hidden = false;
  settingsToggle.addEventListener("click", () => {
    const opening = settingsPanel.hidden;
    settingsPanel.hidden = !opening;
    settingsToggle.setAttribute("aria-expanded", String(opening));
  });
  document.addEventListener("click", (event) => {
    if (!settingsControls.contains(event.target)) closeSettings();
  });
  settingsControls.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !settingsPanel.hidden) {
      event.preventDefault();
      event.stopPropagation();
      closeSettings(true);
    }
  });
  settingsControls.addEventListener("focusout", (event) => {
    // Clicking label text briefly moves focus to the body before the switch.
    if (event.relatedTarget && !settingsControls.contains(event.relatedTarget)) closeSettings();
  });

  // Panel selection is local UI state; only main navigation changes the fragment.
  const selectPanel = (id) => {
    const previous = document.querySelector("main > section.is-target");
    if (previous && previous.id !== id) previous.dispatchEvent(new Event("section-leave"));
    document.querySelectorAll(".is-target").forEach((el) => el.classList.remove("is-target"));
    const panel = document.getElementById(id);
    if (panel) panel.classList.add("is-target");
    const entryId = panel && panel.classList.contains("codex-entry") ? id : "love-gaming";
    document.querySelectorAll(".codex-navigation a").forEach(link => {
      if (link.getAttribute("href") === "#" + entryId) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };
  const syncFragment = () => selectPanel(location.hash.slice(1) || "home");
  syncFragment();
  window.addEventListener("hashchange", syncFragment);
  let skillTrigger = null;
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const isTab = link.closest(".codex-navigation, .stats-navigation");
    const isClose = link.closest(".stat-category") && link.getAttribute("href") === "#skills";
    if (!isTab && !isClose) return;
    event.preventDefault();
    selectPanel(link.getAttribute("href").slice(1));
    if (link.closest(".codex-navigation") && animationsOn() && window.gsap) {
      const entry = document.querySelector(".codex-entry.is-target");
      window.gsap.killTweensOf(entry);
      window.gsap.fromTo(entry, { opacity: 0, y: 7 }, {
        opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "opacity,transform"
      });
    }
    if (link.closest(".stats-navigation")) {
      skillTrigger = link;
      document.querySelector(".stat-category.is-target a").focus({ preventScroll: true });
    } else if (isClose && skillTrigger) {
      skillTrigger.focus({ preventScroll: true });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.querySelector(".stat-category.is-target")) {
      selectPanel("skills");
      if (skillTrigger) skillTrigger.focus({ preventScroll: true });
    }
  });

  // Typed.js is independent of the theme controls. A CDN failure leaves static text.
  const intro = document.querySelector("#title-prompt");

  let terminal = null;
  let homeEntrance;
  function updateIntro() {
    if (animationsOn() && window.gsap) {
      if (homeEntrance) homeEntrance.kill();
      homeEntrance = window.gsap.fromTo(
        "#home .home-kicker, #home-heading, #home .home-description, #home .home-launch",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, clearProps: "opacity,transform", ease: "power2.out" }
      );
    }
    if (terminal) {
      terminal.destroy();
      terminal = null;
    }
    intro.textContent = "Press Play to Continue";
    if (!animationsOn() || typeof window.Typed !== "function") return;
    intro.textContent = "";
    terminal = new window.Typed(intro, {
      strings: ["System ready.", "Press Play to Continue"],
      typeSpeed: 42,
      backSpeed: 24,
      backDelay: 700,
      startDelay: 200,
      loop: false,
      showCursor: false,
      contentType: "null"
    });
  }
  document.addEventListener("portfolio-ready", updateIntro, { once: true });

  window.addEventListener("hashchange", () => {
    if (location.hash === "#home") updateIntro();
  });

  // GSAP shutters cover the relocation; only top-level section links use them.
  const shutter = document.createElement("div");
  shutter.className = "screen-transition";
  shutter.hidden = true;
  shutter.setAttribute("aria-hidden", "true");
  shutter.innerHTML = '<div class="screen-transition__top"></div><div class="screen-transition__bottom"></div>';
  document.body.append(shutter);
  const topShutter = shutter.querySelector(".screen-transition__top");
  const bottomShutter = shutter.querySelector(".screen-transition__bottom");

  let transition = null;
  let destination = null;

  function relocate(section) {
    selectPanel(section.id);
    if (location.hash !== "#" + section.id) {
      history.pushState(null, "", "#" + section.id);
    }
    alignSection(section);
  }

  function alignSection(section) {
    window.scrollTo({
      top: section.getBoundingClientRect().top + window.scrollY,
      behavior: "instant"
    });
  }

  function finishTransition() {
    shutter.hidden = true;
    const heading = destination && destination.querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }


    transition = null;
    destination = null;
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.hasAttribute("download") || link.target === "_blank") return;
    const section = document.getElementById(link.getAttribute("href").slice(1));
    if (!section || !section.matches("main > section")) return;
    event.preventDefault();
    navigateTo(section);
  });

  // Sidequests and the Skill Tree use the same shutters and section history as the menu.
  window.navigatePortfolioSection = navigateTo;
  function navigateTo(section, onArrival) {
    // Ignore repeated activation until the current transition finishes.
    if (transition) return;
    destination = section;
    const finish = () => {
      finishTransition();
      onArrival?.();
    };
    if (!animationsOn() || !window.gsap) {
      relocate(section);
      finish();
      return;
    }

    shutter.hidden = false;
    window.gsap.set(topShutter, { y: 0, yPercent: -100 });
    window.gsap.set(bottomShutter, { y: 0, yPercent: 100 });

    transition = window.gsap.timeline({ onComplete: finish });


    transition
      .to([topShutter, bottomShutter], { yPercent: 0, duration: 0.8, ease: "power3.inOut" })
      .call(() => {
        relocate(section);
        // Initialize the entrance while fully covered, on the same timeline
        // boundary where the shutters begin opening. Never reset it afterward.
        if (section.id === "home") updateIntro();
        document.dispatchEvent(new CustomEvent("section-revealed", { detail: section.id }));
      })


      .to(topShutter, { yPercent: -100, duration: 0.7, ease: "power3.inOut" }, "reveal")
      .to(bottomShutter, { yPercent: 100, duration: 0.7, ease: "power3.inOut" }, "reveal");
  }

  document.addEventListener("portfolio-motion-change", () => {
    if (animationsOn()) return;
    // Complete any pending navigation and leave every entrance at its final frame.
    transition?.progress(1);
    window.gsap?.getTweensOf("main *").forEach(tween => tween.progress(1));
    updateIntro();
  });

  // Browser history remains native; cancel any overlay if history changes mid-effect.
  window.addEventListener("popstate", () => {
    if (transition) {
      transition.kill();
      shutter.hidden = true;
      transition = null;
      destination = null;
    }
    syncFragment();
  });

  // The section rail, wheel, swipes, and in-page links share the transition function.
  const sections = [...document.querySelectorAll("main > section")];
  const rail = document.createElement("nav");
  rail.className = "section-rail";
  rail.setAttribute("aria-label", "Section progress");
  let activeSection = 0;
  let wheelLockedUntil = 0;
  let wheelAmount = 0;
  let lastWheel = 0;
  const segments = sections.map((section, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "section-rail__segment";
    button.setAttribute("aria-label", "Go to " + section.querySelector("h1, h2").textContent);
    button.title = section.querySelector("h1, h2").textContent;
    button.addEventListener("click", () => goToSection(index));
    rail.append(button);
    return button;
  });
  document.body.append(rail);

  function goToSection(index) {
    if (transition || root.classList.contains("booting")) return;
    const section = sections[index];
    if (!section) return;
    wheelLockedUntil = performance.now() + (animationsOn() ? 1800 : 250);
    navigateTo(section);
  }

  function updateRail() {
    const headerHeight = 0;
    // Use the section at the top of the viewport; works with history and keyboard scrolling.
    let closest = Infinity;
    sections.forEach((section, index) => {
      const distance = Math.abs(section.getBoundingClientRect().top - headerHeight);
      if (distance < closest) {
        closest = distance;
        activeSection = index;
      }
    });
    segments.forEach((button, index) => {
      if (index === activeSection) button.setAttribute("aria-current", "location");
      else button.removeAttribute("aria-current");
    });
  }
  const touchScreen = window.matchMedia("(any-pointer: coarse)");
  const isZoomed = () => window.visualViewport?.scale > 1;
  const navigationThreshold = 45;
  let swipe = null;
  let panelHeight = sections[0].clientHeight;
  let railFrame = 0;
  window.addEventListener("scroll", () => {
    if (!railFrame) railFrame = requestAnimationFrame(() => {
      railFrame = 0;
      updateRail();
    });
  }, { passive: true });
  window.addEventListener("resize", () => {
    // Rotation and browser toolbars change the height of every preceding screen.
    // Keep the current section aligned without resetting its own scroll position.
    const height = sections[0].clientHeight;
    if (height !== panelHeight && touchScreen.matches) {
      swipe = null;
      if (!isZoomed()) alignSection(sections[activeSection]);
    }
    panelHeight = height;
    updateRail();
  });
  document.addEventListener("portfolio-ready", updateRail);
  updateRail();

  function canScrollWithin(panel, deltaY) {
    // scrollTop may be fractional even though the heights are rounded.
    return deltaY > 0
      ? panel.scrollHeight - panel.clientHeight - panel.scrollTop > 1
      : panel.scrollTop > 1;
  }

  window.addEventListener("wheel", (event) => {
    // Local controls may consume a gesture; ordinary scrolling still changes sections.
    if (event.defaultPrevented) return;
    if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (!event.deltaY || event.target.closest?.("#settings-panel, dialog[open], #atlas-quests")) return;
    // Let each screen finish scrolling before switching sections.
    const panel = event.target.closest?.("main > section");
    if (panel && !transition && !root.classList.contains("booting") && canScrollWithin(panel, event.deltaY)) {
      wheelLockedUntil = performance.now() + 200;
      wheelAmount = 0;
      return;
    }
    event.preventDefault();
    const now = performance.now();
    if (root.classList.contains("booting") || transition ||
        document.querySelector(".stat-category.is-target") || now < wheelLockedUntil) {
      wheelAmount = 0;
      lastWheel = now;
      return;
    }
    if (now - lastWheel > 180 || Math.sign(wheelAmount) !== Math.sign(event.deltaY)) wheelAmount = 0;
    lastWheel = now;
    wheelAmount += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (Math.abs(wheelAmount) < navigationThreshold) return;
    const next = Math.max(0, Math.min(sections.length - 1, activeSection + Math.sign(wheelAmount)));
    wheelAmount = 0;
    if (next !== activeSection) goToSection(next);
  }, { passive: false });

  // A flick that reaches an edge belongs entirely to the current section.
  // Only a fresh swipe starting at that edge can move to the next screen.
  window.addEventListener("touchstart", (event) => {
    swipe = null;
    if (event.touches.length !== 1 || event.defaultPrevented || transition ||
        root.classList.contains("booting") || isZoomed()) return;
    const panel = event.target.closest?.("main > section");
    if (!panel || event.target.closest("dialog[open], .atlas-viewport, .atlas-legend, #atlas-quests")) return;

    const atTop = !canScrollWithin(panel, -1);
    const atBottom = !canScrollWithin(panel, 1);
    if (!atTop && !atBottom) return;
    const { clientX, clientY } = event.touches[0];
    swipe = { panel, atTop, atBottom, clientX, clientY };
  }, { passive: true });

  window.addEventListener("touchcancel", () => { swipe = null; }, { passive: true });
  window.addEventListener("touchend", (event) => {
    const start = swipe;
    swipe = null;
    if (!start || event.touches.length || event.defaultPrevented ||
        start.panel !== sections[activeSection] || isZoomed()) return;

    const touch = event.changedTouches[0];
    const dy = start.clientY - touch.clientY;
    const dx = start.clientX - touch.clientX;
    if (Math.abs(dy) < navigationThreshold || Math.abs(dy) <= Math.abs(dx)) return;
    if (dy > 0 ? !start.atBottom : !start.atTop) return;
    if (canScrollWithin(start.panel, dy)) return;
    goToSection(activeSection + Math.sign(dy));
  }, { passive: true });
  root.classList.add("section-swipes");

  let welcomeEntrance;
  function animateWelcome() {
    if (!animationsOn() || !window.gsap) return;
    if (welcomeEntrance) welcomeEntrance.kill();
    welcomeEntrance = window.gsap.fromTo(
      "#welcome .welcome-intro, #welcome .menu-directory, #welcome .main-menu li, #welcome .menu-footer",
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, clearProps: "opacity,transform", ease: "power2.out" }
    );
  }
  document.addEventListener("section-revealed", event => {
    if (event.detail === "welcome") animateWelcome();
  });
  document.addEventListener("portfolio-ready", () => {
    if (location.hash === "#welcome") animateWelcome();
  });

  let archiveEntrance;
  function animateArchive() {
    if (!animationsOn() || !window.gsap) return;
    if (archiveEntrance) archiveEntrance.kill();
    archiveEntrance = window.gsap.fromTo(
      "#portfolio .quest-banner, #portfolio .quest-index, #portfolio .quest-pages",
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out", clearProps: "opacity,transform" }
    );
  }
  document.addEventListener("section-revealed", event => {
    if (event.detail === "portfolio") animateArchive();
  });
  document.addEventListener("portfolio-ready", () => {
    if (location.hash === "#portfolio") animateArchive();
  });

  let contactEntrance;
  function animateContact() {
    if (!animationsOn() || !window.gsap) return;
    if (contactEntrance) contactEntrance.kill();
    contactEntrance = window.gsap.fromTo(
      "#contact .contact-intro, #contact .contact-terminal, #contact .contact-outro",
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out", clearProps: "opacity,transform" }
    );
  }
  document.addEventListener("section-revealed", event => {
    if (event.detail === "contact") animateContact();
  });
  document.addEventListener("portfolio-ready", () => {
    if (location.hash === "#contact") animateContact();
  });

  let codexEntrance;
  function animateCodex() {
    if (!animationsOn() || !window.gsap) return;
    if (codexEntrance) codexEntrance.kill();
    const codex = document.querySelector("#what-i-love");
    const entry = [...codex.querySelectorAll(".codex-entry")]
      .find(panel => getComputedStyle(panel).display !== "none");
    const elements = [
      codex.querySelector("h1, h2"),
      codex.querySelector(".codex-navigation"),
      entry,
      codex.querySelector(":scope > p")
    ].filter(Boolean);
    window.gsap.killTweensOf(elements);
    codexEntrance = window.gsap.fromTo(
      elements,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out", clearProps: "opacity,transform" }
    );
  }
  document.addEventListener("section-revealed", event => {
    if (event.detail === "what-i-love") animateCodex();
  });
  document.addEventListener("portfolio-ready", () => {
    if (location.hash === "#what-i-love" || location.hash.startsWith("#love-")) animateCodex();
  });
})();
