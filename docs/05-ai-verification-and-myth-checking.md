# Using AI Without Outsourcing Your Judgment

AI can be a wonderful gardening companion. It can explain a seed packet in plain English, turn a pile of notes into a calendar, suggest a bed layout, and help you think through a pest problem at 9 p.m. when the extension office is closed. It can also be confidently wrong in a way that sounds exactly like expertise.

The skill this chapter teaches is not "prompt engineering." It is verification. You will learn how to ask better questions, how to read an answer for signs of trouble, how to check a claim against university extension sources, and how to decide when the evidence is good enough to act. The goal is not to mistrust everything. The goal is to trust the right things for the right reasons.

## What AI is, in plain English

A large language model is a prediction engine. It has learned patterns from a huge amount of text and generates a response that fits the pattern of your question. It does not have a soil thermometer, a weather station, or a memory of your garden. It does not know whether the sentence it produces is true. It knows whether the sentence is plausible.

That is why AI can be both useful and dangerous. Plausible sentences are often correct, especially for well-covered topics like "what does 'days to maturity' mean?" Plausible sentences can also be wrong, especially for local, time-sensitive, or safety-critical questions like "what is the last frost date in my county?" or "how much pesticide should I mix?"

Think of AI as a well-read intern who is fast, cheerful, and sometimes makes things up. You would not let the intern prescribe a pesticide. You might let the intern draft a calendar, and then you would check it.

## The source hierarchy

Not all sources are equal. For a beginner vegetable garden, a useful hierarchy is:

1. Your own soil test, weather observations, and garden records. These are local evidence.
2. Your county or state university extension service. These are public, research-based, and regionally written. They are the gold standard for home gardeners.
3. Federal sources such as USDA and NOAA/NWS for hardiness zones, climate data, and frost/freeze definitions.
4. Regional university extension publications from nearby states with similar climates. Useful, but check the region.
5. Seed companies and reputable gardening publishers. Good for variety descriptions and basic techniques, but they are selling seeds and may oversimplify.
6. Garden influencers, blogs, and social media. Can be inspiring and practical, but often anecdotal and unreviewed.
7. AI-generated answers without a verifiable source. Useful as a draft, not as evidence.

The hierarchy is not absolute. A local gardener with 30 years of experience may know something an extension publication does not. A seed company may have better variety-specific data than a generic extension guide. But when the claim affects your money, your soil, your health, or a pesticide, start higher in the hierarchy.

## The two-source check

For any claim that changes what you plant, when you plant it, or what you apply, find two independent sources. "Independent" means they are not copying each other. Two blog posts that quote the same press release are one source. A state extension guide and a regional extension pest-management page are two sources.

If the sources disagree, ask why. They may be using different frost thresholds, different regions, different crop varieties, or different years of data. Trust the source closest to your conditions, and note the disagreement in your journal. If you cannot find two sources, treat the claim as a hypothesis. You can still test it in a small corner of the garden, but do not bet the whole harvest on it.

## A verification workflow you can use every time

When an AI gives you a gardening claim, run this five-step check.

### 1. Write the claim as a sentence

Example: "Tomatoes should be planted outdoors two weeks after the last frost."

### 2. Classify the claim

Is it about timing, spacing, soil, pests, disease, pesticides, weather, or safety? Timing and local weather claims need local data. Pesticide claims need a label and a local extension source. Pest identification needs a diagnostic process, not a single answer.

### 3. Ask: what happens if this is wrong?

If the consequence is small, a quick check may be enough. If the consequence is losing the crop, contaminating soil, harming pollinators, or wasting a lot of money, slow down and verify more.

### 4. Check the source and the fit

Open the source. Is it a university extension publication, a government agency, a seed company, or an anonymous blog? Does it cover your region, crop, and growing conditions? Is it current? Does it distinguish between a home garden and a farm? Does it give a range rather than a false precision?

### 5. Record your confidence

Write one of three words in your journal: high, medium, or low. High means two strong sources agree and the local fit is good. Medium means one strong source or two weaker sources, with some uncertainty. Low means the claim is plausible but unverified. Act according to confidence. A low-confidence claim is a small experiment, not a whole-bed decision.

## Prompts that invite honesty instead of confidence

The default AI response is often too confident. You can change the shape of the answer by asking for uncertainty, alternatives, and verification steps.

### The clarifying-questions prompt

```text
Before you answer, ask me up to seven questions that would materially change your
recommendation. Focus on my climate, soil, sun, water, space, budget, and experience.
Do not give the final answer until I respond.
```

This is especially useful for bed planning and crop selection. It forces the AI to surface its assumptions.

### The source-type prompt

```text
For each recommendation, tell me what kind of source would verify it:
a university extension publication, a USDA or NOAA dataset, a seed company catalog,
or local experience. Do not invent a citation. If you are not sure, say "verify locally."
```

The AI may still invent a citation. That is why you check. But asking for the type of source makes the verification path clearer.

### The uncertainty prompt

```text
Give me your answer with three labels: what you are confident about, what is likely
but uncertain, and what I must verify locally. Explain what evidence would change your mind.
```

This is a good antidote to the "confident expert" voice.

