# Forme Press — Issue Desk
An original fictional editorial magazine studio with six independently authored visual studies, eight original geometric illustrations and a functional local issue compositor. The 24-page model reserves four pages, leaving 20 editorial pages. Add, remove, reorder and change allocations; actual page ranges and capacity meter update and reject overflow. No actual printing, publishing, clients, contributors, commerce, forms, storage, upload or export.

The public [BRUTUS marketplace listing](https://www.framer.com/marketplace/templates/brutus/) informed only broad issue-led hierarchy and typographic grid conventions. No source, art, text or template was copied/acquired; this is independently authored static HTML/CSS/JS, not native Framer output.

Run `python3 tools/build.py`, `python3 tools/verify.py`, `node tools/model-check.mjs`. No reuse licence or package publication.

## Issue 01 art and reading

| Article | Section | Default allocation |
|---|---|---:|
| The margin speaks | Essay | 6 |
| A sequence of marks | Study | 4 |
| An opening spread | Essay | 4 |
| The quiet rhythm | Study | 6 |
| A note on folds | Note | 2 |
| End matter | Note | 2 |

These six original fictional pieces explore editorial rhythm, blank space, sequence and graphic composition. The independently authored geometric plates are not copied spreads or prints. The cover, six illustrations and favicon use an offset-print palette of warm paper, saturated red, graphite and a blue secondary register. Large grotesk letters, ruled margins and serif article text distinguish the cover from the practical issue desk.

## Local compositor

The simulated issue has exactly 24 total pages. Front matter pages 1–2 and back matter 23–24 are reserved. Twenty pages from 3 through 22 are available for fictional article allocations. The initial issue includes three articles totalling 14 editorial pages; total used is 18 including reserved matter, and six remain. An article may be allocated 2, 4, 6 or 8 pages. Add a new known article using its default allocation. The model refuses duplicates and any addition or allocation that would exceed 20 editorial pages. Invalid allocation requests normalize to the current value. Remove returns its pages to capacity. Up/down change the actual order of visible rows and their page ranges; the boundary buttons disable when a move cannot proceed. The live meter shows used/reserved capacity and textual remaining pages. A rejected edit leaves previous allocation unchanged with a clear status. Reset restores the original issue. No actual print, typesetting, publishing or export is performed; this is an illustrative local planning exercise, not production guidance.

```mermaid
flowchart LR
    A[Native add / move / allocation / remove controls] --> B[Normalize known article IDs]
    B --> C{Fits editorial page budget?}
    C -->|No| D[Keep prior model and explain]
    C -->|Yes| E[Ordered draft list]
    E --> F[Calculate sequential page ranges]
    F --> G[Actual ordered rows / progress / status]
```

## Source and editing

The catalogue JSON includes unique stable article IDs, original titles, section labels, default allocation, introductory text and three authored body paragraphs. The build script generates eight original SVGs, all article routes and a local ES module with catalogue data. A new article needs its own distinct concept, prose and original geometric plate. The model uses a fixed simulated page budget and default issue; changing it requires updating the explicit reserved ranges, tests and UI copy. The IDs must remain stable across the local catalogue. No author, real publication, subscribers, actual production service or commercial data is represented.

Set the project base URL in the source before deployment. It controls internal paths and canonical/sitemap. If previewing at root, temporarily use a root URL, regenerate and restore intended project path. The genuine browser runner mounts that source prefix automatically.

## Verification and accessibility

```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
BROWSER=google-chrome node tools/browser-check.mjs site
```

The static gate checks routes, unique IDs, labels/ARIA, local references, title, canonical/sitemap, noindex 404, original SVGs, exactly six desk rows and deterministic generated source. Model tests assert capacity, reserved numbering, normalization, allocation rejection, order and exact ranges. Synthetic DOM imports the actual generated app and checks real model-to-DOM ordering, focus restoration, add/remove, overflow and reset; it is not a browser claim. The HTTP gate verifies all generated file bytes. A genuine Chrome fixture runs 72 route×viewport×motion cases and real keyboard and touch interactions; it checks actual reordered elements, page ranges, capacity, focus, rejected changes, no storage and no external requests/downloads/errors. Existing Chrome is required; hosted execution passed on 2026-12-28.

All routes have one H1, main landmark and skip link. Native controls have labels; buttons have contextual accessible descriptions, and status is polite. Keyboard activation changes exactly the same draft state as pointer interaction. After a move, focus is restored to the same actionable control when possible. Reduced motion removes nonessential image transitions. With scripts disabled, normal article reading remains functional; the compositor is withheld with explanatory text.

The pinned Pages workflow separately deploys only after real browser and other checks pass; CodeQL scans JS/Python/Actions. No release, licence grant, registry, public submission, newsletter, subscription or external service exists. See [editor](docs/EDITOR.md), [design](docs/DESIGN.md), [interaction](docs/INTERACTION.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING.md), [SEO](docs/SEO.md) and [deployment](docs/DEPLOYMENT.md).

## Verified live issue desk

[Open Forme Press](https://brajesh31-dev.github.io/forme-press-issue-desk/). On 2026-12-28, source commit `4f7ed04508bfb6be0d1dcc54f0a0124761eec95f` passed [Pages](https://github.com/brajesh31-dev/forme-press-issue-desk/actions/runs/52285879748), [Verify](https://github.com/brajesh31-dev/forme-press-issue-desk/actions/runs/52285879817), and [CodeQL](https://github.com/brajesh31-dev/forme-press-issue-desk/actions/runs/52285879906). All 26 checked live resources matched generated bytes, and an unknown path returned the exact custom HTTP 404. In the real live desk, moving The margin speaks later placed A sequence of marks first at pages 3–6 and the margin essay at 7–12. Adding The quiet rhythm occupied pages 17–22 and filled the issue to 24/24. Trying to increase the margin allocation from six to eight pages was rejected with “Not enough editorial pages”, restoring the six-page selection and leaving the total unchanged. Reset restored 18/24 and the original first article. The four GitHub security alert lists had zero open findings at the check; one main branch and no open PRs/issues. This verifies the local fictional source preview, not actual publishing or reuse rights.
