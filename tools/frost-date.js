#!/usr/bin/env node

"use strict";

const CROPS = Object.freeze({
  tomato: {
    label: "Tomato",
    family: "Solanaceae (nightshade)",
    kind: "warm",
    method: "transplant after the last frost",
    spring: [7, 21],
    fall: null,
    harvest: [60, 85],
    note: "Wait for soil at least 60 F and nights reliably above about 50 F. Harden off transplants for 7 to 10 days."
  },
  pepper: {
    label: "Pepper",
    family: "Solanaceae (nightshade)",
    kind: "warm",
    method: "transplant after the last frost",
    spring: [14, 28],
    fall: null,
    harvest: [60, 90],
    note: "Peppers sulk in cold soil. Warm soil and steady moisture matter more than an early start."
  },
  eggplant: {
    label: "Eggplant",
    family: "Solanaceae (nightshade)",
    kind: "warm",
    method: "transplant after the last frost",
    spring: [14, 28],
    fall: null,
    harvest: [65, 90],
    note: "Eggplant is the most cold-sensitive of the nightshades. Do not rush it outdoors."
  },
  cucumber: {
    label: "Cucumber",
    family: "Cucurbitaceae (gourd)",
    kind: "warm",
    method: "direct sow or transplant after the last frost",
    spring: [7, 21],
    fall: null,
    harvest: [50, 70],
    note: "Direct sowing usually beats transplanting. Protect young vines from wind and cold."
  },
  zucchini: {
    label: "Zucchini and summer squash",
    family: "Cucurbitaceae (gourd)",
    kind: "warm",
    method: "direct sow after the last frost",
    spring: [7, 21],
    fall: null,
    harvest: [45, 60],
    note: "One or two healthy plants feed most households. Sow a second small patch in early summer for a fall harvest."
  },
  bean: {
    label: "Snap bean",
    family: "Fabaceae (legume)",
    kind: "warm",
    method: "direct sow after the last frost",
    spring: [7, 21],
    fall: null,
    harvest: [50, 65],
    note: "Beans rot in cold, wet soil. Plant when the soil is at least 60 F and warming."
  },
  corn: {
    label: "Sweet corn",
    family: "Poaceae (grass)",
    kind: "warm",
    method: "direct sow after the last frost",
    spring: [7, 21],
    fall: null,
    harvest: [70, 100],
    note: "Plant in blocks, not single rows, for good pollination. Corn needs space and consistent water."
  },
  basil: {
    label: "Basil",
    family: "Lamiaceae (mint)",
    kind: "warm",
    method: "transplant after the last frost",
    spring: [7, 21],
    fall: null,
    harvest: [60, 80],
    note: "Basil hates cold. Pinch flower buds to keep leaves coming and harvest before the plant sets seed."
  },
  lettuce: {
    label: "Lettuce",
    family: "Asteraceae (aster)",
    kind: "cool",
    method: "direct sow or transplant",
    spring: [-42, -14],
    fall: [-84, -56],
    harvest: [30, 60],
    note: "Lettuce is a cool-season crop. In hot weather it bolts and turns bitter; shade cloth and succession sowing help."
  },
  spinach: {
    label: "Spinach",
    family: "Amaranthaceae (amaranth)",
    kind: "cool",
    method: "direct sow",
    spring: [-42, -14],
    fall: [-84, -56],
    harvest: [35, 50],
    note: "Spinach germinates in cool soil and bolts in heat. Sow early and again in late summer for fall."
  },
  pea: {
    label: "Pea",
    family: "Fabaceae (legume)",
    kind: "cool",
    method: "direct sow",
    spring: [-42, -14],
    fall: [-84, -56],
    harvest: [55, 70],
    note: "Peas tolerate cool soil but not soggy soil. Provide a trellis at planting time, not later."
  },
  carrot: {
    label: "Carrot",
    family: "Apiaceae (carrot)",
    kind: "cool",
    method: "direct sow",
    spring: [-28, 14],
    fall: [-84, -56],
    harvest: [60, 80],
    note: "Carrots need loose, stone-free soil and steady moisture to germinate. Thin seedlings so roots can size up."
  },
  radish: {
    label: "Radish",
    family: "Brassicaceae (mustard)",
    kind: "cool",
    method: "direct sow",
    spring: [-28, 14],
    fall: [-56, -35],
    harvest: [22, 35],
    note: "Radishes are fast and forgiving. Sow small patches every 2 to 3 weeks; harvest before they turn pithy."
  },
  kale: {
    label: "Kale",
    family: "Brassicaceae (mustard)",
    kind: "cool",
    method: "direct sow or transplant",
    spring: [-42, -14],
    fall: [-84, -56],
    harvest: [50, 70],
    note: "Kale sweetens after light frost. Row cover protects leaves from cabbage worms and flea beetles."
  },
  broccoli: {
    label: "Broccoli",
    family: "Brassicaceae (mustard)",
    kind: "cool",
    method: "transplant",
    spring: [-28, 14],
    fall: [-84, -56],
    harvest: [55, 75],
    note: "Broccoli is easier as a fall crop in many places. Harvest the main head before yellow flowers open."
  },
  onion: {
    label: "Onion",
    family: "Amaryllidaceae (onion)",
    kind: "cool",
    method: "transplant sets or seedlings",
    spring: [-42, 0],
    fall: null,
    harvest: [90, 120],
    note: "Onions grow best from sets or seedlings matched to your day length. Keep them weed-free and evenly watered."
  }
});

