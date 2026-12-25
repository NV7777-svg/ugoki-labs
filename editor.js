(() => {
  const el = (id) => document.getElementById(id);
  const form = el("labForm"),
    effect = el("labEffect"),
    duration = el("labDuration"),
    easing = el("labEasing"),
    color = el("labColor"),
    values = el("labValues");
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const defaults = [8, 12, 9, 14, 11, 16, 14];
  let last = defaults.slice(),
    snippet = "",
    timer;
  const labels = {
    rise: "Staggered entrance: the bars arrive in sequence; their final heights never change.",
    focus:
      "Peak highlight: the highest value is emphasized without hiding the other days.",
    trend: "Line reveal: the same values and scale are drawn in order.",
  };
  function parseValues() {
    const parts = values.value.split(",").map((v) => v.trim());
    const parsed = parts.map(Number);
    if (
      parts.length !== 7 ||
      parts.some((v) => !v) ||
      parsed.some((v) => !Number.isFinite(v) || v < 0 || v > 100000) ||
      !parsed.some((v) => v > 0)
    ) {
      el("labError").textContent =
        "Enter seven nonnegative numbers (0–100,000), at least one above zero.";
      values.setAttribute("aria-invalid", "true");
      el("labCopy").disabled = true;
      el("labDownload").disabled = true;
      return false;
    }
    values.removeAttribute("aria-invalid");
    el("labError").textContent = "";
    el("labCopy").disabled = false;
    el("labDownload").disabled = false;
    last = parsed;
    return true;
  }
  function renderDocument(animated, motionAllowed = true) {
    const mode = effect.value,
      ms = Number(duration.value),
      ease = easing.value,
      accent = color.value;
    const peak = Math.max(...last),
      max = Math.max(
        1,
        Math.ceil((peak * 1.12) / Math.pow(10, Math.floor(Math.log10(peak)))) *
          Math.pow(10, Math.floor(Math.log10(peak))),
      );
    const x = (i) => 54 + i * 43,
      y = (v) => 190 - (v / max) * 144;
    const curves = last.map((v, i) => x(i) + "," + y(v)).join(" ");
    const grids = [0, 0.5, 1]
      .map(
        (f) =>
          '<line x1="32" x2="337" y1="' +
          y(max * f) +
          '" y2="' +
          y(max * f) +
          '" stroke="#d9d6cf"/><text x="28" y="' +
          (y(max * f) + 4) +
          '" text-anchor="end">' +
          Number((max * f).toPrecision(3)) +
          "</text>",
      )
      .join("");
    const points = last
      .map(
        (v, i) =>
          '<circle cx="' +
          x(i) +
          '" cy="' +
          y(v) +
          '" r="3.2" class="point" style="--delay:' +
          i * 45 +
          'ms"/>',
      )
      .join("");
    const series =
      mode === "trend"
        ? '<polyline class="trace" points="' +
          curves +
          '" pathLength="1" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
          points
        : last
            .map(
              (v, i) =>
                '<rect class="bar ' +
                (v === peak ? "peak" : "") +
                '" x="' +
                (x(i) - 13) +
                '" y="' +
                y(v) +
                '" width="26" height="' +
                Math.max(0, 190 - y(v)) +
                '" rx="1" style="--delay:' +
                i * 45 +
                'ms"/>',
            )
            .join("");
    const horizontal = days
      .map(
        (d, i) =>
          '<text x="' +
          x(i) +
          '" y="209" text-anchor="middle">' +
          d +
          "</text>",
      )
      .join("");
    const rules =
      animated && motionAllowed
        ? mode === "rise"
          ? ".bar{fill:var(--accent);animation:rise var(--duration) var(--easing) both;animation-delay:var(--delay)}"
          : mode === "focus"
            ? ".bar:not(.peak){animation:dim var(--duration) var(--easing) both}.peak{fill:var(--accent);animation:highlight var(--duration) var(--easing) both}"
            : ".trace{stroke:var(--accent);stroke-dasharray:1;animation:trace var(--duration) var(--easing) both}.point{fill:var(--accent);animation:appear 300ms ease-out both;animation-delay:var(--duration)}"
        : animated && mode === "rise"
          ? ".bar{fill:var(--accent)}"
          : animated && mode === "focus"
            ? ".bar:not(.peak){opacity:.52}.peak{fill:var(--accent)}"
            : animated && mode === "trend"
              ? ".trace{stroke:var(--accent)}.point{fill:var(--accent)}"
              : "";
    return (
      '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<style>\n:root{--accent:' +
      accent +
      ";--duration:" +
      ms +
      "ms;--easing:" +
      ease +
      "}\n*{box-sizing:border-box}body{margin:0;padding:10px;font-family:Arial,sans-serif;color:#111317;background:white}header{font-size:14px;color:#505965;display:flex;justify-content:space-between;gap:4px}strong{color:#111317;font-size:16px}svg{width:100%;height:auto;display:block;max-height:calc(100vh - 48px)}text{font-size:14px;fill:#505965}.bar{fill:#5b6470;transform-box:fill-box;transform-origin:center bottom}.trace{stroke:#5b6470}.point{fill:#5b6470}\n" +
      rules +
      "\n@keyframes rise{from{transform:scaleY(0)}to{transform:scaleY(1)}}\n@keyframes dim{from{opacity:1}to{opacity:.52}}\n@keyframes highlight{from{fill:#5b6470}to{fill:var(--accent)}}\n@keyframes trace{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\n@keyframes appear{from{opacity:0}to{opacity:1}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important}.bar:not(.peak){opacity:1}.trace{stroke-dasharray:none}}\n</style></head><body>\n<header><span>Weekly sample</span><strong>" +
      last
        .reduce((a, b) => a + b, 0)
        .toLocaleString("en-US", { maximumFractionDigits: 2 }) +
      '</strong></header>\n<svg viewBox="0 0 350 220" role="img" aria-label="Sample chart, Monday through Sunday: ' +
      last.join(", ") +
      '">\n' +
      grids +
      "\n" +
      series +
      "\n" +
      horizontal +
      "\n</svg></body></html>"
    );
  }
  function update() {
    el("labTime").textContent = duration.value + " ms";
    el("labHex").textContent = color.value.toUpperCase();
    if (!parseValues()) return;
    syncURL();
    const motionAllowed =
      !document.documentElement.classList.contains("motion-off") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el("labStatic").srcdoc = renderDocument(false);
    el("labMotion").srcdoc = renderDocument(true, motionAllowed);
    snippet = renderDocument(true);
    el("labCode").textContent = snippet;
    el("labComparison").textContent = labels[effect.value];
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearTimeout(timer);
    update();
    if (innerWidth <= 720 && parseValues()) {
      document
        .querySelector(".lab-preview")
        .scrollIntoView({
          behavior:
            document.documentElement.classList.contains("motion-off") ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          block: "start",
        });
    }
  });
  form.addEventListener("input", () => {
    parseValues();
    el("labTime").textContent = duration.value + " ms";
    el("labHex").textContent = color.value.toUpperCase();
    clearTimeout(timer);
    timer = setTimeout(update, 300);
  });
  document.querySelectorAll("[data-color]").forEach((btn) =>
    btn.addEventListener("click", () => {
      color.value = btn.dataset.color;
      form.dispatchEvent(new Event("input"));
    }),
  );
  el("labReset").addEventListener("click", () => {
    form.reset();
    toggle(true);
  });
  el("labCopy").addEventListener("click", async () => {
    if (!parseValues()) return;
    update();
    try {
      await navigator.clipboard.writeText(snippet);
      toast("Copied");
    } catch {
      el("labCode").closest("details").open = true;
      const r = document.createRange();
      r.selectNodeContents(el("labCode"));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      toast("Source selected — copy manually");
    }
  });
  el("labDownload").addEventListener("click", () => {
    if (!parseValues()) return;
    update();
    downloadHtml(snippet, "ugoki-" + effect.value + ".html");
  });
  new MutationObserver(update).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.(
    "change",
    update,
  );
  function syncURL() {
    const u = new URL(location.href);
    u.search = new URLSearchParams({
      motion: effect.value,
      speed: duration.value,
      easing: easing.selectedIndex,
      color: color.value.slice(1),
      values: values.value,
      view: el("labMotion").hidden ? "static" : "animated",
    });
    history.replaceState(null, "", u);
  }
  function toggle(animate) {
    el("labMotion").hidden = !animate;
    el("labStatic").hidden = animate;
    el("animated").setAttribute("aria-pressed", animate);
    el("still").setAttribute("aria-pressed", !animate);
    update();
  }
  if ([...effect.options].some((o) => o.value === params.get("motion")))
    effect.value = params.get("motion");
  if (params.has("speed")) duration.value = params.get("speed");
  if (/^[0-9a-f]{6}$/i.test(params.get("color")))
    color.value = "#" + params.get("color");
  if (params.has("values")) values.value = params.get("values").slice(0, 128);
  if (easing.options[Number(params.get("easing"))])
    easing.selectedIndex = Number(params.get("easing"));
  el("animated").onclick = () => toggle(true);
  el("still").onclick = () => toggle(false);
  el("share").onclick = () => {
    if (parseValues()) {
      syncURL();
      shareLink(location.href, "UGOKI Labs Playground");
    }
  };
  if (!parseValues()) values.value = values.defaultValue;
  toggle(params.get("view") !== "static");
})();
