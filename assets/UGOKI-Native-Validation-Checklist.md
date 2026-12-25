# UGOKI Labs — native compatibility release checklist

Status: Tested in Power BI Desktop 2.157.879.0 on Windows with HTML Content Secure 2.0.0.0. Service, Mobile and export remain untested. All six Morph transitions played in PowerPoint 16.0.20430. Fade fallback remains untested. Use only the bundled fictional sample data. No customer, employer, or production data is required.

## Power BI Desktop — source projects
1. Extract the full PBIP template ZIP into an empty folder on a Windows computer with current Microsoft Power BI Desktop. Open copies of both project files. If prompted, enable the appropriate project/report format and record the Desktop version. Do not change the original ZIP.
2. Verify all ten native visuals and eight measures per report. Refresh and compare against the bundled expected totals. The embedded data must reconcile to the CSV: Studio 540 rows, Nightshift 810 rows.
3. Spot-check Studio revenue 2,843,499.84; target 2,814,982.21; gross profit 1,164,392.13; orders 25,570. Nightshift requests 21,584; completed 20,508; on-time completion 87.42%; average repair hours 2.527; latest open 47; latest overdue 15. Refer to the included expected totals for all measures.
4. Exercise Region/ProductLine/Date filters and Team/Shift/Date filters, respectively. Check latest-date snapshots, zero, missing and blank data, and focus, keyboard and accessibility.

## Implementation lab
Use the shared 14-row sample table in a separate local test file. Actual 1,890, prior 1,780, target 2,030; change 6.18%, attainment 93.10%. Validate North/West filters, blank and zero denominators and exported totals.
- Native KPI baseline, Native variance colors, Bookmark story states: validate all controls natively.
- Five HTML Content Secure candidates: test using the exact renderer edition/version; compare to native data and check sanitizer output, viewport, keyboard, reduced motion, filter/re-render, export and mobile.
- The 37 standalone HTML downloads include browser replay scripting and are NOT paste-ready native visuals. Of 20 report candidates, 18 are CSS/SVG adaptation candidates; two (Value shift, Synchronized ring) require JS interpolation for the countup. Secure strips scripts. Build and validate a static no-script alternative; do not switch renderer editions silently. The 17 walkthrough studies are intended for browser/presentation motion.

## PowerPoint
The package includes 13 slides, six Morph-by-object transitions on slides 3,5,7,9,11,13 with Fade fallback. Test slide pairs in a Morph-capable desktop PowerPoint Slide Show, verify object continuity/timing and no overlap; verify how fallback appears in unsupported versions. Package structure and static frame checks alone do not prove native playback.

## Service
Only after local checks, if approved, publish copies of the synthetic test reports to an authorized sandbox workspace. Run slicers, navigation, data refresh, keyboard, reduced-motion and export/mobile regression separately from Desktop. A Desktop pass is not a Service pass.

## Evidence log
Record asset; exact host and renderer version; test case; expected outcome; actual outcome; pass/fail/blocker; evidence image; date; owner; fix and re-test date.

## Commercial release gates
1. Complete the relevant native validation; label supported hosts and known restrictions per product.
2. Define final product contents, version, support limits, individual/team/client usage rights, refund policy and pricing. Obtain appropriate legal/business review.
3. Choose a real payment/fulfillment provider; configure accounts, tax, currency, secure hosted checkout and webhook-based entitlement verification. Never store card details or grant downloads from an unverified browser flag.
4. Run sandbox checkout, cancellation, duplicate/retried webhook, delivery, customer download recovery and refund/revocation tests. Confirm no real charge during testing.
5. Publish commercial access only after the owner approves final terms, payment provider setup and validated products.
