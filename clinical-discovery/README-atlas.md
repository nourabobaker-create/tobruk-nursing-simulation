# Nursing Pocket Atlas — أطلس التمريض المصوّر

Version 0.1 · 9 October 2026 · Educational review draft

Independent of courses and examinations. Contains 33 separate illustrated entries and 18 chart/documentation guides. This replaces the previous clinical-discovery interface at the same hub entrypoint; legacy content files need not be deleted.

## Files
- `index.html`: interface and privacy copy.
- `atlas-items.js`: bilingual illustrated entries and source links.
- `atlas-charts.js`: chart fields, synthetic examples, explanations, pitfalls and references.
- `atlas-art.js`: original lightweight schematic SVG illustrations.
- `atlas-app.js`: browsing, filters, chapter navigation, chart explanations, local notes/bookmarks, export, printing, optional feedback and selective English pronunciation.
- `atlas.css`: responsive bilingual notebook design and print rules.

## Editing
Bilingual strings use `English|العربية`. IDs must be unique and remain stable because they identify deep links, saved notes and feedback. Each chart row must have as many cells as its fields. Source IDs in `refs` refer to `ATLAS_SOURCES`. Never enter real patient data. Maintain the fictional-example label. Change the version/cache query on release. The generated examples are original teaching forms, not replicas of local hospital forms. GCS, NEWS2 and the WHO checklist link to original official materials instead of pretending to reproduce an approved tool.

## Safety and privacy
No account, grades, prescription functions, patient-record storage, analytics or tracking events. Personal notes and bookmarks remain in localStorage on the same browser; clearing browser storage removes them. Text export creates a user-controlled backup. Optional Google Forms feedback prefills only page ID, section and version, not local notes, personal identifiers or browsing history. The external form and its provider have their own privacy arrangements. Existing feedback form configuration is reused; no form settings were changed. Clinical content is source-checked but has not been approved by a local clinical reviewer. Adult illustrative data are not paediatric reference ranges. Device drawings are for recognition, not operating instructions.

## Availability
Core pages use only these local files, without external libraries, fonts or image requests. They can be opened from an extracted folder. Source links and submitting feedback require internet; browser pronunciation availability varies. No service worker is installed and the hub's existing caching policy is not changed.

## Content rights
Original educational text, schematic illustrations and original teaching forms are shared under CC BY-NC-SA 4.0. References and official external tools keep their respective rights and conditions. Citation is not endorsement. Preserve Faculty of Nursing, Tobruk University attribution. Do not remove the educational/review status.