### The alternatives prompt

```text
Give me three options: lowest cost, lowest effort, and highest chance of success in my
climate. For each, list the tradeoffs and the first thing that could go wrong.
```

A single recommendation hides tradeoffs. Three options make them visible.

### The red-team prompt

```text
Now act as a skeptical reviewer. Find the weakest part of your own plan.
What are you assuming about my frost dates, soil, sun, water, or pest pressure?
What would a local extension educator likely correct? Give me a revised plan.
```

This is one of the most useful prompts in the manual. It turns the AI from an authority into a draft reviewer.

### The no-pesticide-dosing prompt

```text
Do not give me a pesticide dose or a medical recommendation. If a pesticide might be
relevant, tell me the active ingredient category, the label is the law, and which local
extension source or diagnostic lab I should consult. Explain pollinator and pet risks.
```

AI should never be your source for a pesticide dose. Labels change, crops differ, and the consequences of a wrong dose can be serious. Read the label on the product in your hand, or ask a local expert.

## Reading an extension source like a gardener

Extension publications are written for real people, but they are not all the same. When you open one, look for:

- The region and climate. A Florida guide may not fit Minnesota. A high-desert guide may not fit the humid Southeast.
- The date. Horticulture recommendations change as varieties, pests, and products change.
- The crop and variety. A recommendation for a commercial field may not fit a 4-by-8-foot bed.
- The threshold. Does the source say "a few aphids are tolerable" or "treat at first sight"? Thresholds matter.
- The pesticide status. Is the product labeled for home gardens? Is it restricted? Does the source mention pollinators and re-entry intervals?
- The caveats. Good extension writing is full of "depends on," "in most years," and "check with your local office." That is not weakness; it is honesty.

If an extension page is too technical, look for a "home garden" version or call the office. Many extension services have Master Gardener helplines. You do not need to be an expert to ask a question. That is what they are for.

## Signs that an AI answer needs a second look

You do not need to fact-check every sentence. Watch for these red flags:

- A fake or vague citation. "According to a 2023 study by the University of..." with no title, author, or link is a warning.
- Absolute language. "Always," "never," "the best," "guaranteed." Gardening is full of conditions.
- A precise local date without local data. "Plant tomatoes on April 17" is suspicious unless the AI has your frost date and a source.
- Confusing hardiness zones with frost dates. A zone is a winter minimum temperature, not a planting calendar.
- Outdated or restricted pesticides. AI may suggest products that are no longer labeled, restricted in your state, or dangerous for pollinators.
- Impossible timing. A 90-day crop started three weeks before frost is not going to make it without protection and luck.
- A diagnosis from a photo with no differential. "This is definitely early blight" is a red flag. A good answer lists possibilities and what to check.
- A home remedy presented as science. "Epsom salts cure blossom-end rot" is a common example.
- A recommendation that ignores your constraints. If you said you have 10 minutes a week and the AI plans a 20-plant garden, it was not listening.

When you see a red flag, ask a follow-up: "What is the evidence for that? What local source would confirm it? What would change your answer?" If the AI cannot give you a verifiable path, downgrade the claim.

## Privacy and safety

You do not need to give an AI your full address, phone number, email, account passwords, or financial information to plan a garden. Use a nearby town, your USDA zone, and your frost dates. Do not upload photos that show your house number, license plate, or other people without permission. Do not paste in medical information. If you are using a tool that stores conversations, assume the conversation may be reviewed or used to improve the service unless you have checked the privacy policy.

For pesticide questions, do not rely on AI for safety. Read the label. Call your extension office. Keep children and pets away from treated areas according to the label. Store products in their original containers, locked away. Never mix products unless the label says to.

## Myth-checking exercises

A myth is a claim that sounds true because it is repeated. The exercises below are designed to practice the verification workflow. For each one, write the claim, find two sources, decide what is true, what is partly true, and what depends on context. Then write what you will do in your garden. The printable version is at [myth-check](../site/printables/myth-check.html).

### Myth 1: "Add sand to clay soil to improve drainage."

What is the claim? Sand is a large particle, clay is a small particle, so mixing them makes a well-drained soil.

What do the sources say? University of Maryland Extension says adding sand to clay is tricky and typically not recommended. Colorado State University Extension says adding sand to clayey soil can create concrete-like properties unless you add enough sand to replace a large fraction of the soil. Oregon State University Extension says no amount of sand added to clay will change its texture; organic matter is the better tool.

Verdict: Mostly false for a home garden. Small amounts of sand can make clay denser. Add organic matter, keep the soil covered, and avoid working it wet.

What will you do? If my soil is heavy clay, I will add compost and mulch, consider a raised bed for sensitive crops, and get a soil test before adding anything else.

### Myth 2: "Epsom salts cure blossom-end rot."

What is the claim? Blossom-end rot is a calcium problem, and Epsom salts add magnesium, which helps calcium uptake.

What do the sources say? Blossom-end rot is a calcium deficiency in the fruit, but it is usually caused by inconsistent watering, drought stress, root damage, or too much nitrogen, not by a lack of magnesium. University of Maryland Extension, Oregon State University Extension, Iowa State University Extension, and Clemson Extension all emphasize even moisture, mulch, and avoiding over-fertilization. Foliar calcium sprays are generally ineffective because calcium does not move well into the fruit. Epsom salts are not a recommended cure.

