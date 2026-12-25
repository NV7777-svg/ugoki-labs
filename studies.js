(() => {
  const $p = (id) => document.getElementById(id);
  const P = [];
  const add = (id, name, cat, use, desc, markup, style, ms = 900) =>
    P.push({ id, name, cat, use, desc, markup, style, ms });
  const R = "Report candidate",
    V = "Walkthrough";
  const bar = (values, orig = []) =>
    '<div class="bars-demo" role="img" aria-label="Sample bar heights: ' +
    values.join("%, ") +
    '%">' +
    values
      .map(
        (v, i) =>
          '<i class="' +
          (v === Math.max(...values) ? "hot" : "") +
          '" style="--h:' +
          v +
          "%;--lag:" +
          i * 65 +
          "ms;--old-h:" +
          (orig[i] ?? 0) +
          '%"></i>',
      )
      .join("") +
    "</div>";
  const kpi = (label, value, extra = "") =>
    '<div class="kpi single"><small>' +
    label +
    "</small><strong>" +
    value +
    "</strong>" +
    extra +
    "</div>";
  const strip = () =>
    '<div class="kpis">' +
    [
      ["Revenue", "$42k"],
      ["Orders", "1,286"],
      ["Target", "82%"],
    ]
      .map(
        ([l, v], i) =>
          '<div class="kpi" style="--lag:' +
          i * 95 +
          'ms"><small>' +
          l +
          "</small><strong>" +
          v +
          "</strong></div>",
      )
      .join("") +
    "</div>";
  const mock = (content = "") =>
    '<div class="mock"><aside></aside><div class="mock-main"><div class="mock-head"></div><div class="mock-bars">' +
    [39, 61, 47, 88, 69].map((v) => '<i style="--h:' + v + '%"></i>').join("") +
    "</div></div>" +
    content +
    "</div>";
  const ring = (n) =>
    '<div class="circle"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="48" stroke="#46505c" stroke-width="8" fill="none"/><circle class="arc" cx="60" cy="60" r="48" pathLength="100" style="--extent:' +
    n +
    '"/></svg><strong data-count="' +
    n +
    '" data-from="0" data-suffix="%">' +
    n +
    "%</strong></div>";
  const toggle = () =>
    '<div class="switch"><i></i><span>Actual</span><span>Target</span></div>';
  add(
    "value-shift",
    "Value shift",
    "Numbers",
    R,
    "Transition a KPI from its previous result to the new total, rather than restarting at zero.",
    kpi(
      "Weekly orders",
      '<span data-count="1286" data-from="960">1,286</span>',
      '<span class="change">+34% vs prior week</span>',
    ),
    ".playing .change{animation:pg-in 650ms var(--ease) both}",
    650,
  );
  add(
    "bar-update",
    "Bar update",
    "Charts",
    R,
    "Animate existing columns from their previous heights to the next state.",
    bar([52, 81, 44, 75, 62], [72, 45, 62, 39, 80]),
    ".playing .bars-demo i{animation:pg-old 600ms var(--ease) both}@keyframes pg-old{from{height:var(--old-h)}to{height:var(--h)}}",
    600,
  );
  add(
    "sliding-selection",
    "Sliding selection",
    "UI",
    R,
    "Move a selection indicator between two clearly labeled options.",
    toggle(),
    ".playing .switch i{animation:pg-slide 480ms var(--ease) both}",
    480,
  );
  add(
    "calendar-reveal",
    "Calendar reveal",
    "Layout",
    R,
    "Reveal a date grid outward from the selected day.",
    '<div class="date-title">Monthly activity · sample</div><div class="days">' +
      Array.from(
        { length: 28 },
        (_, i) =>
          '<i class="' +
          (i === 16 ? "today" : "") +
          '" style="--lag:' +
          (Math.abs(Math.floor(i / 7) - 2) + Math.abs((i % 7) - 2)) * 65 +
          'ms">' +
          (i + 1) +
          "</i>",
      ).join("") +
      "</div>",
    ".playing .days i{animation:pg-in 400ms var(--ease) both;animation-delay:var(--lag)}",
    900,
  );
  add(
    "synchronized-ring",
    "Synchronized ring",
    "Numbers",
    R,
    "Draw a progress arc and count its center value over the same interval.",
    ring(82),
    ".playing .arc{animation:pg-ring 850ms var(--ease) both}",
    850,
  );
  add(
    "soft-settle",
    "Soft settle",
    "UI",
    R,
    "Use a subtle spring-like settle for a new state, not an exaggerated bounce.",
    '<div class="spring-box">✓</div><small style="text-align:center;margin-top:10px">Ready to review</small>',
    ".playing .spring-box{animation:pg-pop 470ms var(--ease) both}",
    470,
  );
  add(
    "event-progress",
    "Event progress",
    "Numbers",
    R,
    "Show elapsed time on a schedule card alongside a clear status.",
    '<div class="kpi event"><small><i class="spark"></i> Campaign in progress</small><strong>Day 20 of 30</strong><div class="track"><div class="fill"></div></div><small>10 days remaining</small></div>',
    ".playing .fill{animation:pg-width 760ms var(--ease) both}.playing .spark{animation:pg-pop 650ms var(--ease) both}",
    760,
  );
  add(
    "exception-cue",
    "Exception cue",
    "Focus",
    R,
    "A single emphasis on an overdue item, followed by a persistent readable state.",
    '<div class="rows"><div class="row late"><span>Review request A</span><b>42 days</b></div><div class="row"><span>Review request B</span><b>18 days</b></div><div class="row"><span>Review request C</span><b>7 days</b></div></div>',
    ".playing .late{animation:pg-alert 750ms ease-out both}@keyframes pg-alert{0%{background:#282e36}35%{background:#743b34}100%{background:#282e36}}",
    750,
  );
  add(
    "close-in",
    "Close in",
    "Focus",
    V,
    "Move the camera toward a key metric in a report walkthrough.",
    strip(),
    ".playing .kpis{animation:pg-camera-in 1500ms var(--ease) both}@keyframes pg-camera-in{0%,18%{transform:none}80%,100%{transform:scale(1.26);transform-origin:50% 50%}}",
    1500,
  );
  add(
    "pull-back",
    "Pull back",
    "Focus",
    V,
    "Restore the broader dashboard context after examining a metric.",
    strip(),
    ".playing .kpis{animation:pg-camera-out 1500ms var(--ease) both}@keyframes pg-camera-out{0%,18%{transform:scale(1.26)}80%,100%{transform:none}}",
    1500,
  );
  add(
    "metric-focus",
    "Metric focus",
    "Focus",
    R,
    "Retain the contextual numbers while making the most relevant KPI prominent.",
    strip(),
    ".playing .kpi:not(:nth-child(2)){animation:pg-dim 650ms var(--ease) both}.playing .kpi:nth-child(2){animation:pg-emphasis 650ms var(--ease) both}@keyframes pg-emphasis{from{border-color:#4b535e}to{border-color:#ff513d}}",
    650,
  );
  add(
    "phrase-marker",
    "Phrase marker",
    "Focus",
    R,
    "Bring one phrase forward in a concise narrative without hiding the rest.",
    '<p class="phrase">Renewals grew <span class="marker">12% this month</span> as demand improved.</p>',
    ".playing .marker{animation:pg-marker 850ms var(--ease) both}@keyframes pg-marker{from{box-shadow:inset 0 0 #a33c2e}to{box-shadow:inset 0 -.42em #a33c2e}}",
    850,
  );
  add(
    "direction-change",
    "Direction change",
    "Numbers",
    R,
    "Make a change in trend direction unambiguous with a restrained flip.",
    kpi(
      "Monthly growth",
      '<span class="arrow">↓</span> 6%',
      "<small>Compared with prior month</small>",
    ),
    ".playing .arrow{animation:pg-flip 550ms var(--ease) both}",
    550,
  );
  add(
    "share-reveal",
    "Share reveal",
    "Charts",
    R,
    "Reveal the contribution of each category on a common zero-to-total scale.",
    '<small>Revenue mix</small><div class="stack"><i style="--w:38%;--c:#ff513d"></i><i style="--w:62%;--c:#7b8795"></i></div><div class="legend"><span>New · 38%</span><span>Returning · 62%</span></div>',
    ".playing .stack i{animation:pg-width 700ms var(--ease) both}.playing .stack i+ i{animation-delay:180ms}",
    880,
  );
  add(
    "line-reveal",
    "Line reveal",
    "Charts",
    R,
    "Draw a time series left to right; leave the final chart intact.",
    '<small>Revenue trend</small><svg class="spline" viewBox="0 0 220 100" aria-label="Illustrative trend line" role="img"><path d="M4 80 L39 59 L73 69 L108 39 L142 46 L177 15 L216 25" pathLength="1"/><circle class="dot" cx="216" cy="25" r="4"/></svg>',
    ".playing .spline path{animation:pg-trace 950ms var(--ease) both}.playing .dot{animation:pg-pop 250ms 760ms both;transform-origin:216px 25px}",
    1150,
  );
  add(
    "staggered-bars",
    "Staggered bars",
    "Charts",
    R,
    "Reveal bars in reading order and emphasize the maximum only after the series appears.",
    bar([38, 62, 45, 80, 68, 92, 72]),
    ".playing .bars-demo i{animation:pg-rise 650ms var(--ease) both;animation-delay:var(--lag)}",
    1100,
  );
  add(
    "rank-shift",
    "Rank shift",
    "Charts",
    R,
    "Reorder ranked categories while preserving their identity and comparison scale.",
    '<small>Sales by region</small><div class="rank-list">' +
      [
        ["North", 84, 0, 2],
        ["West", 72, 1, 0],
        ["East", 61, 2, 3],
        ["South", 42, 3, 1],
      ]
        .map(
          ([label, v, to, from]) =>
            '<div class="rank-row" style="--to:' +
            to * 29 +
            "px;--from:" +
            from * 29 +
            "px;--w:" +
            v +
            '%"><span>' +
            label +
            "</span><b></b><span>" +
            v +
            "</span></div>",
        )
        .join("") +
      "</div>",
    ".playing .rank-row{animation:pg-rank 850ms var(--ease) both}@keyframes pg-rank{from{top:var(--from)}to{top:var(--to)}}.playing .rank-row b{animation:pg-width 650ms var(--ease) both}",
    850,
  );
  add(
    "segment-reveal",
    "Segment reveal",
    "Charts",
    R,
    "Reveal a part-to-whole chart with distinct proportional segments.",
    '<div class="circle"><svg viewBox="0 0 120 120" role="img" aria-label="Share split 58%, 27%, 15%"><circle cx="60" cy="60" r="48" stroke="#56616f" stroke-width="9" fill="none"/><circle class="segment" cx="60" cy="60" r="48" pathLength="100" stroke="#ff513d" stroke-width="9" stroke-dasharray="58 100" fill="none"/><circle class="segment second" cx="60" cy="60" r="48" pathLength="100" stroke="#99acae" stroke-width="9" stroke-dasharray="27 100" stroke-dashoffset="-58" fill="none"/></svg><strong>58%</strong></div>',
    ".playing .segment{animation:pg-seg1 650ms var(--ease) both}.playing .second{animation:pg-seg2 500ms 450ms var(--ease) both}@keyframes pg-seg1{from{stroke-dasharray:0 100}to{stroke-dasharray:58 100}}@keyframes pg-seg2{from{stroke-dasharray:0 100}to{stroke-dasharray:27 100}}",
    950,
  );
  add(
    "word-transition",
    "Word transition",
    "Text",
    V,
    "Replace one status word as the story changes, without animating the entire sentence.",
    '<div class="phrase">Demand is <span class="word-swap"><span class="old-word">stable</span><span class="word">rising</span></span>.</div>',
    ".word-swap{display:inline-grid;overflow:hidden;vertical-align:bottom}.word-swap>*{grid-area:1/1}.old-word{opacity:0}.playing .old-word{animation:pg-old-word 900ms both}.playing .word{animation:pg-new-word 900ms both}@keyframes pg-old-word{0%,22%{opacity:1;transform:none}60%,100%{opacity:0;transform:translateY(-105%)}}@keyframes pg-new-word{0%,30%{opacity:0;transform:translateY(105%)}75%,100%{opacity:1;transform:none}}",
    900,
  );
  add(
    "letter-reveal",
    "Letter reveal",
    "Text",
    V,
    "Reveal a short title in a readable sequence for a report introduction.",
    '<div class="letters" aria-label="Weekly review">' +
      Array.from("Weekly review")
        .map(
          (c, i) =>
            '<i aria-hidden="true" style="--lag:' +
            i * 48 +
            'ms">' +
            (c === " " ? "&nbsp;" : c) +
            "</i>",
        )
        .join("") +
      "</div>",
    ".playing .letters i{animation:pg-in 450ms var(--ease) both;animation-delay:var(--lag)}",
    1000,
  );
  add(
    "symbol-arrival",
    "Symbol arrival",
    "Text",
    V,
    "Introduce one letter or mark with a short vertical move.",
    '<div class="logo-text">M<i>O</i>VE</div>',
    ".playing .logo-text i{animation:pg-arrival 780ms var(--ease) both}@keyframes pg-arrival{0%{opacity:0;transform:translateY(-36px)}70%{opacity:1;transform:translateY(2px)}100%{transform:none}}",
    780,
  );
  add(
    "filter-chips",
    "Filter chips",
    "UI",
    R,
    "Bring active selections into view in a short stagger; retire them in the opposite direction.",
    '<div class="chip-row">' +
      ["All regions", "Last 30 days", "Active orders"]
        .map(
          (c, i) =>
            '<span class="chip" style="--lag:' +
            i * 70 +
            'ms">' +
            c +
            "</span>",
        )
        .join("") +
      "</div>",
    ".playing .chip{animation:pg-chip 1850ms var(--ease) both;animation-delay:var(--lag)}@keyframes pg-chip{0%{opacity:0;transform:translateY(-12px)}20%,78%{opacity:1;transform:none}90%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:none}}",
    2000,
  );
  add(
    "action-feedback",
    "Action feedback",
    "UI",
    R,
    "Demonstrate pending and complete feedback without suggesting the sample saves anything.",
    '<div class="plain-btn"><span class="action-ready">Review</span><i class="action-spinner" aria-hidden="true"></i><b class="status-mark">✓ Ready</b></div>',
    ".plain-btn .action-ready,.plain-btn .action-spinner,.plain-btn .status-mark{position:absolute}.action-ready,.action-spinner{opacity:0}.action-spinner{width:17px;height:17px;border:2px solid #767e89;border-top-color:#b92c1d;border-radius:50%}.playing .plain-btn{animation:pg-action 1600ms var(--ease) both}.playing .action-ready{animation:pg-ready 1600ms both}.playing .action-spinner{animation:pg-pending 1600ms linear both}.playing .status-mark{animation:pg-done 1600ms both}@keyframes pg-action{0%,18%{width:110px}35%,65%{width:42px;border-radius:50%}100%{width:110px;border-radius:3px}}@keyframes pg-ready{0%,18%{opacity:1}28%,100%{opacity:0}}@keyframes pg-pending{0%,25%{opacity:0;transform:rotate(0)}35%,65%{opacity:1}71%,100%{opacity:0;transform:rotate(720deg)}}@keyframes pg-done{0%,70%{opacity:0}94%,100%{opacity:1}}",
    1600,
  );
  add(
    "range-motion",
    "Range motion",
    "UI",
    V,
    "Demonstrate a range adjustment and its coordinated chart response.",
    '<small>Selected period · Jan–Sep</small><div class="slider"><i class="handle"></i></div>' +
      bar([30, 52, 75, 61, 88], [65, 75, 55, 36, 46]),
    ".playing .handle{animation:pg-handle 850ms var(--ease) both}@keyframes pg-handle{from{left:24%}to{left:75%}}.playing .slider:before{animation:pg-rangefill 850ms var(--ease) both}@keyframes pg-rangefill{from{width:24%}to{width:75%}}.playing .bars-demo i{animation:pg-old-demo 850ms var(--ease) both}@keyframes pg-old-demo{from{height:var(--old-h)}to{height:var(--h)}}",
    850,
  );
  add(
    "tooltip-entry",
    "Tooltip entry",
    "UI",
    V,
    "Guide the viewer to a chart value with a contextual callout.",
    '<div style="position:relative">' +
      bar([36, 50, 65, 76, 59]) +
      '<div class="tooltip">Thu · 76%</div><span class="cursor">↖</span></div>',
    ".playing .cursor{animation:pg-in 550ms var(--ease) both}.playing .tooltip{animation:pg-pop 350ms 450ms both;transform-origin:bottom right}",
    800,
  );
  add(
    "focus-sweep",
    "Focus sweep",
    "Focus",
    R,
    "Use one subtle sweep across a card to indicate where to look next.",
    kpi("Revenue this week", "$42,860"),
    '.playing .kpi{overflow:hidden}.playing .kpi:after{content:"";position:absolute;top:0;bottom:0;width:28%;background:#f5f2ed24;transform:translateX(-160%);animation:pg-sweep 950ms var(--ease) both}',
    950,
  );
  add(
    "card-sequence",
    "Card sequence",
    "Layout",
    R,
    "Introduce related KPIs in reading order with one consistent entrance.",
    strip(),
    ".playing .kpi{animation:pg-in 650ms var(--ease) both;animation-delay:var(--lag)}",
    850,
  );
  add(
    "story-opening",
    "Story opening",
    "Text",
    V,
    "Start with a short claim, then transition to the visual evidence.",
    mock('<div class="present-claim">Demand is growing.</div>'),
    ".playing .present-claim{animation:pg-claim 1700ms var(--ease) both}@keyframes pg-claim{0%,35%{transform:none;opacity:1}100%{transform:translateY(-100%);opacity:0}}",
    1700,
  );
  add(
    "content-focus",
    "Content focus",
    "Layout",
    V,
    "Remove surrounding navigation from a walkthrough frame to focus on the data.",
    mock(),
    ".playing .mock{animation:pg-content 1100ms var(--ease) both}.playing aside{animation:pg-side 1100ms var(--ease) both}@keyframes pg-content{from{grid-template-columns:25px 1fr}to{grid-template-columns:0px 1fr}}@keyframes pg-side{from{opacity:1}to{opacity:0}}",
    1100,
  );
  add(
    "guided-click",
    "Guided click",
    "UI",
    V,
    "Show a cursor approaching a virtual control and acknowledge the interaction with a ring.",
    '<div style="position:relative;padding:20px 0">' +
      toggle() +
      '<span class="cursor" style="--cx:73%;--cy:45%">↖</span><span class="guided-ring" style="position:absolute;width:24px;height:24px;border:2px solid #ff513d;border-radius:50%;left:73%;top:45%;opacity:0"></span></div>',
    ".playing .cursor{animation:pg-cursor 800ms var(--ease) both}@keyframes pg-cursor{from{transform:translate(-90px,40px)}to{transform:none}}.playing .guided-ring{animation:pg-ripple 400ms 700ms both}@keyframes pg-ripple{from{opacity:.9;transform:scale(.4)}to{opacity:0;transform:scale(2)}}.playing .switch i{animation:pg-slide 450ms 780ms both}",
    1250,
  );
  add(
    "panel-reveal",
    "Panel reveal",
    "Layout",
    V,
    "Reveal a side panel in a narrated walkthrough, with the original report still visible.",
    mock(
      '<div class="shade"></div><div class="panel"><b>Filters</b><small>✓ North</small><small>✓ West</small><small>All periods</small></div>',
    ),
    ".playing .panel{animation:pg-panel 680ms var(--ease) both}.playing .shade{animation:pg-fade 680ms both}",
    680,
  );

  // Six web equivalents of the editable PowerPoint keyframe pairs.
  const svg = (inside) =>
    '<svg class="ppt-svg" viewBox="0 0 320 145" role="img" aria-label="Illustrative PowerPoint motion study">' +
    inside +
    "</svg>";
  const label = (x, y, t, cl = "") =>
    '<text x="' + x + '" y="' + y + '" class="' + cl + '">' + t + "</text>";
  add(
    "ppt-variance",
    "Diverging variance",
    "Charts",
    V,
    "Reveal positive and negative values from an honest zero baseline.",
    svg(
      '<path d="M160 12V133" class="ppt-baseline"/>' +
        [
          ["Retail", 32],
          ["Online", -18],
          ["Wholesale", 24],
          ["Service", -11],
        ]
          .map(([l, v], i) => {
            const y = 20 + i * 30,
              w = Math.abs(v) * 2.8;
            return (
              label(3, y + 10, l) +
              '<rect class="ppt-signed ' +
              (v > 0 ? "ppt-jade" : "ppt-accent") +
              '" x="' +
              (v > 0 ? 160 : 160 - w) +
              '" y="' +
              y +
              '" width="' +
              w +
              '" height="15" style="--origin:' +
              (v > 0 ? "left" : "right") +
              '"/>' +
              label(
                v > 0 ? 165 + w : 130 - w,
                y + 11,
                (v > 0 ? "+" : "") + v + "k",
                "ppt-value",
              )
            );
          })
          .join(""),
    ),
    ".playing .ppt-signed{transform-box:fill-box;transform-origin:var(--origin) center;animation:pg-width 850ms var(--ease) both}",
    850,
  );
  add(
    "ppt-target",
    "Moving target",
    "Charts",
    V,
    "Shift a reference line while the underlying data bars remain fixed.",
    svg(
      [42, 62, 49, 78, 59, 85, 72]
        .map(
          (v, i) =>
            '<rect class="ppt-neutral" x="' +
            (20 + i * 42) +
            '" y="' +
            (124 - v) +
            '" width="24" height="' +
            v +
            '"/>',
        )
        .join("") +
        '<path d="M10 124H312" class="ppt-baseline"/><g class="ppt-target"><path d="M10 49H312" stroke="#ff513d" stroke-width="2"/>' +
        label(230, 42, "Target 75%", "ppt-accent") +
        "</g>",
    ),
    ".playing .ppt-target{animation:pg-target-shift 850ms var(--ease) both}@keyframes pg-target-shift{from{transform:translateY(20px)}to{transform:none}}",
    850,
  );
  add(
    "ppt-heat",
    "Heatmap focus",
    "Focus",
    V,
    "Preserve the matrix while emphasizing the maximum cell.",
    svg(
      [
        [24, 31, 42, 37, 26],
        [19, 38, 64, 52, 31],
        [30, 46, 88, 70, 40],
        [21, 29, 55, 48, 25],
      ]
        .map(
          (row, r) =>
            label(3, 29 + r * 30, ["East", "West", "North", "South"][r]) +
            row
              .map(
                (v, c) =>
                  '<rect x="' +
                  (65 + c * 50) +
                  '" y="' +
                  (15 + r * 30) +
                  '" width="45" height="24" rx="1" class="' +
                  (v === 88 ? "ppt-accent ppt-hot" : "ppt-neutral") +
                  '" opacity="' +
                  (v === 88 ? 1 : 0.48 + v / 200) +
                  '"/>' +
                  label(76 + c * 50, 31 + r * 30, v, "ppt-value"),
              )
              .join(""),
        )
        .join(""),
    ),
    ".playing .ppt-hot{animation:pg-heat 700ms var(--ease) both}@keyframes pg-heat{from{fill:#748393;opacity:.82}to{fill:#ff513d;opacity:1}}",
    700,
  );
  add(
    "ppt-pairs",
    "Paired dot comparison",
    "Charts",
    V,
    "Move a comparison marker along a shared axis while the prior marker remains fixed.",
    svg(
      [30, 47, 62, 70]
        .map((v, i) => {
          const after = [42, 59, 52, 88][i],
            a = 65 + v * 2.45,
            b = 65 + after * 2.45,
            y = 20 + i * 32;
          return (
            label(3, y + 4, ["East", "North", "South", "West"][i]) +
            '<line x1="' +
            a +
            '" x2="' +
            b +
            '" y1="' +
            y +
            '" y2="' +
            y +
            '" class="ppt-rule"/><circle cx="' +
            a +
            '" cy="' +
            y +
            '" r="5" class="ppt-neutral"/><circle cx="' +
            b +
            '" cy="' +
            y +
            '" r="5" class="ppt-accent ppt-dot-move" style="--from:' +
            (a - b) +
            'px"/>'
          );
        })
        .join("") + '<path d="M65 134H310" class="ppt-baseline"/>',
    ),
    ".playing .ppt-dot-move{animation:pg-dot-move 850ms var(--ease) both}@keyframes pg-dot-move{from{transform:translateX(var(--from))}to{transform:none}}",
    850,
  );
  add(
    "ppt-drill",
    "Record expansion",
    "Layout",
    V,
    "Expand the selected record into a detail design without removing the surrounding context.",
    svg(
      '<g class="ppt-reflow"><rect class="ppt-accent" x="12" y="15" width="92" height="74" rx="2"/>' +
        label(20, 34, "West", "ppt-value") +
        label(20, 61, "72", "ppt-value") +
        '</g><g class="ppt-detail-bars">' +
        label(131, 24, "West detail", "ppt-value") +
        [40, 66, 55, 86]
          .map(
            (v, i) =>
              '<rect x="' +
              (136 + i * 41) +
              '" y="' +
              (119 - v) +
              '" width="26" height="' +
              v +
              '" class="ppt-neutral"/>',
          )
          .join("") +
        '</g><rect x="12" y="96" width="92" height="15" fill="#56616e"/>' +
        label(20, 107, "North") +
        '<rect x="12" y="116" width="92" height="15" fill="#56616e"/>' +
        label(20, 127, "East"),
    ),
    ".playing .ppt-reflow{animation:pg-record 950ms var(--ease) both;transform-box:fill-box;transform-origin:top left}.playing .ppt-detail-bars{animation:pg-in 500ms 350ms both}@keyframes pg-record{from{transform:translate(100px,16px) scale(.8,.75)}to{transform:none}}",
    950,
  );
  add(
    "ppt-split",
    "Decompose share",
    "Charts",
    V,
    "Separate the parts of a total, retaining clear percentage labels.",
    svg(
      [48, 32, 20]
        .map((v, i) => {
          const from = [15, 143, 228][i],
            x = [15, 125, 230][i],
            y = [22, 57, 92][i],
            cls = ["ppt-jade", "ppt-accent", "ppt-neutral"][i];
          return (
            '<g class="ppt-piece" style="--dx:' +
            (from - x) +
            "px;--dy:" +
            (22 - y) +
            'px"><rect x="' +
            x +
            '" y="' +
            y +
            '" width="' +
            v * 1.65 +
            '" height="20" class="' +
            cls +
            '"/>' +
            label(
              x,
              y + 34,
              ["Renewals", "New", "Other"][i] + " " + v + "%",
              "ppt-value",
            ) +
            "</g>"
          );
        })
        .join(""),
    ),
    ".playing .ppt-piece{animation:pg-pieces 1000ms var(--ease) both}@keyframes pg-pieces{from{transform:translate(var(--dx),var(--dy))}to{transform:none}}",
    1000,
  );
  P.filter((p) => p.id.startsWith("ppt-")).forEach((p) => (p.ppt = true));

  const grid = $p("patternGrid"),
    dialog = $p("patternDialog"),
    details = $p("patternDetail");

  const dynamicStyle = P.map((p) =>
    p.style.replace(/\.playing/g, '.pat[data-pattern="' + p.id + '"].playing'),
  ).join("\n");
  for (const p of P) {
    p.qa = p.use === V ? (p.id.startsWith("ppt-") ? "Walkthrough · Morph verified" : "Walkthrough only")
      : ["value-shift","synchronized-ring"].includes(p.id) ? "Desktop · Partial motion" : "Desktop motion verified";
    p.ms = Math.min(p.ms, 900);
    p.style = p.style.replace(/(\d+)ms/g, (_, ms) => Math.min(ms, 900) + "ms");
  }
  const sheet = document.createElement("style");
  sheet.textContent = dynamicStyle;
  document.head.append(sheet);
  const markup = (p) =>
    '<div class="pat' +
    (p.configured ? " configured" : "") +
    '" data-pattern="' +
    p.id +
    '"' +
    (p.configured
      ? ' style="--accent:' + p.accent + ";--ease:" + p.ease + '"'
      : "") +
    ">" +
    p.markup +
    "</div>";
  const reduced = () =>
    document.documentElement.classList.contains("motion-off") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  function play(node, p) {
    if (!node) return;
    let id = String(performance.now());
    node.dataset.run = id;
    node.classList.remove("playing");
    void node.offsetWidth;
    if (!reduced()) node.classList.add("playing");
    node.querySelectorAll("[data-count]").forEach((n) => {
      const from = Number(n.dataset.from),
        to = Number(n.dataset.count),
        suffix = n.dataset.suffix || "";
      const start = performance.now();
      function tick(now) {
        if (node.dataset.run !== id || !node.isConnected) return;
        const t = reduced() ? 1 : Math.min((now - start) / p.ms, 1);
        const k =
          p.ease === "linear"
            ? t
            : p.ease === "ease-in-out"
              ? t < 0.5
                ? 2 * t * t
                : 1 - 2 * (1 - t) * (1 - t)
              : 1 - (1 - t) ** 3;
        n.textContent =
          Math.round(from + (to - from) * k).toLocaleString("en-US") + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  const purpose =
    "Update a KPI total.|Show changing values.|Switch between views.|Reveal dates in order.|Track progress to a goal.|Ease a value into place.|Mark a completed step.|Flag an exception.|Isolate one metric.|Restore the full view.|Highlight a key result.|Underline a takeaway.|Signal a trend reversal.|Show part of a whole.|Trace a trend over time.|Reveal bars in order.|Show a change in rank.|Build a breakdown.|Replace a key term.|Introduce a heading.|Bring in a symbol.|Show active filters.|Confirm an action.|Adjust a selected range.|Explain a data point.|Scan for a result.|Sequence KPI cards.|Introduce a finding.|Direct the reader’s eye.|Guide a selection.|Reveal more detail.|Compare gains and losses.|Track a shifting goal.|Surface a hotspot.|Compare two values.|Expand a record.|Split a total into parts.".split(
      "|",
    );
  let running;
  function stop() {
    if (running) {
      running.dataset.run = "";
      running
        .querySelectorAll("[data-count]")
        .forEach(
          (n) =>
            (n.textContent =
              Number(n.dataset.count).toLocaleString("en-US") +
              (n.dataset.suffix || "")),
        );
      running.classList.remove("playing");
      running = null;
    }
  }
  const lazy = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.load();
          if (!dialog) lazy.unobserve(e.target);
        } else if (e.target.contains(running)) stop();
      }),
    { rootMargin: "160px" },
  );
  function cards(items) {
    stop();
    lazy.disconnect();
    grid.replaceChildren();
    items.forEach((p) => {
      const card = document.createElement("a");
      card.className = "study";
      card.href = "/ugoki-labs/library/?study=" + p.id;
      card.innerHTML =
        '<div class="artboard" aria-hidden="true" inert></div><strong class="title">' +
        p.name +
        "</strong>" +
        purpose[P.indexOf(p)] +
        "<small>" + p.qa + "</small>";
      const box = card.firstChild;
      box.load = () => {
        if (!box.childElementCount) box.innerHTML = markup(p);
      };
      function start() {
        stop();
        box.load();
        running = box.firstElementChild;
        play(running, p);
      }
      if (dialog) {
        const item = document.createElement("article");
        item.className = "study-result";
        card.classList.add("study-link");
        const replay = document.createElement("button");
        replay.type = "button";
        replay.className = "outline study-replay";
        replay.textContent = "Play preview";
        replay.setAttribute("aria-label", "Play preview: " + p.name);
        replay.onclick = start;
        item.append(card, replay);
        grid.append(item);
      } else {
        card.onmouseenter = () => {
          if (matchMedia("(hover:hover)").matches) start();
        };
        card.onfocus = start;
        card.onblur = card.onmouseleave = stop;
        grid.append(card);
      }
      lazy.observe(box);
    });
  }
  if (!dialog && grid) {
    cards(
      [
        "staggered-bars",
        "line-reveal",
        "rank-shift",
        "metric-focus",
        "ppt-heat",
        "ppt-pairs",
      ].map((id) => P.find((p) => p.id === id)),
    );
  }
  window.libraryRegistry = {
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
  };
})();
