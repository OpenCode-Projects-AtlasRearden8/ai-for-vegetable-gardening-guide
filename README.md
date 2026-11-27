# The First Bed

A warm, plain-English beginner manual for first-time backyard vegetable gardeners who are drowning in seed packets and conflicting blog advice. Learn to plan a small bed, decode frost dates, rotate crops, troubleshoot pests without overconfidence, and verify AI answers with university extension sources.

Built and maintained by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC. Licensed under the MIT License.

## Who this is for

You have a small backyard, a patio, a rented strip of grass, or a community plot. You want to grow a few reliable meals. You have more enthusiasm than horticultural vocabulary, and you do not want to spend the season guessing. You may also want to use AI as a helper without letting it make decisions for you.

This manual is educational. It is not medical advice, a pesticide recommendation, or a substitute for a soil test, a diagnostic lab, or your local extension office.

## What is inside

- Six substantial Markdown chapters in `docs/`, each over 3,000 words.
- A static HTML companion site in `site/` with short chapter guides, a source shelf, and printable tools.
- A printable planting calendar, journal pages, and myth-check worksheet in `site/printables/`.
- A small, tested frost-date helper in `tools/frost-date.js`.
- Automated tests that run offline with Node's built-in test runner.
- A curated source shelf of university extension, USDA, NOAA, and diagnostic resources.

## Usage

These commands assume you are in the project folder. They require Node.js 18 or newer. No dependencies are installed and no network access is needed for the tests.

```bash
# 1. Run the automated tests
npm test

# 2. Start the local static site
npm start
```

Then open:

```text
http://127.0.0.1:8000/site/index.html
```

Stop the server with `Ctrl+C`.

You can also use any static file server. For example:

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/site/index.html`.

### Use the frost-date helper

```bash
node tools/frost-date.js --last-frost 2026-05-10 --crop tomato
node tools/frost-date.js --last-frost 2026-05-10 --first-frost 2026-10-05 --crop lettuce
node tools/frost-date.js --list
node tools/frost-date.js --help
```

The helper does arithmetic on the dates you provide. It does not know your microclimate, soil temperature, or the forecast. Verify the output against your state extension planting calendar and a soil thermometer.

### Read the manual

Start with [docs/index.md](docs/index.md). The recommended order is:

1. [Start Here: The First Bed](docs/01-start-here.md)
2. [Frost Dates and the Planting Calendar](docs/02-frost-dates-and-planting-calendar.md)
3. [Bed Planning and Crop Rotation](docs/03-bed-planning-and-crop-rotation.md)
4. [Pests and Problems Without Panic](docs/04-pests-and-problems.md)
5. [Using AI Without Outsourcing Your Judgment](docs/05-ai-verification-and-myth-checking.md)
6. [The Journal and the Season Review](docs/06-journal-and-season-review.md)

The [source shelf](docs/references.md) lists the extension and government sources used in the manual.

### Print the tools

Open the [printables page](site/printables.html) in the local site, or go directly to:

- [Planting calendar](site/printables/planting-calendar.html)
- [Journal pages](site/printables/journal-pages.html)
- [Myth-check worksheet](site/printables/myth-check.html)

Use your browser's Print command. The pages include print styles that hide navigation and keep the forms readable in black and white.

## Project structure

```text
.
├── docs/                  Markdown chapters and source shelf
├── site/                  Static HTML companion site
│   ├── assets/            Shared CSS
│   └── printables/        Printable calendar, journal, myth-check
├── tools/
│   ├── frost-date.js      Tested frost-date helper
│   └── serve.js           Dependency-free local static server
├── test/                  Offline Node tests
├── idea.md                Quality-gate idea statement
├── LICENSE                MIT License
├── package.json           Scripts and project metadata
├── README.md              This file
└── STATUS.md              Build and verification notes
```

## Testing and verification

`npm test` runs Node's built-in test runner. The tests check:

- The frost-date helper's date math, crop windows, CLI output, and error handling.
- The local static server's file resolution and path-traversal protection.
- That the six main chapters are each at least 3,000 words.
- That Markdown and HTML local links resolve to real files.
- That the README has a Usage section with runnable commands.
- That the LICENSE copyright line is exact.
- That the printable pages exist and include the expected sections.
- That no `.github/workflows` files are present.

The project is designed to work offline. `npm test` does not install packages or call external services.

## Source and AI policy

The manual treats AI as a draft assistant. It can explain, organize, and brainstorm, but it can also invent citations, confuse regions, and give unsafe advice. Every claim that affects what you plant, when you plant it, or what you apply should be checked against a local, authoritative source. The source hierarchy and verification workflow are in [the AI chapter](docs/05-ai-verification-and-myth-checking.md).

No secrets, API keys, or personal data are required or stored. The project is local-first and does not call any external API.

## License and credit

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

The manual and printables are educational materials from Asdale Dynamics, LLC. If you share or adapt them, keep the copyright and license notice.
