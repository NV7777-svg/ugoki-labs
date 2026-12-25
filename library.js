(() => {
  const {
    P,
    grid,
    dialog,
    details,
    play,
    markup,
    cards,
    stop,
    reduced,
    R,
    V,
    $p,
  } = window.libraryRegistry;
  let cssText = "";
  fetch("/ugoki-labs/patterns.css")
    .then((r) => {
      if (!r.ok) throw Error();
      return r.text();
    })
    .then((t) => {
      cssText = t;
      if (dialog.open && configured)
        $p("patSource").textContent = source(configured);
    })
    .catch(() => {});
  function source(p) {
    const style =
      ((cssText.match(/\.pat\{[\s\S]*?(?=#patternDialog)/) || [""])[0] ||
        cssText) +
      (p.ppt
        ? (cssText.match(
            /\.pat \.ppt-svg\{[\s\S]*?(?=@media\(max-width:720px\))/,
          ) || [""])[0]
        : "");
    const rules =
      p.style.replace(/\.playing/g, ".pat.playing") +
      (p.configured
        ? " .pat{--accent:" +
          p.accent +
          ";--ease:" +
          p.ease +
          "}.pat .ppt-accent{fill:" +
          p.accent +
          "}"
        : "");
    return (
      '<!doctype html>\n<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      p.name +
      " — UGOKI Labs</title><style>body{background:#191c21;color:#f5f2ed;font-family:Arial,sans-serif;padding:24px;margin:0}.pat{max-width:460px;margin:24px auto}button{padding:12px;display:block;margin:auto}" +
      (p.configured ? style.replace(/#ff513d/gi, p.accent) : style) +
      "\n" +
      rules +
      '\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style><body><h1 style="text-align:center;font-size:18px">' +
      p.name +
      "</h1>" +
      markup(p) +
      '<button onclick="replay()">Replay</button><p style="text-align:center;font-size:14px">Fictional data · Browser example · Sample values only</p><script>function replay(){const node=document.querySelector(".pat");let id=String(performance.now());node.dataset.run=id;node.classList.remove("playing");void node.offsetWidth;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)node.classList.add("playing");node.querySelectorAll("[data-count]").forEach(n=>{let a=+n.dataset.from,b=+n.dataset.count,s=n.dataset.suffix||"",start=performance.now();function tick(now){if(node.dataset.run!==id)return;let t=matchMedia("(prefers-reduced-motion: reduce)").matches?1:Math.min((now-start)/' +
      p.ms +
      ",1);let k=" +
      JSON.stringify(p.ease || "cubic-bezier(.22,.75,.24,1)") +
      '==="linear"?t:' +
      JSON.stringify(p.ease || "") +
      '==="ease-in-out"?(t<.5?2*t*t:1-2*(1-t)*(1-t)):1-(1-t)**3;n.textContent=Math.round(a+(b-a)*k).toLocaleString("en-US")+s;if(t<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)})}replay();<\/script></body></html>'
    );
  }
  const playgroundEffects = {
    "staggered-bars": "rise",
    "metric-focus": "focus",
    "line-reveal": "trend",
  };
  let active,
    configured,
    show = "motion",
    settings,
    configTimer;
  const editorStyle = document.createElement("style");
  document.head.append(editorStyle);
  const collectionMap = [
    {
      id: "executive",
      title: "Executive reporting",
      ids: [
        "value-shift",
        "synchronized-ring",
        "event-progress",
        "exception-cue",
        "metric-focus",
        "ppt-variance",
        "ppt-target",
        "ppt-pairs",
      ],
    },
    {
      id: "kpi",
      title: "KPI cards",
      ids: [
        "value-shift",
        "synchronized-ring",
        "direction-change",
        "share-reveal",
        "focus-sweep",
        "card-sequence",
        "soft-settle",
      ],
    },
    {
      id: "story",
      title: "Data storytelling",
      ids: [
        "bar-update",
        "staggered-bars",
        "line-reveal",
        "rank-shift",
        "segment-reveal",
        "phrase-marker",
        "ppt-heat",
        "ppt-split",
      ],
    },
    {
      id: "navigation",
      title: "Dashboard navigation",
      ids: [
        "sliding-selection",
        "calendar-reveal",
        "filter-chips",
        "action-feedback",
        "tooltip-entry",
        "ppt-drill",
      ],
    },
    {
      id: "presentation",
      title: "Presentation motion",
      ids: P.filter((p) => p.use === V).map((p) => p.id),
    },
  ];
  function configure(p) {
    let ratio = settings.speed,
      ms = Math.round(p.ms / ratio);
    let css = p.style
      .replace(
        /(\d*\.?\d+)(ms|s)\b/g,
        (_, v, u) =>
          Math.max(0, Math.round((+v * (u === "s" ? 1000 : 1)) / ratio)) + "ms",
      )
      .replaceAll("var(--ease)", settings.ease)
      .replace(
        /\bease-out\b/g,
        settings.ease === "ease-out" ? "ease-out" : settings.ease,
      )
      .replace(/#ff513d/gi, settings.color);
    let tmp = document.createElement("template");
    tmp.innerHTML = p.markup
      .replace(/#ff513d/gi, settings.color)
      .replace(
        /(--lag:\s*)(\d*\.?\d+)ms/g,
        (_, prefix, n) => prefix + Math.round(Number(n) / ratio) + "ms",
      );
    if (settings.count !== null) {
      const n = tmp.content.querySelector("[data-count]");
      if (n) {
        n.dataset.count = settings.count;
        n.dataset.from = settings.from;
        n.textContent =
          Number(settings.count).toLocaleString("en-US") +
          (n.dataset.suffix || "");
        const arc = tmp.content.querySelector(".arc");
        if (arc) {
          arc.style.setProperty("--extent", settings.count);
          css =
            css.replace("animation:pg-ring", "animation:pg-config-ring") +
            "@keyframes pg-config-ring{from{stroke-dasharray:" +
            settings.from +
            " 100}to{stroke-dasharray:" +
            settings.count +
            " 100}}";
        }
        const delta = tmp.content.querySelector(".change");
        if (delta && p.id === "value-shift") {
          const prev = settings.from,
            now = settings.count;
          delta.textContent =
            prev > 0
              ? (now >= prev ? "+" : "") +
                (((now - prev) / prev) * 100).toFixed(1) +
                "% vs prior week"
              : "Prior value is zero";
        }
      }
    }
    if (settings.values) {
      const bs = [...tmp.content.querySelectorAll(".bars-demo i")];
      const nums = settings.values;
      if (bs.length === nums.length) {
        const hi = Math.max(...nums);
        bs.forEach((b, i) => {
          b.style.setProperty("--h", nums[i] + "%");
          b.classList.toggle("hot", nums[i] === hi);
        });
        tmp.content
          .querySelector(".bars-demo")
          ?.setAttribute(
            "aria-label",
            "Sample bar heights: " + nums.join("%, ") + "%",
          );
        if (p.id === "tooltip-entry") {
          const t = tmp.content.querySelector(".tooltip");
          if (t) t.textContent = "Thu · " + nums[3] + "%";
        }
      }
    }
    const accentRules = {
      "sliding-selection":
        ".pat.configured .switch i{background:" + settings.color + "}",
      "guided-click":
        ".pat.configured .switch i{background:" + settings.color + "}",
      "close-in":
        ".pat.configured .kpi:nth-child(2){border-color:" +
        settings.color +
        "}",
      "pull-back":
        ".pat.configured .kpi:nth-child(2){border-color:" +
        settings.color +
        "}",
      "letter-reveal": ".pat.configured .letters{color:" + settings.color + "}",
      "word-transition": ".pat.configured .word{color:" + settings.color + "}",
      "phrase-marker":
        ".pat.configured .marker{box-shadow:inset 0 -.42em " +
        settings.color +
        "88}",
      "action-feedback":
        ".pat.configured .action-spinner{border-top-color:" +
        settings.color +
        "}",
      "tooltip-entry":
        ".pat.configured .tooltip{border-color:" + settings.color + "}",
      "panel-reveal":
        ".pat.configured .panel{border-left-color:" + settings.color + "}",
      "exception-cue":
        ".pat.configured .row.late{border-color:" + settings.color + "}",
      "direction-change":
        ".pat.configured .arrow{color:" + settings.color + "}",
      "card-sequence":
        ".pat.configured .kpi:first-child{border-color:" + settings.color + "}",
      "story-opening":
        ".pat.configured .present-claim{color:" + settings.color + "}",
      "filter-chips":
        ".pat.configured .chip:first-child{border-color:" +
        settings.color +
        "}",
    };
    css += accentRules[p.id] || "";
    return {
      ...p,
      ms,
      style: css,
      markup: tmp.innerHTML,
      accent: settings.color,
      ease: settings.ease,
      configured: true,
    };
  }
  function updateConfig(replay = true) {
    if (!active) return;
    configured = configure(active);
    editorStyle.textContent =
      configured.style.replace(
        /\.playing/g,
        "#patternDialog .pat.configured.playing",
      ) +
      "#patternDialog .pat.configured{--accent:" +
      configured.accent +
      ";--ease:" +
      configured.ease +
      "}#patternDialog .pat.configured .ppt-accent{fill:" +
      configured.accent +
      "}#patternDialog .pat.configured .marker{box-shadow:inset 0 -.42em " +
      configured.accent +
      "88}";
    const viz = $p("configVisual"),
      code = $p("patSource");
    code.textContent = source(configured);
    $p("speedOut").textContent =
      settings.speed.toFixed(2) + "× / " + configured.ms + "ms";
    $p("colorOut").textContent = settings.color.toUpperCase();
    viz.classList.toggle("compare", show === "compare");
    viz.hidden = show === "source";
    code.parentElement.hidden = show !== "source";
    $p("patReplay").hidden = show === "source";
    const playground = $p("patPlayground");
    if (playground) {
      const query = new URLSearchParams({
        motion: playgroundEffects[active.id],
        speed: Math.min(1600, Math.max(200, Math.round(configured.ms / 50) * 50)),
        color: settings.color.slice(1),
        easing: $p("configEase").selectedIndex,
      });
      playground.href = "/ugoki-labs/playground/?" + query;
    }
    if (show === "source") return;
    if (show === "dashboard") {
      viz.innerHTML =
        '<div class="report-context"><header><div><small>DEMO / 01</small><strong>Weekly business review</strong></div><span>Fictional data</span></header><div class="context-kpis"><div><small>Report period</small><b>Last 7 days</b></div><div><small>View</small><b>All regions</b></div><div><small>Mode</small><b>Preview</b></div></div><div class="context-feature"><small>Selected study / ' +
        active.name +
        '</small><div class="pattern-frame">' +
        markup(configured) +
        '</div></div><div class="context-foot"><span>Context only · no live dataset</span><span>HTML export contains selected study only</span></div></div>';
      if (replay && !(smallScreen.matches && dialog.dataset.panel === "settings")) play(viz.querySelector(".pat"), configured);
      return;
    }
    viz.innerHTML =
      show === "compare"
        ? '<div class="config-pane config-static"><small>Before / without motion</small><div class="pattern-frame">' +
          markup(configured) +
          '</div></div><div class="config-pane"><small>After / configured motion</small><div class="pattern-frame">' +
          markup(configured) +
          "</div></div>"
        : '<div class="pattern-frame">' + markup(configured) + "</div>";
    if (replay && !(smallScreen.matches && dialog.dataset.panel === "settings")) {
      const nodes = viz.querySelectorAll(".pat");
      play(nodes[nodes.length - 1], configured);
    }
  }
  collectionMap.push({
    id: "powerpoint",
    title: "PowerPoint keyframes",
    ids: P.filter((p) => p.ppt).map((p) => p.id),
  });
  const keys = ["type", "use", "status", "collection", "q"];
  const choices = {
    type: [...new Set(P.map((p) => p.cat))],
    use: [R, V],
    status: ["Browser ready", ...new Set(P.map(p=>p.qa))],
    collection: collectionMap.map((c) => c.id),
  };
  for (const [key, list] of Object.entries(choices))
    for (const item of list)
      $(key).add(
        new Option(
          collectionMap.find((c) => c.id === item)?.title || item,
          item,
        ),
      );
  keys.forEach((k) => {
    $(k).value = params.get(k) || "";
    $(k).oninput = render;
  });
  const filterLabels = { type: "Type", use: "Use", status: "Status", collection: "Collection", q: "Search" };
  const chipGroup = $("activeFilters");

  function render() {
    const u = new URL(location.href);
    keys.forEach((k) =>
      $(k).value ? u.searchParams.set(k, $(k).value) : u.searchParams.delete(k),
    );
    history.replaceState(null, "", u);
    const [type, use, status, c, q] = keys.map((k) => $(k).value);
    const chosen = collectionMap.find((x) => x.id === c);
    const items = P.filter(
      (p) =>
        (!type || p.cat === type) &&
        (!use || p.use === use) &&
        (!status || status === "Browser ready" || p.qa === status) &&
        (!chosen || chosen.ids.includes(p.id)) &&
        [p.name, p.desc, p.cat, p.use]
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    );
    const activeKeys = keys.filter((key) => $(key).value);
    const filterCount = activeKeys.filter((key) => key !== "q").length;
    $("filters").textContent = filterCount ? "Filters (" + filterCount + ")" : "Filters";
    chipGroup.replaceChildren();
    for (const key of activeKeys) {
      const field = $(key);
      const value = field.selectedOptions?.[0]?.text || field.value;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = filterLabels[key] + ": " + value + " ×";
      chip.setAttribute("aria-label", "Remove " + filterLabels[key] + " filter: " + value);
      chip.onclick = () => {
        const index = [...chipGroup.children].indexOf(chip);
        field.value = "";
        render();
        (chipGroup.children[index] || chipGroup.lastElementChild || $("q")).focus();
      };
      chipGroup.append(chip);
    }
    chipGroup.hidden = !activeKeys.length;
    $("count").textContent = items.length + " of " + P.length + " studies";
    $("empty").hidden = !!items.length;
    cards(items);
  }
  $("clear").onclick = $("reset").onclick = () => {
    keys.forEach((k) => ($(k).value = ""));
    render();
    if (!$("drawer").open) $("q").focus();
  };
  $("filters").onclick = () => {
    $("drawer").append($("options"));
    $("drawer").showModal();
  };
  $("drawer").onclose = () => $("side").append($("options"));
  matchMedia("(max-width:740px)").onchange = () => $("drawer").close();
  function setPatternUrl(id) {
    const u = new URL(location.href);
    u.searchParams.delete("pattern");
    if (id) u.searchParams.set("study", id);
    else u.searchParams.delete("study");
    history.replaceState(history.state, "", u);
  }
  function verificationLabel(p) {
    if (p.use === V) return p.qa;
    return p.qa.includes("Partial")
      ? "Power BI Desktop: partial motion"
      : "Power BI Desktop: motion verified";
  }
  function verificationDetails(p) {
    if (p.ppt) return "Morph playback verified in PowerPoint 16.0.20430. Fade fallback remains untested.";
    if (p.use === V) return "Browser walkthrough. No Power BI verification recorded.";
    return "Tested in Power BI Desktop 2.157.879.0 with HTML Content Secure 2.0.0.0. Service, Power BI Mobile, and export remain untested.";
  }
  const smallScreen = matchMedia("(max-width:740px)");
  function selectView(view, replay) {
    show = view;
    details.querySelectorAll("[data-config-view]").forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.configView === view)),
    );
    updateConfig(replay);
  }
  function selectPanel(panel) {
    dialog.dataset.panel = panel;
    details.querySelectorAll("[data-panel]").forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.panel === panel)),
    );
  }
  function open(p) {
    active = p;
    show = "motion";
    dialog.dataset.panel = "preview";
    const mark = document.createElement("template");
    mark.innerHTML = p.markup;
    const cnt = mark.content.querySelector("[data-count]"),
      bars = [...mark.content.querySelectorAll(".bars-demo i")];
    settings = {
      speed: 1,
      ease: "cubic-bezier(.22,.75,.24,1)",
      color: "#ff513d",
      count: cnt ? Number(cnt.dataset.count) : null,
      from: cnt ? Number(cnt.dataset.from) : null,
      values: bars.length
        ? bars.map((b) => parseFloat(b.style.getPropertyValue("--h")))
        : null,
    };
    const rangeMax = cnt?.dataset.suffix === "%" ? 100 : 1000000;
    details.innerHTML =
      '<div class="config-head"><div><p class="eyebrow">' +
      p.cat +
      " / " +
      p.use +
      (p.ppt ? " / PowerPoint" : "") +
      '</p><h2 id="patternTitle">' +
      p.name +
      "</h2><p>" +
      p.desc +
      '</p></div></div><details class="study-verification"><summary>' +
      verificationLabel(p) +
      '</summary><p>' + verificationDetails(p) +
      '</p></details><div class="study-panels" role="group" aria-label="Study panel"><button data-panel="preview" aria-pressed="true">Preview</button><button data-panel="settings" aria-pressed="false">Settings</button><button data-panel="code" aria-pressed="false">Code</button></div><div class="config-layout"><div class="config-preview"><div class="config-tabs" role="group" aria-label="Study view"><button data-config-view="motion" aria-pressed="true">Motion preview</button><button data-config-view="dashboard" aria-pressed="false">In report</button><button data-config-view="compare" aria-pressed="false">Before &amp; after</button><button data-config-view="source" aria-pressed="false">Source code</button></div><div id="configVisual" class="config-visual"></div><pre class="config-codeview" hidden><code id="patSource"></code></pre><div class="config-bottom"><span id="configPreviewNote">Identical sample data, controlled playback</span><button class="outline" id="patReplay">Replay animation</button></div></div><div class="config-controls"><h3>Customize motion</h3><label for="configSpeed">Speed <output id="speedOut"></output></label><input id="configSpeed" type="range" min=".5" max="2" step=".05" value="1"><label for="configEase">Easing</label><select id="configEase"><option value="cubic-bezier(.22,.75,.24,1)">UGOKI smooth</option><option value="ease-out">Ease out</option><option value="ease-in-out">Ease in-out</option><option value="linear">Linear</option></select><label for="configColor">Accent <output id="colorOut"></output></label><div class="config-color"><input id="configColor" type="color" value="#ff513d"><button data-config-color="#ff513d" aria-label="Vermilion" aria-pressed="true" style="--swatch:#ff513d"></button><button data-config-color="#267969" aria-label="Jade" aria-pressed="false" style="--swatch:#267969"></button><button data-config-color="#5777c4" aria-label="Indigo" aria-pressed="false" style="--swatch:#5777c4"></button></div>' +
      (cnt
        ? '<div class="config-numrow"><div><label for="sampleStart">Start value</label><input id="sampleStart" type="number" required step="1" aria-describedby="configCountHint" min="0" max="' +
          rangeMax +
          '" value="' +
          settings.from +
          '"></div><div><label for="sampleEnd">End value</label><input id="sampleEnd" type="number" required step="1" aria-describedby="configCountHint" min="0" max="' +
          rangeMax +
          '" value="' +
          settings.count +
          '"></div></div><p id="configCountHint" class="config-hint" role="status">Enter whole numbers from 0–' +
          rangeMax.toLocaleString("en-US") +
          ".</p>"
        : "") +
      (bars.length
        ? '<label for="configValues">Bar heights (%)</label><input id="configValues" type="text" value="' +
          settings.values.join(", ") +
          '" aria-describedby="configHint"><p id="configHint" class="config-hint" role="status">Enter ' +
          bars.length +
          " values from 0–100.</p>"
        : '<p class="config-hint">Sample values follow the available controls; other visual elements are illustrative.</p>') +
      '<p class="note">Portfolio sample · <a href="/ugoki-labs/docs/#license">Usage and attribution</a> · Evaluation only. Browser HTML uses scripts and sample values.</p><button class="outline" id="patReset">Reset settings</button></div></div><div class="config-docs"><span>' +
      (p.use === V ? (p.id.startsWith("ppt-") ? "Walkthrough only. All six Morph transitions played in PowerPoint 16.0.20430. Fade fallback remains untested." : "Walkthrough only. Use in a browser or presentation.")
        : '<a download href="/ugoki-labs/assets/secure/' + p.id + '.zip">Download Power BI files (ZIP)</a><br>' +
          (p.qa.includes("Partial") ? "Only the browser counts. Desktop shows the final number immediately. " : "") +
          (p.id === "action-feedback" ? "Sample only. This visual does not save data. " : "Use data-bound.dax for slicers. Other files use sample values. ") + "Minimum 266 × " + (p.id === "calendar-reveal" ? 240 : 222) + " px. Use a dark background (#20242A). Under Content formatting, set On data update to Preserve unchanged content to avoid two plays on first visit. Tested in Power BI Desktop 2.157.879.0 on Windows with HTML Content Secure 2.0.0.0. Service, Mobile and export remain untested.") +
      '</span>' +
      (p.use === R ? '<a id="configLab" href="/ugoki-labs/power-bi/?study=' + p.id + '">Power BI recipes</a>' : "") +
      (p.ppt
        ? '<a href="/ugoki-labs/assets/UGOKI-Motion-Keyframes.pptx" download>PowerPoint deck</a>'
        : "") +
      '</div><div class="config-actions study-export"><button class="primary" id="patCopy">Copy HTML</button><button class="outline" id="patLink">Share link</button><button class="outline" id="patSave">Download HTML</button>' +
      (playgroundEffects[p.id] ? '<a class="outline" id="patPlayground" href="/ugoki-labs/playground/">Try in Playground</a>' : "") +
      '</div>';
    if (!dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    setPatternUrl(p.id);
    updateConfig();
    function read() {
      settings.speed = Number($p("configSpeed").value);
      settings.ease = $p("configEase").value;
      settings.color = $p("configColor").value;
      details
        .querySelectorAll("[data-config-color]")
        .forEach((b) =>
          b.setAttribute(
            "aria-pressed",
            String(b.dataset.configColor === settings.color),
          ),
        );
      let valid = true;
      if (cnt) {
        const a = $p("sampleStart"),
          b = $p("sampleEnd");
        const okay = (el) =>
          el.value.trim() !== "" &&
          Number.isInteger(Number(el.value)) &&
          Number(el.value) >= 0 &&
          Number(el.value) <= rangeMax;
        const va = okay(a),
          vb = okay(b);
        for (const [el, v] of [
          [a, va],
          [b, vb],
        ]) {
          if (v) el.removeAttribute("aria-invalid");
          else el.setAttribute("aria-invalid", "true");
        }
        if (va && vb) {
          settings.from = Number(a.value);
          settings.count = Number(b.value);
        } else valid = false;
        $p("configCountHint").textContent =
          va && vb
            ? "Enter whole numbers from 0–" +
              rangeMax.toLocaleString("en-US") +
              "."
            : "Check both values. Enter whole numbers from 0–" +
              rangeMax.toLocaleString("en-US") +
              ".";
      }
      if (bars.length) {
        const parts = $p("configValues")
            .value.split(",")
            .map((s) => s.trim()),
          v = parts.map(Number);
        if (
          parts.length === bars.length &&
          parts.every(Boolean) &&
          v.every((n) => Number.isFinite(n) && n >= 0 && n <= 100)
        ) {
          settings.values = v;
          $p("configHint").textContent =
            "Enter " + bars.length + " values from 0–100.";
          $p("configValues").removeAttribute("aria-invalid");
        } else {
          valid = false;
          $p("configHint").textContent =
            "Check the number of values and keep each between 0–100.";
          $p("configValues").setAttribute("aria-invalid", "true");
        }
      }
      ["patCopy", "patSave", "patReplay"].forEach(
        (id) => ($p(id).disabled = !valid),
      );
      $p("configPreviewNote").textContent = valid
        ? "Identical sample data, controlled playback"
        : "Last valid sample shown. Fix the inputs to replay or export.";
      return valid;
    }
    details.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("input", () => {
        const valid = read();
        clearTimeout(configTimer);
        if (valid) configTimer = setTimeout(() => updateConfig(), 140);
      });
      el.addEventListener("change", () => {
        clearTimeout(configTimer);
        if (read()) updateConfig();
      });
    });
    details.querySelectorAll("[data-config-color]").forEach(
      (el) =>
        (el.onclick = () => {
          $p("configColor").value = el.dataset.configColor;
          if (read()) updateConfig();
        }),
    );
    details.querySelectorAll("[data-panel]").forEach((button) => {
      button.onclick = () => {
        const panel = button.dataset.panel;
        selectPanel(panel);
        if (panel === "code") selectView("source", false);
        else if (panel === "preview") selectView(show === "source" ? "motion" : show, read());
        else selectView(show === "source" ? "motion" : show, false);
      };
    });
    details.querySelectorAll("[data-config-view]").forEach(
      (el) =>
        (el.onclick = () => {
          show = el.dataset.configView;
          details
            .querySelectorAll("[data-config-view]")
            .forEach((b) => b.setAttribute("aria-pressed", String(b === el)));
          const valid = read();
          updateConfig(valid);
        }),
    );
    $p("patReplay").onclick = () => {
      if (!read()) return;
      if (show === "source") {
        show = "motion";
        details
          .querySelectorAll("[data-config-view]")
          .forEach((b) =>
            b.setAttribute(
              "aria-pressed",
              String(b.dataset.configView === "motion"),
            ),
          );
      }
      updateConfig();
    };
    $p("patReset").onclick = () => {
      clearTimeout(configTimer);
      const currentPanel = dialog.dataset.panel;
      const currentView = show;
      open(p);
      selectPanel(currentPanel);
      selectView(currentView, currentPanel !== "settings");
      $p("patReset").focus();
    };
    $p("patCopy").onclick = async () => {
      if (!read()) return;
      updateConfig(false);
      if (!cssText) {
        toast("Source unavailable. Reload and try again.");
        return;
      }
      try {
        await navigator.clipboard.writeText(source(configured));
        toast("Copied");
      } catch {
        selectPanel("code");
        selectView("source", false);
        const range = document.createRange();
        range.selectNodeContents($p("patSource"));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        toast("Source selected for copying");
      }
    };
    $p("patSave").onclick = () => {
      if (!read()) return;
      updateConfig(false);
      if (!cssText) {
        toast("Source unavailable. Reload and try again.");
        return;
      }
      downloadHtml(source(configured), "ugoki-" + p.id + "-configured.html");
    };
    $p("patLink").onclick = () => {
      const url = new URL("/ugoki-labs/library/", location.origin);
      url.searchParams.set("study", p.id);
      shareLink(url.href, p.name + " | UGOKI Labs");
    };
  }
  grid.onclick = (e) => {
    const a = e.target.closest("a.study-link");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    a.focus({ preventScroll: true });
    stop();
    history.pushState({ detail: true }, "", location.href);
    open(P.find((p) => p.id === new URL(a.href).searchParams.get("study")));
  };
  dialog.onclose = () => {
    clearTimeout(configTimer);
    if (dialog.open) return;
    $p("configVisual")?.replaceChildren();
    if (!new URL(location.href).searchParams.has("study")) return;
    if (history.state?.detail) history.back();
    else setPatternUrl(null);
  };
  function route() {
    const u = new URL(location.href),
      p = P.find(
        (p) =>
          p.id ===
          (u.searchParams.get("study") || u.searchParams.get("pattern")),
      );
    if (p) {
      stop();
      open(p);
    } else if (dialog.open) dialog.close();
  }
  addEventListener("popstate", route);
  render();
  route();
})();
