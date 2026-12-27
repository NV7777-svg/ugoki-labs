# UGOKI Labs — compatibility and release record

For the current v21 source snapshot. This is a creative showcase, not a certification or commercial release. Source of evidence: [native checklist](../assets/UGOKI-Native-Validation-Checklist.md), [README catalogue](../README.md#the-20-power-bi-motion-packs), and [Power BI compatibility notes](https://nv7777-svg.github.io/ugoki-labs/power-bi/#compatibility).

## Host evidence

| Asset | Browser (standalone) | Power BI Desktop | Power BI Service | Power BI Mobile | Power BI export |
|---|---|---|---|---|---|
| 37 library studies | Browser previews available | See separate Secure packs; standalone HTML is not paste-ready | Not tested | Not tested | Not tested |
| 20 Secure packs | HTML samples and static alternatives | 18 motion verified; 2 partial (Value shift and Synchronized ring display final digits immediately) | Not tested | Not tested | Not tested |
| 8 implementation recipes | Preview concepts | 8 verified, including static and native implementations | Not tested | Not tested | Not tested |
| 2 PBIP kits | Illustrative layout previews | Both verified | Not tested | Not tested | Not tested |
| 17 walkthrough-only studies | Browser/presentation only | Not represented as native Power BI motion | Not applicable | Not applicable | Not applicable |

Desktop evidence was recorded with Windows Power BI Desktop 2.157.879.0 and HTML Content Secure 2.0.0.0. PowerPoint 16.0.20430 played all six Morph transitions; Fade fallback remains untested. A browser/CDN check does not establish Power BI host support. Mobile browser viewport testing is not Power BI Mobile testing.

## Release gate

1. Run the automated repository QA and browser smoke checks (see below); resolve failures before merging changes.
2. Verify published Pages links and downloads after deployment.
3. For any changed DAX, kit, or motion pack, re-run relevant Desktop tests using fictional data. Compare visible numbers with native measures, including blanks, zero denominators, slicers, sizing and accessibility. Recheck all modified hosts rather than reusing old evidence.
4. Service, native Mobile, PDF/PPT export: only test using authorized synthetic copies. Record exact app version, edition and export format. Verify navigation, refresh, filter context, timing/final render, and readable static fallback. Test each separately and retain screenshots or output files.
5. Record source commit, date, asset IDs, host and renderer versions, expected/actual results, evidence, verdict (pass/partial/fail/not tested), known limits and follow-up. Update the README/site status only after evidence supports it. Preserve evaluation-only terms.

## Browser QA

Run the same checks locally as GitHub Actions:

```sh
python -m pip install playwright==1.51.0
python -m playwright install chromium
python qa/check.py
# From the parent directory, serve the repository as /ugoki-labs/
python -m http.server 8000
# In a second shell, from the repository:
python qa/browser.py http://localhost:8000/ugoki-labs/
```

The static gate validates six HTML routes, internal links and fragment targets, referenced resources, 20 Secure ZIPs with required files, native template and PowerPoint archives, and JavaScript syntax. The browser gate checks navigation, search/reset, study detail/replay/source, download control and real archive bytes, Playground input validation and preview toggling, the recipe index and mobile menu. Browser smoke is Chromium-only and does not certify real Power BI hosts, screen reader behavior, animation timing or all chart states.

Current version is unchanged by this record. New QA files do not alter the site assets, studies, original voice narration, or usage terms.