const ALIASES = Object.freeze({
  tomatoes: "tomato",
  peppers: "pepper",
  eggplants: "eggplant",
  cucumbers: "cucumber",
  squashes: "zucchini",
  squash: "zucchini",
  beans: "bean",
  peas: "pea",
  carrots: "carrot",
  radishes: "radish",
  onions: "onion",
  corns: "corn"
});

function parseISODate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`Use a date in YYYY-MM-DD format, got: ${value}`);
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || formatDate(date) !== value) {
    throw new Error(`That is not a real calendar date: ${value}`);
  }
  return date;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, days) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    throw new Error("addDays needs a valid Date");
  }
  if (!Number.isInteger(days)) {
    throw new Error("addDays needs a whole number of days");
  }
  const next = new Date(date.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function normalizeCropKey(value) {
  const key = String(value || "").trim().toLowerCase();
  return ALIASES[key] || key;
}

function getCrop(cropKey) {
  const key = normalizeCropKey(cropKey);
  const crop = CROPS[key];
  if (!crop) {
    const valid = Object.keys(CROPS).sort().join(", ");
    throw new Error(`Unknown crop "${cropKey}". Try one of: ${valid}`);
  }
  return { key, ...crop };
}

function windowFromOffset(baseDate, offset) {
  return {
    start: formatDate(addDays(baseDate, offset[0])),
    end: formatDate(addDays(baseDate, offset[1]))
  };
}

function calculatePlan(cropKey, lastFrostInput, firstFrostInput) {
  const crop = getCrop(cropKey);
  const lastFrost = parseISODate(lastFrostInput);
  const firstFrost = firstFrostInput ? parseISODate(firstFrostInput) : null;

  if (firstFrost && firstFrost.getTime() <= lastFrost.getTime()) {
    throw new Error("The first fall frost must be after the last spring frost.");
  }

  const plan = {
    crop: crop.key,
    label: crop.label,
    family: crop.family,
    kind: crop.kind,
    method: crop.method,
    spring: windowFromOffset(lastFrost, crop.spring),
    fall: null,
    harvest: crop.harvest,
    note: crop.note
  };

  if (crop.fall && firstFrost) {
    plan.fall = windowFromOffset(firstFrost, crop.fall);
  }

  return plan;
}

function listCrops() {
  return Object.keys(CROPS)
    .sort()
    .map((key) => ({
      key,
      label: CROPS[key].label,
      family: CROPS[key].family,
      kind: CROPS[key].kind
    }));
}

function usage() {
  return [
    "The First Bed frost-date helper",
    "",
    "Usage:",
    "  node tools/frost-date.js --last-frost 2026-05-10 --crop tomato",
    "  node tools/frost-date.js --last-frost 2026-05-10 --first-frost 2026-10-05 --crop lettuce",
    "  node tools/frost-date.js --list",
    "",
    "Options:",
    "  --last-frost YYYY-MM-DD   Your local average last spring frost date",
    "  --first-frost YYYY-MM-DD  Optional average first fall frost date",
    "  --crop NAME               Crop key, such as tomato, lettuce, pea, or kale",
    "  --list                    Show supported crops",
    "  --help                    Show this message",
    "",
    "The output is a planning window, not a guarantee. Check soil temperature,",
    "your local forecast, and a university extension source before planting."
  ].join("\n");
}

function formatPlan(plan) {
  const lines = [
    "THE FIRST BED — frost-date planting window",
    "",
    `Crop: ${plan.label} (${plan.family})`,
    `Season type: ${plan.kind === "warm" ? "warm-season" : "cool-season"}`,
    `Method: ${plan.method}`,
    `Spring window: ${plan.spring.start} to ${plan.spring.end}`,
    `Harvest estimate: ${plan.harvest[0]} to ${plan.harvest[1]} days after planting`
  ];

  if (plan.fall) {
    lines.push(`Fall window: ${plan.fall.start} to ${plan.fall.end}`);
  } else {
    lines.push("Fall window: not calculated from a spring frost date alone");
  }

  lines.push("", `Note: ${plan.note}`);
  lines.push(
    "",
    "Verify: check soil temperature, the local forecast, and a university",
    "extension source for your state. A frost date is a probability, not a promise."
  );

  return lines.join("\n");
}

function parseArgs(argv) {
  const options = { list: false, help: false };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }
    if (arg === "--list") {
      options.list = true;
      continue;
    }
    if (arg === "--last-frost" || arg === "--first-frost" || arg === "--crop") {
      const value = argv[index + 1];
      if (!value || value.startsWith("--")) {
        throw new Error(`Missing value after ${arg}`);
      }
      const key = arg.slice(2).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      options[key] = value;
      index += 1;
      continue;
    }
    throw new Error(`Unknown option: ${arg}`);
  }

  return options;
}

function main(argv) {
  try {
    const options = parseArgs(argv);

    if (options.help) {
      process.stdout.write(`${usage()}\n`);
      return 0;
    }

    if (options.list) {
      const rows = listCrops().map(
        (crop) => `${crop.key.padEnd(10)} ${crop.kind.padEnd(5)} ${crop.label}`
      );
      process.stdout.write(`Supported crops:\n\n${rows.join("\n")}\n`);
      return 0;
    }

    if (!options.lastFrost || !options.crop) {
      process.stderr.write(`${usage()}\n`);
      return 1;
    }

    const plan = calculatePlan(options.crop, options.lastFrost, options.firstFrost);
    process.stdout.write(`${formatPlan(plan)}\n`);
    return 0;
  } catch (error) {
    process.stderr.write(`Error: ${error.message}\n`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = {
  CROPS,
  addDays,
  calculatePlan,
  formatDate,
  formatPlan,
  getCrop,
  listCrops,
  main,
  parseArgs,
  parseISODate
};