## Release notes
- 2026-12-06 · 0.3.1 · Added `chart-daily-weight`, an original fictional adult daily weight record with bilingual field explanations and a worked comparison of morning and afternoon readings. Source: American Heart Association, *Physical Changes to Report for Heart Failure*. Uses the existing atlas chart illustration and educational review status.
- 2026-12-07 · 0.3.2 · Added `peak-flow-meter` in Medical devices, with an original Faculty schematic under the atlas CC BY-NC-SA 4.0 licence, a fictional three-reading example, and a link to the inhaler card. Clinical reference: NHS, *Peak flow test*. No third-party artwork used.
- 2026-12-08 · 0.3.3 · Added `chart-bladder-diary`, an original four-event diary distinguishing measured toilet voids, urgency, and leakage. Includes bilingual field explanations, a worked subtotal, and a link to the existing fluid balance guide. Reference: NIDDK, *Your Daily Bladder Diary*. Uses existing atlas artwork; the linked form is not reproduced.
- 2026-12-12 · 0.3.4 · Added `volume-incentive-spirometer` in Medical devices. The bilingual worked example distinguishes a 1000 mL inspiratory volume from a 1500 mL practice goal and links to the peak flow meter. The Faculty schematic is original atlas artwork under CC BY-NC-SA 4.0. References: Memorial Sloan Kettering Cancer Center and NHS.
- 2026-12-13 · 0.3.5 · Added `chart-sleep-diary` with two original fictional overnight entries and bilingual explanations of time in bed, time to fall asleep, awakening count and total minutes awake. The worked comparison uses the existing atlas chart format and artwork. Reference: NHLBI, *Sleep Diary*.
- 2026-12-14 · 0.3.6 · Added `graduated-medicine-cup` in Clinical tools. An original Faculty illustration and bilingual worked example show how to read the 12.5 mL water level between numbered graduations. The drawing uses the atlas CC BY-NC-SA 4.0 licence. Reference: American Academy of Pediatrics, *How to Use Liquid Medicines for Children*.
- 2026-12-15 · 0.3.7 · Added `chart-food-intake`, an original bilingual food record with unequal offered portions, a worked comparison and an unknown snack intake. Uses existing atlas chart artwork. Reference: Salisbury NHS Foundation Trust, *Food Record Chart*.
- 2026-12-16 · 0.3.8 · Added `single-point-cane` in Moving & transferring. An original Faculty schematic compares grooved and worn rubber tips in a bilingual recognition exercise linked to the walking frame. Illustration under CC BY-NC-SA 4.0. Source: Wrightington, Wigan and Leigh NHS Foundation Trust, *Safety Guide to Walking Sticks and Fischer Walking Sticks*.
- 2026-12-17 · 0.3.9 · Added `chart-orthostatic-bp`, an original bilingual older-adult fall-risk example that compares each standing blood pressure with the lying baseline and keeps symptoms alongside each measurement. Links to the vital signs record and blood pressure cuff. Uses existing atlas artwork. Clinical reference: CDC STEADI, *Measuring Orthostatic Blood Pressure*.
- 2026-12-18 · 0.3.10 · Implemented: updated the existing `bp-cuff` device card with a bilingual cuff-label exercise for two fictional arm measurements, a legible range label on the original atlas schematic (CC BY-NC-SA 4.0), and links to the standing BP and vital signs records. References: Target:BP and CDC. Publication verification is recorded separately below.
  - Published and verified on 2026-12-18 ([student card](https://nourabobaker-create.github.io/tobruk-nursing-simulation/clinical-discovery/#bp-cuff), release commit d127ed3). The public Pages build displayed both languages, the 27–34 cm illustration, both example measurements, and the related records. The existing note and bookmark were retained in the browser test. Both linked source pages returned HTTP 200.
- 2026-12-19 · 0.3.11 · Implemented `chart-surgical-drain-output` in Charts & records. An original bilingual example follows two labelled JP drains from individual emptyings to separate daily totals and a nursing handover. Uses existing atlas chart artwork. Source: Memorial Sloan Kettering Cancer Center, *Caring for Your Jackson-Pratt Drain*.
  - Published and verified on 2026-12-19 ([student card](https://nourabobaker-create.github.io/tobruk-nursing-simulation/clinical-discovery/#chart-surgical-drain-output), release commit dc2b22d). Tested both languages, chart artwork, field explanations, blank/sample toggle and fluid-balance link in the public Pages release. The four entries yielded 30 mL for A and 15 mL for B. The original source opened successfully; the existing note and bookmark survived the browser test.
- 2026-12-20 · 0.3.12 · Implemented `jp-bulb-drain` in Medical devices. The bilingual recognition exercise identifies the tube, collection bulb and stopper on an original Faculty schematic under CC BY-NC-SA 4.0. The device and surgical drain record link to each other. Reference: Memorial Sloan Kettering Cancer Center, *Caring for Your Jackson-Pratt Drain*.
  - Published and verified on 2026-12-20 ([student card](https://nourabobaker-create.github.io/tobruk-nursing-simulation/clinical-discovery/#jp-bulb-drain), release commit c0db7c5). The public Pages build passed both language views, three figure labels and navigation in both directions. The linked clinical source opened successfully. A saved note and bookmark on the output record were retained. All seven student pages added or revised during 14–20 December opened at their expected titles.
