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
  // Searchable, source-backed documentation.
  const docs = [
    {
      id: "start",
      title: "Start here",
      body: '<p>UGOKI provides browser motion studies, Power BI implementation candidates and downloadable design starter kits. Choose a study, open its editor, preview static vs. animated, customize the effect, and download the generated source.</p><h4>Workflow</h4><ol><li>Browse a collection or search the motion library.</li><li>Open the study. Change speed, accent and easing. Studies with numeric controls let you alter their sample data.</li><li>Export HTML for browser presentation work, or open an implementation recipe for a report-oriented approach.</li><li>Validate in the target application before publishing.</li></ol><p><a href="/ugoki-labs/library/">Browse the motion collection</a></p>',
    },
    {
      id: "renderers",
      title: "Choose a renderer",
      body: '<p>Native Power BI visuals handle data, interactive selections, accessibility and export with the fewest extra dependencies. Use them first for the actual report. Custom HTML/SVG is a separate visual route with restrictions.</p><h4>Native vs. HTML vs. presentation</h4><ul><li>Native Card, Matrix, and bookmark navigator: use the built-in formatting, selection and interaction features.</li><li>HTML Content Secure: consult installed edition documentation; permitted CSS and inline SVG may be rendered, but scripts are stripped. Test styles and filtering.</li><li>Browser or PowerPoint: use the standalone HTML and Morph keyframe pack for narrated walkthroughs; it does not add native Power BI transitions.</li></ul><p><a href="https://html-content.com/docs/visual-editions">HTML Content editions</a> / <a href="https://html-content.com/docs/sanitization">Secure visual sanitization</a></p>',
    },
    {
      id: "dax",
      title: "Connect a DAX measure",
      body: '<p>Create the sample table in a local Power BI Desktop report, then create each base measure separately via Modeling > New measure. Use a native card to confirm the numeric values before a custom visual.</p><ol><li>Import the sample from the implementation lab’s shared setup tab.</li><li>Create Actual, Prior, Target, Change and Attainment measures. Use DIVIDE for denominators that may be zero.</li><li>In the implementation recipe, copy its DAX measure and add it to the intended visual’s field role.</li><li>Check a region and date filter, blanks and totals against a native card or table.</li></ol><p><a href="https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tutorial-create-measures">Microsoft: Create measures</a> / <a href="https://learn.microsoft.com/en-us/dax/best-practices/dax-divide-function-operator">Microsoft: Safe division</a></p>',
    },
    {
      id: "motion",
      title: "Motion and accessibility",
      body: '<p>Motion should explain a relationship, guide attention or preserve orientation. A consistent neutral chart should still make sense without motion.</p><ul><li>Keep transitions short and settle to a readable final state. Avoid infinitely pulsing KPIs.</li><li>Retain labels, zero baselines and the same comparison scale.</li><li>Respect reduced-motion preference and offer a static fallback. Color changes need a second cue such as a sign, label or shape.</li><li>Check keyboard navigation, focus, text contrast and responsive layout.</li></ul><p><a href="https://motion.dev/docs/react-accessibility">Motion: accessibility guidance</a></p>',
    },
    {
      id: "templates",
      title: "Install a starter kit",
      body: '<p>Download the Studio and Nightshift bundle. Each includes a Power BI Project (.pbip), embedded fictional data, 10 native visual definitions, eight measures, a theme and supporting CSV/layout files.</p><ol><li>Extract the bundle. In a current Power BI Desktop release, open the .pbip in the kit\'s Project folder. Keep the entire extracted project structure intact.</li><li>Verify the project opens and the embedded model loads. If needed, use the included CSV, layout guide and theme JSON to rebuild manually in Desktop.</li><li>Review the eight measures and 10 visual definitions. The 1280 × 720 layout and theme are included separately for adaptation.</li><li>Compare the results to the expected totals and test filters before rearranging or replacing data.</li></ol><p>Both source projects passed Microsoft’s report-authoring CLI 0.5.0 offline structural validation with zero errors or warnings; the themes passed schema validation. Desktop open, refresh, totals and filters passed. Service remains untested. After validation, save a copy as PBIX if needed.</p><p><a href="https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes">Microsoft: Report themes</a></p>',
    },
    {
      id: "ppt",
      title: "Use PowerPoint Morph",
      body: '<p>The PowerPoint pack contains 13 editable slides: a cover and six starting/ending keyframe pairs. Open it in a Morph-capable PowerPoint release and play each pair in Slide Show. Matching objects have the same names with a double-exclamation prefix.</p><ol><li>Duplicate the starting slide and move, resize or recolor the matching objects.</li><li>Choose Morph on the ending slide. Adjust duration as needed and preview.</li><li>Export a walkthrough video if desired. Keep actual Power BI report interactions separate.</li></ol><p>All six Morph transitions played in PowerPoint 16.0.20430. Fade fallback remains untested.</p><p><a href="https://support.microsoft.com/en-us/powerpoint/morph-transition-tips-and-tricks">Microsoft: Morph transition</a></p>',
    },
    {
      id: "validation",
      title: "Release checklist",
      body: "<p>Before publishing a motion-enabled report, verify the intended renderer and current version in your environment. All eight recipes passed Desktop checks with the revised measures. Tested in Power BI Desktop 2.157.879.0 on Windows with HTML Content Secure 2.0.0.0. Service, Mobile and export remain untested. Use a dark background (#20242A). Under Content formatting, set On data update to Preserve unchanged content to avoid two plays on first visit.</p><ul><li>Compare the measure totals to known data at each filter level.</li><li>Check static and animated states, filter changes and no-data state.</li><li>Test Desktop, Service, mobile, keyboard, high contrast and reduced-motion mode.</li><li>Check exported PDF/PowerPoint, report loading, and visual restrictions. Preserve a static fallback if needed.</li><li>Use approved data only. Do not ship credentials, internal reports or third-party artwork in your assets.</li></ul>",
    },
    {
      id: "licensing",
      title: "Source and availability",
      body: '<p>Browser prototypes and starter kits use original UGOKI code and fictional data. Review the <a href="#license">usage and attribution notes</a> before use.</p><p>Check third-party visual terms and any organization-specific policies before deploying an implementation. Power BI and PowerPoint are Microsoft products; UGOKI is independent.</p>',
    },
  ];
  let doc = docs[0];
  function showDoc(d) {
    doc = d;
    id("docArticle").innerHTML = "<h3>" + esc(d.title) + "</h3>" + d.body;
    id("docIndex")
      .querySelectorAll("button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.doc === d.id)),
      );
  }
  function renderDocs() {
    const q = id("docSearch").value.toLowerCase(),
      list = docs.filter((d) =>
        (d.title + " " + d.body.replace(/<[^>]*>/g, " "))
          .toLowerCase()
          .includes(q),
      );
    id("docIndex").innerHTML =
      list
        .map(
          (d) =>
            '<button data-doc="' +
            d.id +
            '" aria-pressed="' +
            (d === doc) +
            '">' +
            esc(d.title) +
            "</button>",
        )
        .join("") || '<p class="empty">No matching topics.</p>';
    if (list.length && !list.includes(doc)) showDoc(list[0]);
    else if (!list.length)
      id("docArticle").innerHTML =
        "<h3>No matching documentation</h3><p>Try a different term.</p>";
    else showDoc(doc);
  }
  id("docSearch").addEventListener("input", renderDocs);
  id("docIndex").onclick = (e) => {
    const b = e.target.closest("[data-doc]");
    if (b) showDoc(docs.find((d) => d.id === b.dataset.doc));
  };
  renderDocs();
  function sampleCode(p) {
    return p.id === "rise"
      ? ".bars { display: flex; align-items: flex-end; gap: 8px; }\n.bar { flex: 1; height: var(--height); transform-origin: bottom;\n  animation: rise 700ms cubic-bezier(.2,.8,.2,1) both;\n  animation-delay: var(--delay, 0ms); }\n@keyframes rise { from { transform: scaleY(0); } to { transform: scaleY(1); } }\n@media (prefers-reduced-motion: reduce) { .bar { animation: none; } }"
      : ".value { font-variant-numeric: tabular-nums;\n  animation: reveal 500ms ease-out both; }\n@keyframes reveal { from { opacity: 0; transform: translateY(10px); }\n  to { opacity: 1; transform: translateY(0); } }\n@media (prefers-reduced-motion: reduce) { .value { animation: none; } }";
  }
  const guide = {
    rise: [
      "Set the height of each column from your data measure.",
      "Use sequential delay values and reserve motion for meaningful filter changes.",
      "Test with your HTML visual and ensure zero values remain zero.",
    ],
    count: [
      "Use a native numeric measure for the source value.",
      "Use this browser demo to explore timing; JavaScript cannot be assumed to execute in Power BI.",
      "Provide a static value in the report and verify exports.",
    ],
    trace: [
      "Map X and Y positions to your time series on a stable scale.",
      "Apply stroke-dasharray and a path reveal in a supporting renderer.",
      "Verify the same line with motion off, including filters and exports.",
    ],
    signal: [
      "Define the current attainment and target measures.",
      "Use a fixed zero-to-100% scale and keep the target marker visible.",
      "Test above-target and missing-data states before use.",
    ],
    studio: [
      "Choose your measures before selecting the layout.",
      "Apply layout guides to align cards and charts on a consistent grid.",
      "Test slicers, keyboard navigation, and exported values.",
    ],
    night: [
      "Choose high-contrast color tokens for the dark report.",
      "Use spacing and restrained status colors rather than relying on glow or decorative effects.",
      "Validate contrast, chart labels and print/export legibility.",
    ],
  };
  id("guides").innerHTML = Object.entries(guide)
    .map(
      ([key, steps]) =>
        "<details><summary>" +
        {
          rise: "Rise",
          count: "Count",
          trace: "Trace",
          signal: "Signal",
          studio: "Studio",
          night: "Nightshift",
        }[key] +
        "</summary><ol>" +
        steps.map((t) => "<li>" + esc(t) + "</li>").join("") +
        "</ol>" +
        (key === "rise" || key === "count"
          ? "<pre>" + esc(sampleCode({ id: key })) + "</pre>"
          : "") +
        '<a href="/ugoki-labs/?resource=' +
        key +
        '">Open resource</a></details>',
    )
    .join("");
})();