Verdict: False as a cure. The real fix is water management and soil testing if the problem persists.

What will you do? I will water deeply and evenly, mulch, avoid high-nitrogen fertilizer, and remove affected fruit. I will not spray Epsom salts as a cure.

### Myth 3: "Marigolds repel all garden pests."

What is the claim? Plant marigolds near vegetables and pests will stay away.

What do the sources say? University of Minnesota Extension says marigolds are one of the most promoted companion plants, but "sometimes yes and sometimes no." Some studies show reductions in thrips on tomatoes; claims about Colorado potato beetles are not supported. UMass Amherst Extension says marigolds can suppress root-knot nematodes when grown as a cover crop and tilled into the soil, not simply planted beside a crop. Washington State University Extension warns that companion-planting claims are often pseudoscientific.

Verdict: Partly true for specific pests under specific conditions; false as a universal repellent.

What will you do? I will grow marigolds for diversity and beauty, not as a substitute for spacing, rotation, and monitoring. If I have a specific pest, I will check a local extension source.

### Myth 4: "You can tell the last frost date from your USDA hardiness zone."

What is the claim? Zone 6 means a certain last frost date.

What do the sources say? The USDA Plant Hardiness Zone Map is based on average annual minimum winter temperatures, not spring frost dates. Two gardens in the same zone can have different last-frost dates because of elevation, water, buildings, and microclimate. University of Maryland Extension and NOAA/NWS both publish frost-date information separately from hardiness zones.

Verdict: False. Use local frost-date data and a local planting calendar.

What will you do? I will look up my average last and first frost dates from an extension or weather source and write them in my calendar. I will use the hardiness zone for perennial survival, not annual planting dates.

### Myth 5: "Water tomatoes every day."

What is the claim? Tomatoes need daily water.

What do the sources say? Established garden tomatoes usually prefer a deep soak once or twice a week, depending on weather and soil, rather than a little water every day. Daily shallow watering encourages shallow roots and can promote disease. Containers are different; they may need daily water in heat. University extension guides generally recommend about 1 to 1.5 inches of water per week for tomatoes in the ground, adjusted for rainfall and soil.

Verdict: False as a universal rule. Water deeply and less often in the ground; check containers daily.

What will you do? I will water deeply, mulch, and check the soil moisture with my finger or a trowel before watering. I will adjust for containers and heat.

### Myth 6: "AI is a gardening expert."

What is the claim? An AI assistant can tell you exactly what to do in your garden.

What do the sources say? AI can generate plausible text, but it does not have local weather, soil, or pest data unless you provide it. It can invent citations, confuse regions, and give outdated pesticide advice. University extension services exist precisely because local, research-based advice matters.

Verdict: False. AI is a useful draft assistant, not an authority.

What will you do? I will use AI to ask better questions and draft plans, then verify with extension sources, my own observations, and local experts. I will write down what I checked.

## Build a personal source shelf

You do not need to bookmark the entire internet. Build a short shelf of sources you trust for your region:

- Your state extension vegetable gardening page.
- Your state extension pest-management page.
- Your state extension soil-testing page.
- Your local NWS office frost/freeze page.
- The USDA hardiness zone map.
- One or two regional extension publications for crops you grow.
- A diagnostic lab or Master Gardener helpline.

Write the links in your journal or on the printable source page. When an AI gives you a claim, start with this shelf. If the shelf does not cover the question, search for a university extension publication with the crop and the region in the query.

## An AI conversation log

Keep a short log of AI conversations that changed what you did. You do not need to save every chat. Record:

- Date.
- Question or prompt.
- The main recommendation.
- What source you used to verify it.
- What you decided.
- What happened.

This log turns AI from a magic answer machine into a documented assistant. It also helps you notice when the AI is consistently wrong about your garden. Maybe it underestimates your frost risk, or overestimates how much sun you have, or recommends a crop that always fails in your soil. That is useful information.

## When not to use AI

Do not use AI as the final word for:

- Pesticide selection, mixing, or dosing.
- Medical or poisoning questions.
- Soil contamination or lead exposure.
- Identifying a regulated invasive pest or disease.
- Weather safety decisions.
- Legal or property questions.
- Anything where a wrong answer could harm a person, a pet, or an ecosystem.

In those cases, use AI to help you find the right human expert, not to replace them. "Who should I call about a suspected invasive pest in my county?" is a fine AI question. "Should I spray this?" is not.

## The point is not certainty

You will never have perfect information in a garden. The weather will surprise you. A pest will arrive early. A variety will underperform. The goal is not to eliminate uncertainty. The goal is to make decisions you can explain, record, and learn from.

AI can help you think. Extension sources can help you check. Your journal can help you remember. The three together are a powerful beginner toolkit. The AI alone is not.

Next: [The journal and the season review](06-journal-and-season-review.md).

For the printable myth-check worksheet, see [myth-check](../site/printables/myth-check.html). For the source shelf, see [references](references.md).
