/* Each Codex topic has its own image count and mix of cover sizes. */
(() => {
  "use strict";
  const slideTime = 4000;
  document.querySelectorAll(".codex-carousel").forEach(carousel => {
    const track = carousel.querySelector(".codex-carousel-track");
    const group = carousel.querySelector(".codex-carousel-group");
    const images = [...group.querySelectorAll("img")];
    const duration = images.length * slideTime;
    let animation;
    let visible = false;
    let hovered = false;

    function copyGroup() {
      const duplicate = group.cloneNode(true);
      duplicate.setAttribute("aria-hidden", "true");
      duplicate.querySelectorAll("img").forEach(image => { image.alt = ""; });
      return duplicate;
    }

    function update() {
      if (!animation) return;
      if (visible && !document.hidden && !hovered && !carousel.matches(":focus-within")) animation.play();
      else animation.pause();
    }

    // Center each original, hold for 3.2s, then slide for 0.8s. End on the next
    // group's first cover so the loop is seamless even with mixed image widths.
    function layout() {
      if (!carousel.classList.contains("is-enhanced") || !group.offsetWidth) return;
      const width = group.getBoundingClientRect().width;
      const frames = images.flatMap((image, i) => {
        const center = width + image.offsetLeft + image.offsetWidth / 2;
        const transform = "translateX(-" + center + "px)";
        return [
          { transform, offset: i / images.length },
          { transform, offset: (i + 0.8) / images.length, easing: "ease-in-out" }
        ];
      });
      frames.push({ transform: "translateX(-" + (2 * width + images[0].offsetWidth / 2) + "px)", offset: 1 });
      if (animation) animation.effect.setKeyframes(frames);
      else animation = track.animate(frames, { duration, iterations: Infinity });
      update();
    }

    function syncMotion() {
      const animate = document.documentElement.dataset.motion !== "off" && images.length > 1 && !!track.animate;
      animation?.cancel();
      animation = null;
      carousel.classList.toggle("is-enhanced", animate);
      track.replaceChildren(group);
      if (animate) {
        carousel.scrollLeft = 0;
        track.prepend(copyGroup());
        track.append(copyGroup());
        layout();
      }
    }

    function step(direction) {
      if (!animation) return;
      const index = Math.floor(animation.currentTime / slideTime);
      animation.currentTime = ((index + direction + images.length) % images.length) * slideTime;
    }
    carousel.addEventListener("keydown", event => {
      if (!animation || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    });
    let touchStart;
    carousel.addEventListener("pointerdown", event => {
      if (event.isPrimary && event.pointerType === "touch") touchStart = event.clientX;
    });
    carousel.addEventListener("pointerup", event => {
      if (touchStart == null || event.pointerType !== "touch") return;
      const distance = event.clientX - touchStart;
      touchStart = null;
      if (Math.abs(distance) > 30) step(distance < 0 ? 1 : -1);
    });
    carousel.addEventListener("pointercancel", () => { touchStart = null; });
    carousel.addEventListener("pointerenter", event => { hovered = event.pointerType === "mouse"; update(); });
    carousel.addEventListener("pointerleave", () => { hovered = false; update(); });
    carousel.addEventListener("focus", update);
    carousel.addEventListener("blur", update);
    document.addEventListener("portfolio-motion-change", syncMotion);
    document.addEventListener("visibilitychange", update);
    if ("ResizeObserver" in window) new ResizeObserver(layout).observe(group);
    else window.addEventListener("resize", layout);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        // Load this topic on first view so far-away slides are ready when they move in.
        if (visible) images.forEach(image => { image.loading = "eager"; });
        update();
      }).observe(carousel);
    } else visible = true;
    syncMotion();
  });
})();
