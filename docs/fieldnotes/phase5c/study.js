/* global window, document, sessionStorage, requestAnimationFrame, cancelAnimationFrame */
(() => {
  const hero = document.querySelector(".hero");
  const button = document.querySelector(".replay");
  const status = document.querySelector(".intro-status");
  if (!hero || !button || !window.Element.prototype.animate) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = window.matchMedia("(min-width: 701px) and (hover: hover) and (pointer: fine)");
  const key = `phase5c:${document.body.dataset.concept}:seen`;
  let animations = [];
  let finishTimer = 0;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  let visible = true;
  const ease = "cubic-bezier(.22,1,.36,1)";
  const stop = () => {
    window.clearTimeout(finishTimer);
    animations.forEach(animation => animation.cancel());
    animations = [];
    hero.dataset.state = "settled";
  };
  const animate = (element, frames, duration, delay = 0, easing = ease) => {
    animations.push(element.animate(frames, { duration, delay, easing, fill: "both" }));
  };
  const play = () => {
    stop();
    resetDepth();
    pointerX = 0;
    pointerY = 0;
    try { sessionStorage.setItem(key, "yes"); } catch { /* in-memory page still works */ }
    if (reduced.matches) {
      status.textContent = "Static identity shown. Reduced motion is enabled.";
      return;
    }
    hero.dataset.state = "playing";
    status.textContent = "Introduction playing.";
    hero.querySelectorAll(".fragment-settle, .film-strip").forEach((el, i) => {
      const rotation = window.getComputedStyle(el).transform;
      const distance = desktop.matches ? 38 : 14;
      animate(el, [{ transform: `${rotation} translate(${i % 2 ? distance : -distance}px,${distance / 2}px) rotate(${i % 2 ? 3 : -3}deg)`, opacity: .35 }, { transform: rotation, opacity: 1 }], 1100, i * 70);
    });
    animate(hero.querySelector(".exposure"), [{ opacity: 0 }, { opacity: .48, offset: .3 }, { opacity: 0 }], 900, 0, "ease-in-out");
    hero.querySelectorAll(".glyph").forEach((el, i) => {
      animate(el, [{ transform: `translateY(${desktop.matches ? 30 : 14}px) scale(1.035)`, opacity: 0 }, { transform: "none", opacity: 1 }], 640, 300 + i * 40);
    });
    hero.querySelectorAll(".world").forEach((el, i) => {
      animate(el, [{ opacity: 0 }, { opacity: 1, offset: .14 }, { opacity: 1, offset: .66 }, { opacity: 0 }], 1700, 620 + i * 12, "ease-in-out");
      animate(el.querySelector("image"), [{ transform: "translateX(-13px) scale(1.06)" }, { transform: "translateX(9px) scale(1.02)" }], 1700, 620 + i * 12, "linear");
    });
    animate(hero.querySelector(".tagline"), [{ opacity: .12, transform: "translateY(9px)" }, { opacity: 1, transform: "none" }], 580, 2100);
    animate(hero.querySelector(".practice"), [{ opacity: .25 }, { opacity: 1 }], 500, 2200);
    animate(hero.querySelector(".light-sweep"), [{ opacity: 0, transform: "translateX(-15%)" }, { opacity: .6, transform: "translateX(0)", offset: .5 }, { opacity: 0, transform: "translateX(15%)" }], 650, 2100);
    // A single bounded timer restores the exact static CSS state on every layer.
    finishTimer = window.setTimeout(() => { stop(); status.textContent = "Introduction complete."; }, 2800);
  };
  const updateDepth = () => {
    frame = 0;
    if (!desktop.matches || reduced.matches || !visible || document.hidden) return;
    const bounds = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -bounds.top / bounds.height));
    hero.style.setProperty("--px", `${pointerX}px`);
    hero.style.setProperty("--py", `${pointerY}px`);
    hero.style.setProperty("--title-scroll", `${progress * 25}px`);
    hero.style.setProperty("--title-scale", String(1 - progress * .035));
    hero.querySelectorAll(".fragment").forEach(el => el.style.setProperty("--scroll-shift", `${progress * Number(el.dataset.shift) * 34}px`));
  };
  const schedule = () => { if (!frame && visible && desktop.matches && !reduced.matches) frame = requestAnimationFrame(updateDepth); };
  const pointer = event => {
    if (event.pointerType !== "mouse") return;
    pointerX = (event.clientX / window.innerWidth - .5) * 14;
    pointerY = (event.clientY / window.innerHeight - .5) * 10;
    schedule();
  };
  const resetPointer = () => { pointerX = 0; pointerY = 0; schedule(); };
  const resetDepth = () => {
    cancelAnimationFrame(frame); frame = 0;
    ["--px", "--py", "--title-scroll", "--title-scale"].forEach(prop => hero.style.removeProperty(prop));
    hero.querySelectorAll(".fragment").forEach(el => el.style.removeProperty("--scroll-shift"));
  };
  const preference = () => { stop(); resetDepth(); status.textContent = reduced.matches ? "Reduced motion: static identity." : "Static identity. Replay is available."; };
  const visibility = () => { if (document.hidden) { stop(); resetDepth(); } };
  const observer = "IntersectionObserver" in window ? new window.IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (!visible) { stop(); resetDepth(); } else schedule();
  }) : null;
  observer?.observe(hero);
  button.hidden = false;
  button.addEventListener("click", play);
  hero.addEventListener("pointermove", pointer, { passive: true });
  hero.addEventListener("pointerleave", resetPointer);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  reduced.addEventListener("change", preference);
  desktop.addEventListener("change", preference);
  document.addEventListener("visibilitychange", visibility);
  window.addEventListener("pagehide", event => {
    stop(); resetDepth(); observer?.disconnect();
    if (event.persisted) return;
    button.removeEventListener("click", play);
    hero.removeEventListener("pointermove", pointer);
    hero.removeEventListener("pointerleave", resetPointer);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    reduced.removeEventListener("change", preference);
    desktop.removeEventListener("change", preference);
    document.removeEventListener("visibilitychange", visibility);
  });
  // A BFCache return preserves listeners and scroll position, but never replays.
  window.addEventListener("pageshow", event => { if (event.persisted) { observer?.observe(hero); schedule(); } });
  let seen = false;
  try { seen = sessionStorage.getItem(key) === "yes"; } catch { /* storage-disabled fallback */ }
  if (!seen) play(); else { hero.dataset.state = "settled"; status.textContent = "Identity already introduced this session. Replay is available."; }
})();
