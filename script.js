(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let lastDrop = 0;

  document.addEventListener("pointerdown", (event) => {
    if (reduceMotion.matches || event.button !== 0) return;

    const now = performance.now();
    if (now - lastDrop < 90) return;
    lastDrop = now;

    const drop = document.createElement("span");
    drop.className = "ink-drop";
    drop.setAttribute("aria-hidden", "true");
    drop.style.setProperty("--x", `${event.clientX}px`);
    drop.style.setProperty("--y", `${event.clientY}px`);
    drop.addEventListener("animationend", () => drop.remove(), { once: true });

    document.body.appendChild(drop);
  });
})();
