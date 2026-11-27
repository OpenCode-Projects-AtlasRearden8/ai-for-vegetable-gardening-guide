# The First Bed: A Beginner's AI-Assisted Vegetable Garden Manual

Welcome. This is the Markdown edition of a small, practical manual for first-time backyard vegetable gardeners. It is written for people who want to grow a few reliable meals, not a perfect show garden, and who want to use AI as a careful assistant rather than an authority.

## Start with the chapter that matches your day

- [Start here: the first bed](01-start-here.md) — choose a site, a bed, a soil plan, and a short crop list.
- [Frost dates and the planting calendar](02-frost-dates-and-planting-calendar.md) — understand frost probabilities, soil temperature, succession sowing, and fall timing.
- [Bed planning and crop rotation](03-bed-planning-and-crop-rotation.md) — fit crops into a real bed, use plant families, and rotate without a perfect farm plan.
- [Pests and problems without panic](04-pests-and-problems.md) — identify before treating, use IPM, and know when to call for help.
- [Using AI without outsourcing your judgment](05-ai-verification-and-myth-checking.md) — prompts, source hierarchy, red flags, and myth-checking exercises.
- [The journal and the season review](06-journal-and-season-review.md) — keep a low-effort record and turn it into next year's plan.

## Printable tools

- [Printable planting calendar](../site/printables/planting-calendar.html)
- [Printable journal pages](../site/printables/journal-pages.html)
- [Printable myth-check worksheet](../site/printables/myth-check.html)

## The static website

The website is a companion to the Markdown manual. Start at [site/index.html](../site/index.html), or open the [start-here page](../site/start-here.html). The site includes short chapter guides, a source shelf, and the printable pages.

## The frost-date helper

The project includes a small, tested command-line helper:

```bash
node tools/frost-date.js --last-frost 2026-05-10 --crop tomato
node tools/frost-date.js --last-frost 2026-05-10 --first-frost 2026-10-05 --crop lettuce
node tools/frost-date.js --list
```

It does arithmetic on the dates you provide. It does not know your microclimate or the forecast. Verify the output against a local extension planting calendar.

## The source shelf

The [source shelf](references.md) lists university extension pages, USDA and NOAA resources, and diagnostic services used in this manual. Use it as a starting point, then find the page for your state and region.

## A note on confidence

AI can be useful and wrong at the same time. Every chapter assumes you will check local, authoritative sources before acting on a claim that affects what you plant, when you plant it, or what you apply. The manual is educational. It is not a substitute for a soil test, a diagnostic lab, a pesticide label, or a local extension educator.

Copyright (c) 2026 Asdale Dynamics, LLC. Licensed under the MIT License.
