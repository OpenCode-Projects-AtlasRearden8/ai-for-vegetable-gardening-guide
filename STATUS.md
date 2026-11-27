# Status

Build date: 2026-11-27

## State

The First Bed is built and ready for local use. The manual, static site, printable tools, frost-date helper, and offline test suite are in place. Final verification is recorded below.

## Quality gate

`idea.md` contains the required labeled sections and ends with:

```text
VERDICT: BUILD
```

## Deliverables

- Six Markdown chapters in `docs/`, each at least 3,000 words.
- A Markdown manual index and annotated source shelf.
- A static HTML companion site in `site/` with ten pages.
- Three printable tools in `site/printables/`:
  - Planting calendar
  - Journal pages
  - Myth-check worksheet
- A dependency-free frost-date helper and local static server in `tools/`.
- Offline tests in `test/`.
- README with runnable Usage commands.
- MIT License with the exact Asdale Dynamics, LLC copyright line.

## Word counts

| Chapter | Words |
| --- | ---: |
| `docs/01-start-here.md` | 3862 |
| `docs/02-frost-dates-and-planting-calendar.md` | 3566 |
| `docs/03-bed-planning-and-crop-rotation.md` | 3116 |
| `docs/04-pests-and-problems.md` | 3154 |
| `docs/05-ai-verification-and-myth-checking.md` | 3192 |
| `docs/06-journal-and-season-review.md` | 3201 |

## Verification

Run these from the project root:

```bash
npm test
npm start
node tools/frost-date.js --last-frost 2026-05-10 --crop tomato
```

`npm test` checks the frost-date math and CLI, the static server, chapter length, local links, README Usage commands, the exact LICENSE line, printable sections, absence of stub markers, and absence of workflow files.

Verification result on 2026-11-27:

- `npm test`: 25 tests passed, 0 failed.
- All 10 site pages, 3 printable pages, and sampled Markdown docs returned HTTP 200 from the local server.
- The lettuce CLI example returned spring and fall windows and the expected verification reminder.
- All six chapter word counts passed the 3,000-word minimum.

## Known limits

- Frost dates are probabilities, not promises. The helper does arithmetic on the dates supplied; it does not know the local microclimate or forecast.
- The manual is educational and does not replace a soil test, a diagnostic lab, a local extension educator, or a pesticide label.
- The static site is designed for local use and does not include analytics, accounts, or external APIs.
- External sources were checked at build time. Extension URLs can change; the source shelf explains how to find current local guidance.

## Git

The project is initialized as a local git repository with one build commit. No remote is configured and nothing is pushed or published.
