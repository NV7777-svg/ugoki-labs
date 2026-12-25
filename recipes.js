(() => {
  const id = (s) => document.getElementById(s),
    esc = (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );
  const reduce = () =>
    document.documentElement.classList.contains("motion-off") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Implementation lab, with tabbed original source and a common data setup.
  const labs = window.UGOKI_LABS || [],
    setup = window.UGOKI_LAB_SETUP || {},
    recipeGrid = id("recipeGrid"),
    recipeDialog = id("recipeDialog"),
    recipeDetail = id("recipeDetail");
  const registry = window.libraryRegistry;
  // Reuse the Library's motion studies, while distinguishing a concept from the recipe output.
  const relatedStudies = {
    "native-kpi": "metric-focus",
    "html-kpi": "focus-sweep",
    "html-target": "event-progress",
    "svg-sparkline": "line-reveal",
    "svg-bars": "staggered-bars",
    "svg-variance": "ppt-variance",
    "native-signal": "direction-change",
    "native-navigation": "sliding-selection"
  };
  const exactMotion = new Set(["html-kpi","html-target"]);
  function studyFor(p) { return registry?.P.find(x => x.id === relatedStudies[p.id]); }
  function previewHTML(p) {
    const study = studyFor(p);
    if (!study) return "";
    const exact = exactMotion.has(p.id);
    return '<div class="recipe-art-zone"><div class="artboard recipe-artboard" data-art="' + esc(p.id) +
      '" aria-hidden="true">' + (exact ? '<iframe sandbox="" tabindex="-1" title="Browser illustration"></iframe>' : registry.markup(study)) +
      '</div><div class="recipe-preview-toolbar"><span>' + (exact ? "Recipe HTML preview" : "Related motion: " + esc(study.name)) +
      '</span><button class="recipe-replay" type="button" data-replay="' + esc(p.id) +
      '" aria-label="Replay ' + esc(p.title) + ' preview">Replay</button></div>' +
      '<a class="recipe-study-link" href="/ugoki-labs/library/?study=' + esc(study.id) + '">Explore ' + esc(study.name) + ' in Library</a></div>';
  }
  let activePreview;
  function exactDocument(p, animate) {
    return '<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><style>html,body{margin:0;height:100%;background:#111317;color:#f5f2ed;font-family:Arial,sans-serif}body{display:grid;place-items:center;padding:12px;box-sizing:border-box}.ul-card{max-width:360px;width:90%;box-sizing:border-box}'+
      (!animate || reduce() ? '*{animation:none!important;transition:none!important}' : '') +
      '@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style><body>'+p.html+'</body></html>';
  }
  function resetArt(art) {
    if (!art || !art.isConnected) return;
    const p = labs.find(x=>x.id===art.dataset.art);
    const frame=art.querySelector("iframe");
    if(frame && p) frame.srcdoc=exactDocument(p,false);
    const node=art.querySelector(".pat");
    if(node) {
      node.dataset.run="";
      node.classList.remove("playing");
      node.querySelectorAll("[data-count]").forEach(n=>n.textContent=Number(n.dataset.count).toLocaleString("en-US")+(n.dataset.suffix||""));
    }
  }
  function replayArt(art) {
    if (!art) return;
    if (reduce()) { resetArt(art); return; }
    if (activePreview && activePreview!==art) resetArt(activePreview);
    activePreview=art;
    const p=labs.find(x=>x.id===art.dataset.art);
    if(!p) return;
    const frame=art.querySelector("iframe");
    if(frame) frame.srcdoc=exactDocument(p,true);
    else registry.play(art.querySelector(".pat"),studyFor(p));
  }
  function bindPreviews() {
    activePreview=undefined;
    recipeGrid.querySelectorAll(".recipe-artboard").forEach(art=>{
      resetArt(art);
      art.addEventListener("mouseenter",()=>{if(matchMedia("(hover:hover)").matches) replayArt(art);});
    });
  }
  function updateMotion() {
    if(reduce()) {
      recipeGrid.querySelectorAll(".recipe-artboard").forEach(resetArt);
      activePreview=undefined;
    }
    recipeGrid.querySelectorAll("[data-replay]").forEach(b=>{
      b.disabled=reduce();
      b.textContent=reduce()?"Motion off":"Replay";
    });
  }
  window.addEventListener("motionchange",updateMotion);

  let currentRecipe,
    tab = "setup";
  const renderers = [...new Set(labs.map((x) => x.renderer))];
  renderers.forEach((x) => {
    const opt = document.createElement("option");
    opt.value = x;
    opt.textContent = x;
    id("recipeRenderer").append(opt);
  });
  function renderLabs() {
    const term = id("recipeSearch").value.toLowerCase(),
      renderer = id("recipeRenderer").value;
    const l = labs.filter(
      (p) =>
        (renderer === "all" || p.renderer === renderer) &&
        [p.title, p.category, p.renderer, p.description, p.dax]
          .join(" ")
          .toLowerCase()
          .includes(term),
    );
    id("recipeCount").textContent =
      l.length + " implementation " + (l.length === 1 ? "recipe" : "recipes");
    recipeGrid.innerHTML =
      l
        .map(
          (p) =>
            '<article class="recipe-card"><span class="recipe-type">' +
            esc(p.category) +
            " / " +
            esc(p.renderer) +
            "</span>" + previewHTML(p) + "<h3>" +
            esc(p.title) +
            "</h3><p>" +
            esc(p.description) +
            '</p><span class="recipe-status">'+esc(p.status)+'</span><br><button data-recipe="' +
            esc(p.id) +
            '">Open code &amp; setup</button></article>',
        )
        .join("") || '<p class="empty">No matching recipes.</p>';
    bindPreviews();
    updateMotion();
  }
  function sourceFor(p, t) {
    if (t === "setup")
      return (
        setup.table +
        "\n\n" +
        setup.measures +
        "\n\n// Expected: " +
        setup.expected
      );
    if (t === "dax") return p.dax || "No additional DAX required.";
    if (t === "html") return p.html || "";
    if (t === "svg") return p.svg || "";
    return "";
  }
  function showRecipeCode(t) {
    tab = t;
    recipeDetail
      .querySelectorAll("[data-recipe-tab]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.recipeTab === t)),
      );
    id("recipeCode").textContent = sourceFor(currentRecipe, t);
  }
  function openRecipe(p) {
    currentRecipe = p;
    const preview = p.html || p.svg;
    recipeDetail.innerHTML =
      '<div class="recipe-detail"><p class="eyebrow">' +
      esc(p.renderer) +
      '</p><h2 id="recipeTitle">' +
      esc(p.title) +
      "</h2><p>" +
      esc(p.description) +
      '</p><span class="recipe-status">'+esc(p.status)+'</span>' +
      (preview
        ? '<div class="recipe-preview"><div class="recipe-preview-label">Illustrative browser preview</div><iframe sandbox="" id="recipePreview" title="Illustrative ' +
          esc(p.title) +
          '"></iframe></div>'
        : "") +
      '<div class="recipe-steps"><div><h3>Set it up</h3><ol>' +
      p.steps.map((v) => "<li>" + esc(v) + "</li>").join("") +
      "</ol></div><div><h3>Validate before release</h3><ul>" +
      p.checks.map((v) => "<li>" + esc(v) + "</li>").join("") +
      '</ul></div></div><div class="recipe-tabs" role="group" aria-label="Recipe source formats"><button data-recipe-tab="setup" aria-pressed="true">Shared data &amp; measures</button><button data-recipe-tab="dax" aria-pressed="false">DAX</button>' +
      (p.html
        ? '<button data-recipe-tab="html" aria-pressed="false">HTML/CSS</button>'
        : "") +
      (p.svg
        ? '<button data-recipe-tab="svg" aria-pressed="false">SVG</button>'
        : "") +
      '</div><pre class="recipe-code"><code id="recipeCode"></code></pre><p class="note">Portfolio sample · <a href="/ugoki-labs/docs/#license">Usage and attribution</a> · Evaluation only. Desktop 2.157.879.0 · Service, Mobile and export untested.</p><div class="recipe-code-actions"><button class="primary" id="recipeCopy">Copy selected code</button><button class="outline" id="recipeSave">Download selected code</button></div><h3>Primary documentation</h3><div class="recipe-sources">' +
      p.sources
        .map(
          (s) =>
            '<a href="' +
            esc(s.url) +
            '" target="_blank" rel="noopener">' +
            esc(s.name) +
            "</a>",
        )
        .join("") +
      "</div></div>";
    if (preview)
      id("recipePreview").srcdoc =
        '<!doctype html><meta name="viewport" content="width=device-width"><style>body{background:#192027;margin:0;padding:12px;color:#f5f2ed;font-family:Arial}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}' + (reduce()?'*{animation:none!important;transition:none!important}':'') + '</style>' + preview;
    recipeDetail
      .querySelectorAll("[data-recipe-tab]")
      .forEach((b) => (b.onclick = () => showRecipeCode(b.dataset.recipeTab)));
    showRecipeCode("setup");
    recipeDialog.showModal();
    id("recipeCopy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(sourceFor(p, tab));
        toast("Recipe code copied");
      } catch {
        const range = document.createRange();
        range.selectNodeContents(id("recipeCode"));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        toast("Code selected for copying");
      }
    };
    id("recipeSave").onclick = () => {
      const type = tab === "html" ? "html" : tab === "svg" ? "svg" : "dax.txt",
        a = document.createElement("a"),
        u = URL.createObjectURL(
          new Blob([sourceFor(p, tab)], { type: "text/plain" }),
        );
      a.href = u;
      a.download = "ugoki-" + p.id + "-" + tab + "." + type;
      a.click();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
      toast("Recipe code downloaded");
    };
  }
  id("recipeSearch").addEventListener("input", renderLabs);
  id("recipeRenderer").onchange = renderLabs;
  recipeGrid.addEventListener("click", (e) => {
    const replay = e.target.closest("[data-replay]");
    if(replay) {
      replayArt(replay.closest(".recipe-art-zone").querySelector(".recipe-artboard"));
      return;
    }
    const b = e.target.closest("[data-recipe]");
    if (b) openRecipe(labs.find((p) => p.id === b.dataset.recipe));
  });
  recipeDialog.addEventListener("click", (e) => {
    if (e.target === recipeDialog) recipeDialog.close();
  });
  renderLabs();
  const linkedStudy = params.get("study");
  const relatedRecipe = labs.find((recipe) => relatedStudies[recipe.id] === linkedStudy);
  if (linkedStudy && relatedRecipe) openRecipe(relatedRecipe);
})();
