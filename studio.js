let heroRun = 0;
function heroReplay() {
  const run = ++heroRun,
    el = $("heroStage");
  el.classList.remove("playing");
  void el.offsetWidth;
  el.classList.add("playing");
  const end = 84620,
    start = performance.now();
  function tick(now) {
    if (run !== heroRun) return;
    let t =
      document.documentElement.classList.contains("motion-off") ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : Math.min((now - start) / 850, 1);
    $("heroValue").textContent =
      "$" + Math.round(end * (1 - (1 - t) ** 3)).toLocaleString("en-US");
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
(() => {
  const stage = document.getElementById("heroStage"),
    source = document.getElementById("studioSource"),
    snippet = document.getElementById("studioSnippet"),
    label = document.getElementById("heroModeLabel");
  const modeButtons = [...document.querySelectorAll("[data-hero-mode]")];
  const preview = document.getElementById("studioPreview"),
    code = document.getElementById("studioCode");
  const snippets = {
    entrance: {
      label: "Dashboard entrance",
      time: "700 ms",
      css: ".bar {\n  transform-origin: bottom;\n  animation: rise 700ms both;\n  animation-delay: var(--delay, 0ms);\n}\n\n@keyframes rise {\n  from { transform: scaleY(0); }\n  to { transform: scaleY(1); }\n}",
    },
    focus: {
      label: "Highlight selection",
      time: "700 ms",
      css: '.bar { transition: opacity 350ms; }\n\n.chart[data-focus="true"] .bar {\n  opacity: .42;\n}\n\n.chart[data-focus="true"] .bar.active {\n  opacity: 1;\n  background: #FF513D;\n}',
    },
    trend: {
      label: "Trace a trend",
      time: "900 ms",
      css: ".trend-path {\n  stroke-dasharray: 1;\n  animation: trace 900ms ease-out both;\n}\n\n@keyframes trace {\n  from { stroke-dashoffset: 1; }\n  to { stroke-dashoffset: 0; }\n}",
    },
  };
  let current = "entrance",
    isCode = false;
  function setMode(mode) {
    current = mode;
    stage.dataset.mode = mode;
    modeButtons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.heroMode === mode)),
    );
    const x = snippets[mode];
    label.innerHTML = x.label + " <small> / " + x.time + "</small>";
    snippet.textContent =
      x.css +
      "\n\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; }\n}";
    if (!isCode) heroReplay();
  }
  function view(showCode) {
    isCode = showCode;
    stage.hidden = showCode;
    source.hidden = !showCode;
    preview.setAttribute("aria-pressed", String(!showCode));
    code.setAttribute("aria-pressed", String(showCode));
    document.getElementById("replayHero").hidden = showCode;
    if (!showCode) heroReplay();
  }
  modeButtons.forEach((b) =>
    b.addEventListener("click", () => setMode(b.dataset.heroMode)),
  );
  preview.addEventListener("click", () => view(false));
  code.addEventListener("click", () => view(true));
  document.getElementById("studioCopy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(snippet.textContent);
      toast("Sample CSS copied");
    } catch {
      const r = document.createRange();
      r.selectNodeContents(snippet);
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      toast("Source selected — copy manually");
    }
  });
  setMode("entrance");
})();
