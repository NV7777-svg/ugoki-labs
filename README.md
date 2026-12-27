# UGOKI Labs

**Motion design for Power BI storytelling.**

UGOKI Labs is Vince Nguyen’s independent creative lab for data storytelling through motion, interaction, and thoughtful Power BI design. It gives report authors a way to study motion in the browser, then adapt the same ideas as DAX-driven HTML/SVG for the HTML Content Secure visual—without treating a browser animation as native Power BI output.

**Live site:** [https://nv7777-svg.github.io/ugoki-labs/](https://nv7777-svg.github.io/ugoki-labs/)

[![UGOKI Labs homepage: motion design for Power BI storytelling](assets/home.png)](https://nv7777-svg.github.io/ugoki-labs/)

The lab solves a practical gap: Power BI reports are strong at numbers and filters, and weak at guided attention. Native cards and charts do not explain a change, a ranking shift, or a target miss with motion. Browser prototypes, meanwhile, often rely on scripts that HTML Content Secure strips. UGOKI Labs keeps those layers separate:

- **37 browser motion studies** in the [Library](https://nv7777-svg.github.io/ugoki-labs/library/) for preview, timing, and presentation work.
- **20 downloadable Power BI motion packs** in [`assets/secure/`](assets/secure/) with `.dax` measures and `.html` samples for Desktop testing.
- **8 implementation recipes** on the [Power BI](https://nv7777-svg.github.io/ugoki-labs/power-bi/) page, covering native visuals, animated HTML, and static SVG.
- **2 PBIP report kits** (Studio and Nightshift) plus PowerPoint Morph keyframes.

All demonstrations use public or fictional sample data. This is a showcase, not a store.

## Live site

| Page | URL | What you can do |
| --- | --- | --- |
| Home | [ugoki-labs](https://nv7777-svg.github.io/ugoki-labs/) | Overview, featured studies, report walkthroughs |
| Library | [library](https://nv7777-svg.github.io/ugoki-labs/library/) | Search 37 studies, preview motion, download Power BI ZIPs |
| Playground | [playground](https://nv7777-svg.github.io/ugoki-labs/playground/) | Tune staggered entrance, peak highlight, and line reveal |
| Power BI | [power-bi](https://nv7777-svg.github.io/ugoki-labs/power-bi/) | Recipes, compatibility notes, narrated Desktop recordings |
| Templates | [templates](https://nv7777-svg.github.io/ugoki-labs/templates/) | Studio and Nightshift PBIP kits, PowerPoint, starter pack |
| Docs | [docs](https://nv7777-svg.github.io/ugoki-labs/docs/) | Renderer choice, DAX setup, validation, usage notes |

## Previews

These images are already in the repository. Each one is a real file under `assets/`.

### Site pages

| Library | Playground | Power BI |
| --- | --- | --- |
| [![Motion library: 37 browser studies](assets/library.png)](https://nv7777-svg.github.io/ugoki-labs/library/) | [![Playground: tune motion and take the source](assets/playground.png)](https://nv7777-svg.github.io/ugoki-labs/playground/) | [![Power BI recipes and compatibility](assets/power-bi.png)](https://nv7777-svg.github.io/ugoki-labs/power-bi/) |

| Templates | Docs | Motion studies cover |
| --- | --- | --- |
| [![Templates: Power BI and PowerPoint](assets/templates.png)](https://nv7777-svg.github.io/ugoki-labs/templates/) | [![Documentation: implementation and validation](assets/docs.png)](https://nv7777-svg.github.io/ugoki-labs/docs/) | ![Motion studies for Power BI](assets/ugoki-motion-cover.webp) |

### Report kits

Studio is a light executive revenue canvas. Nightshift is a dark service-reliability canvas. Both previews are layout mockups with synthetic data, not screenshots of a native Power BI report.

| Studio — Executive Revenue | Nightshift — Service Reliability |
| --- | --- |
| ![Studio report layout preview](assets/ugoki-preview-studio.svg) | ![Nightshift report layout preview](assets/ugoki-preview-nightshift.svg) |

### Narrated Power BI Desktop walkthroughs

These recordings live on the [Power BI](https://nv7777-svg.github.io/ugoki-labs/power-bi/#report-examples) page. They are independent report examples, not UGOKI downloadable templates.

| Netflix / Content strategy | Alder & Finch / Retail intelligence |
| --- | --- |
| [![Netflix content analytics report preview](assets/examples/netflix.webp)](https://nv7777-svg.github.io/ugoki-labs/power-bi/#example-netflix) | [![Alder and Finch retail analytics report preview](assets/examples/alder.webp)](https://nv7777-svg.github.io/ugoki-labs/power-bi/#example-alder) |
| 0:59 · public Netflix engagement data · independent study | 1:22 · fictional case using public UCI Online Retail data |

## What works today

From the live homepage and the [compatibility notes](https://nv7777-svg.github.io/ugoki-labs/power-bi/#compatibility):

- **Browser ready:** 37 interactive studies.
- **Desktop verified:** 8 recipes and 2 PBIP projects.
- **Motion in Desktop:** 18 verified · 2 partial · 17 walkthroughs.

Testing was recorded in Power BI Desktop 2.157.879.0 on Windows with HTML Content Secure 2.0.0.0. Service, Mobile, and export remain untested. Value Shift and Synchronized Ring show final digits immediately in Desktop; counting requires browser scripts, which Secure strips.

[Compatibility and release QA record](qa/COMPATIBILITY.md) · [Automated checks](https://github.com/NV7777-svg/ugoki-labs/actions)

## Repository structure

Static files for GitHub Pages. No build step and no API keys.

```
ugoki-labs/
├── index.html                 Home
├── library/                   37-study motion library
├── playground/                Timing, color, and sample-data editor
├── power-bi/                  Recipes, walkthroughs, compatibility
├── templates/                 PBIP kits, PowerPoint, starter pack
├── docs/                      Implementation and usage notes
├── *.js / *.css               Page logic and styles
├── vendor/                    GSAP, ScrollTrigger, CustomEase
└── assets/
    ├── home.png, library.png, playground.png,
    │   power-bi.png, templates.png, docs.png
    ├── ugoki-preview-studio.svg
    ├── ugoki-preview-nightshift.svg
    ├── ugoki-motion-cover.webp
    ├── examples/              Walkthrough posters, video, captions
    ├── ugoki-powerbi-template-pack.zip
    ├── UGOKI-Motion-Keyframes.pptx
    ├── UGOKI-PowerPoint-Source.zip
    ├── UGOKI-Starter-Pack.zip
    ├── UGOKI-Native-Validation-Checklist.md
    └── secure/                20 public Power BI motion packs
        ├── action-feedback.zip
        ├── bar-update.zip
        ├── calendar-reveal.zip
        ├── card-sequence.zip
        ├── direction-change.zip
        ├── event-progress.zip
        ├── exception-cue.zip
        ├── filter-chips.zip
        ├── focus-sweep.zip
        ├── line-reveal.zip
        ├── metric-focus.zip
        ├── phrase-marker.zip
        ├── rank-shift.zip
        ├── segment-reveal.zip
        ├── share-reveal.zip
        ├── sliding-selection.zip
        ├── soft-settle.zip
        ├── staggered-bars.zip
        ├── synchronized-ring.zip
        └── value-shift.zip
```

The 20 ZIP names match the 20 **report candidate** study IDs in `studies.js`. The other 17 library studies are walkthroughs for browser or PowerPoint use and do not ship a Secure pack.

## The 20 Power BI motion packs

Each pack is a public ZIP under [`assets/secure/`](assets/secure/). Open a study in the [Library](https://nv7777-svg.github.io/ugoki-labs/library/) and use **Download Power BI files (ZIP)**, or download the archive directly.

Every pack includes:

| File | Role |
| --- | --- |
| `README.md` | Pack-specific size, slicer, and Desktop notes |
| `sample-motion.dax` | DAX measure that returns the animated HTML/CSS sample |
| `sample-motion.html` | Same sample as standalone HTML for browser preview |
| `sample-static.dax` | Static fallback measure with animation turned off |
| `sample-static.html` | Static HTML fallback |

Nineteen packs also include slicer-ready files. **Action Feedback** is sample-only and does not include them.

| File | Role |
| --- | --- |
| `table.dax` | `UGOKI Sample` calculated table (14 rows: North/West × Day 1–7) |
| `measures.dax` | `UGOKI Actual`, `UGOKI Prior`, `UGOKI Target`, `UGOKI Change %`, `UGOKI Attainment %` |
| `data-bound.dax` | Measure that binds the visual to those sample measures and slicers |

Sample `.dax` / `.html` files use fixed values. Use `data-bound.dax` when the visual should follow Region or Day slicers.

### Pack catalogue

| Pack | Study | Category | What the motion does | Desktop status | Min. size |
| --- | --- | --- | --- | --- | --- |
| [`value-shift.zip`](assets/secure/value-shift.zip) | Value shift | Numbers | Move a KPI from its previous result to the new total | Partial — Desktop shows the final number immediately | 266 × 222 px |
| [`bar-update.zip`](assets/secure/bar-update.zip) | Bar update | Charts | Animate columns from previous heights to the next state | Motion verified | 266 × 222 px |
| [`sliding-selection.zip`](assets/secure/sliding-selection.zip) | Sliding selection | UI | Move a selection indicator between two labeled options | Motion verified | 266 × 222 px |
| [`calendar-reveal.zip`](assets/secure/calendar-reveal.zip) | Calendar reveal | Layout | Reveal a date grid outward from the selected day | Motion verified | 266 × 240 px |
| [`synchronized-ring.zip`](assets/secure/synchronized-ring.zip) | Synchronized ring | Numbers | Draw a progress arc and count the center value together | Partial — Desktop shows the final number immediately | 266 × 222 px |
| [`soft-settle.zip`](assets/secure/soft-settle.zip) | Soft settle | UI | Settle a new state with a restrained spring | Motion verified | 266 × 222 px |
| [`event-progress.zip`](assets/secure/event-progress.zip) | Event progress | Numbers | Show elapsed schedule time beside a clear status | Motion verified | 266 × 222 px |
| [`exception-cue.zip`](assets/secure/exception-cue.zip) | Exception cue | Focus | Emphasize one overdue item, then keep it readable | Motion verified | 266 × 222 px |
| [`metric-focus.zip`](assets/secure/metric-focus.zip) | Metric focus | Focus | Keep context numbers while making one KPI prominent | Motion verified | 266 × 222 px |
| [`phrase-marker.zip`](assets/secure/phrase-marker.zip) | Phrase marker | Focus | Bring one phrase forward without hiding the rest | Motion verified | 266 × 222 px |
| [`direction-change.zip`](assets/secure/direction-change.zip) | Direction change | Numbers | Make a trend reversal unambiguous with a restrained flip | Motion verified | 266 × 222 px |
| [`share-reveal.zip`](assets/secure/share-reveal.zip) | Share reveal | Charts | Reveal category contribution on a zero-to-total scale | Motion verified | 266 × 222 px |
| [`line-reveal.zip`](assets/secure/line-reveal.zip) | Line reveal | Charts | Draw a time series left to right and leave the chart intact | Motion verified | 266 × 222 px |
| [`staggered-bars.zip`](assets/secure/staggered-bars.zip) | Staggered bars | Charts | Reveal bars in reading order, then emphasize the maximum | Motion verified | 266 × 222 px |
| [`rank-shift.zip`](assets/secure/rank-shift.zip) | Rank shift | Charts | Reorder ranked categories while keeping identity and scale | Motion verified | 266 × 222 px |
| [`segment-reveal.zip`](assets/secure/segment-reveal.zip) | Segment reveal | Charts | Reveal a part-to-whole chart with proportional segments | Motion verified | 266 × 222 px |
| [`filter-chips.zip`](assets/secure/filter-chips.zip) | Filter chips | UI | Stagger active selections in, then retire them in reverse | Motion verified | 266 × 222 px |
| [`action-feedback.zip`](assets/secure/action-feedback.zip) | Action feedback | UI | Show pending and complete feedback; the sample does not save | Motion verified | 266 × 222 px |
| [`focus-sweep.zip`](assets/secure/focus-sweep.zip) | Focus sweep | Focus | Sweep once across a card to show where to look next | Motion verified | 266 × 222 px |
| [`card-sequence.zip`](assets/secure/card-sequence.zip) | Card sequence | Layout | Introduce related KPIs in reading order | Motion verified | 266 × 222 px |

Direct download example: [https://nv7777-svg.github.io/ugoki-labs/assets/secure/metric-focus.zip](https://nv7777-svg.github.io/ugoki-labs/assets/secure/metric-focus.zip)

## Quickstart: use a motion pack in Power BI

These steps follow the pack READMEs, the Library download notes, and the [Docs](https://nv7777-svg.github.io/ugoki-labs/docs/) DAX guide. Validate in your own report before publishing.

### 1. Preview the study

1. Open the [Library](https://nv7777-svg.github.io/ugoki-labs/library/).
2. Filter **Status** to a report candidate, or search by name.
3. Replay the browser preview. Browser HTML can use scripts; Power BI Secure cannot.

### 2. Download and extract the pack

Download the matching ZIP from [`assets/secure/`](assets/secure/) or from the study dialog. Extract it locally. Read that pack’s `README.md` first.

### 3. Try the fixed sample

1. In Power BI Desktop, add **HTML Content Secure** from AppSource if your organization allows it. Confirm the installed edition. This lab was tested with Secure 2.0.0.0.
2. Create a new measure and paste the full contents of `sample-motion.dax`.
3. Add that measure to the visual **Values** role. Start with one measure and no grouping.
4. Use a dark background (`#20242A`). The samples use light text.
5. Under Content formatting, set **On data update** to **Preserve unchanged content** so the motion does not play twice on first visit.
6. Size the visual to at least **266 × 222 px**, or **266 × 240 px** for Calendar Reveal. Narrow visuals can clip.
7. Keep a native Card or table beside the HTML visual as an accessible fallback.
8. If motion is unavailable or styles are stripped, paste `sample-static.dax` instead.

`sample-motion.html` is for opening the same sample in a browser. It is not a paste-ready Power BI visual.

### 4. Bind the visual to slicers

Skip this section for Action Feedback.

1. **Modeling → New table.** Paste `table.dax` (`UGOKI Sample`).
2. Create each measure in `measures.dax` separately with **New measure**.
3. Create one more measure from `data-bound.dax`.
4. Put the data-bound measure in the HTML Content Secure **Values** role.
5. Add **Region** and **Day** slicers and confirm the visual updates with filter context.
6. Compare totals with a native card: all regions **1,890** actual / **1,780** prior / **2,030** target; **+6.18%** change; **93.10%** attainment.

Replace the sample table, column names, and measure names with your model after the sample works.

### 5. Check the known limits

- Secure strips scripts. Value Shift and Synchronized Ring therefore show the final number immediately in Desktop.
- Action Feedback only simulates a save. No data is written.
- Regenerated static files need a Desktop recheck.
- Service, Mobile, export, reduced motion, screen readers, and light backgrounds still need checks in your environment.
- Prefer native visuals for auditable KPIs. Use HTML/SVG motion only after the native number is confirmed.

The downloadable checklist is [`assets/UGOKI-Native-Validation-Checklist.md`](assets/UGOKI-Native-Validation-Checklist.md).

## Other downloads

| Asset | Path | Notes |
| --- | --- | --- |
| Studio + Nightshift PBIP kits | [`assets/ugoki-powerbi-template-pack.zip`](assets/ugoki-powerbi-template-pack.zip) | Editable projects, themes, synthetic CSV, 8 measures, 10 visuals each |
| PowerPoint Morph keyframes | [`assets/UGOKI-Motion-Keyframes.pptx`](assets/UGOKI-Motion-Keyframes.pptx) | 13 slides, six Morph pairs; played in PowerPoint 16.0.20430 |
| PowerPoint build source | [`assets/UGOKI-PowerPoint-Source.zip`](assets/UGOKI-PowerPoint-Source.zip) | Source used to build the keyframe deck |
| Browser starter pack | [`assets/UGOKI-Starter-Pack.zip`](assets/UGOKI-Starter-Pack.zip) | Rise and Count standalone HTML samples |
| Rise / Count samples | [`assets/rise-sample.html`](assets/rise-sample.html), [`assets/count-sample.html`](assets/count-sample.html) | Browser-only HTML |

Open PBIP projects on a copy in Power BI Desktop. Keep the extracted folder structure intact. Studio filters: Region and ProductLine. Nightshift filters: Team and Shift.

## Companion project: Power BI Motion Lab

UGOKI Labs is the motion-design portfolio: browser studies, Secure packs, recipes, and report kits.

[Power BI Motion Lab](https://github.com/NV7777-svg/power-bi-motion-lab) is the companion software project: a library of animation patterns with a timeline player and copyable DAX.

- Repository: [https://github.com/NV7777-svg/power-bi-motion-lab](https://github.com/NV7777-svg/power-bi-motion-lab)
- Live site: [https://nv7777-svg.github.io/power-bi-motion-lab/](https://nv7777-svg.github.io/power-bi-motion-lab/)

Use UGOKI Labs to study report motion and download the 20 Secure packs. Use Motion Lab to browse a larger pattern set, scrub a timeline, or convert an animated PowerPoint slide into a DAX measure.

## Local preview and hosting

GitHub Pages publishes this repository from the root of `main` at `/ugoki-labs/`.

For local testing, serve the parent directory so this folder is available as `ugoki-labs`:

```bash
# from the parent of this repository
python3 -m http.server 8000
# then open http://localhost:8000/ugoki-labs/
```

No build step is required. Site paths such as `/ugoki-labs/library/` expect that folder name.

## Usage

Sample downloads are for evaluation. No commercial or redistribution license is granted. Third-party fonts and GSAP retain their own notices and terms. Demo data is public or fictional. Power BI and PowerPoint are Microsoft products; UGOKI is independent and unaffiliated. See [Docs → Usage and attribution](https://nv7777-svg.github.io/ugoki-labs/docs/#license) for renderer-specific validation and usage guidance.

Built by [Vince Nguyen](https://www.linkedin.com/in/vincevvn/).
