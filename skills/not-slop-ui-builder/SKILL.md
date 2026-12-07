---
name: not-slop-ui-builder
description: Build a complete page, multi-page website, or web app from a user brief, including "create a website", "build an app", or "design a landing page". Ask one concise round of design-driving questions, then implement the agreed experience using functional visual hierarchy and direct copy.
---

# Not Slop UI Builder

## Clarify once

Offer to build when the user expresses an intent to create a UI. For a direct build request, use this workflow immediately. Honor the requested language throughout the deliverable, including navigation, form feedback, accessible names, dates, and downloaded files. Use the user's language when no other language is specified. For an underspecified build, ask one short batch before generating. Usually two or three questions are enough. Include a focused visual question when the answer could change the composition or the assets you can use. Ask only about answers that would materially change the build. Keep each question tied to one decision. Use ordinary language a client can answer. One representative example is enough to start. Ask for the actual destination of the main action and available evidence when those are unclear. Let the client delegate visual choices.

- Who uses this and what should they accomplish?
- Which pages, flows, data, assets, or integrations are essential?
- Do you have a product screenshot, portrait, photo, or reference we should use? If you have none, offer a concrete direction: for example, an editorial still life for a service, a working product view for software, or original project covers for a portfolio.

Adapt the questions to the domain. Use information already supplied. If the brief is complete or the user delegates choices, build immediately. After the answers, use reasonable defaults for remaining reversible choices and implement in the same turn. Provide a usable result and briefly disclose assumptions or external dependencies that affect use.

## Ground the design in current references

For a new public-facing site with creative latitude, do a short reference pass before proposing directions. Note the current month and year at run time, the site type, audience, and decision. Use ordinary web search, a browser, or public pages over HTTPS. No specialized connector is required. Start with a couple of live examples serving a similar audience and a reliable UX or accessibility source when relevant. Prefer a reference the client supplied. Inspect the actual first screen and path to the main action when available. Static HTML or search snippets alone cannot verify visual details.

Keep a short note with URLs, the date viewed, the specific observation, and the decision it changes. Distinguish the date a page was viewed from the date it launched. If discussing a trend this month, check dated evidence; a handful of currently live pages supports design observations, not a market-wide trend claim. Adapt the lesson to the brief with original assets, copy, and composition. If browsing is unavailable, state that in the handoff and rely on supplied references and established interaction patterns.

For the first viewport, write down what a visitor should recognize and what would make them want to continue. For a portfolio, introduce the person and role, use a concrete example to explain their craft, and give the reader a short path to a project. Reveal deeper implementation detail where the reader can try it.

## Art-direct the page before laying it out

Decide what the visitor should see first, what will make the offer credible, and how the first action fits beside that evidence. Choose a subject, composition, type scale, and palette that suit this particular brief. Design the first two sections together so the transition leads into the substance of the page.

Use supplied assets first. If the brief calls for photography or the page needs visual material, obtain usable licensed imagery or generate original images and integrate the actual files. Specify subject, light, framing, and space for the mobile crop. Store optimized local assets, preserve their aspect ratios, and record their origin when delivering. For product examples, build a working view or capture the real interface. Identify illustrations of fictional work where readers could mistake them for documentary evidence. If an asset tool is unavailable, choose a composition that can be delivered with the available materials.

## Choose a direction once per build

When the brief leaves meaningful creative freedom, sketch two to four coherent, **brief-specific** art directions before implementing one. Describe what each direction does to composition, imagery, type hierarchy, the transition to the next section, and the phone layout. Candidates must be visibly distinguishable at thumbnail size. A change of accent color alone is insufficient.

First lock user requirements, existing brand or component constraints, content, information order that matters to the task, accessible controls, and the primary action. Admit only directions that can satisfy these constraints using available assets. Reuse an approved direction for revisions. If the user picks a direction or only one direction fits, use it directly.

For an open-ended build, save the alternatives in a JSON plan. Use a stable `brief_id` and a `directions` object mapping short identifiers to descriptions. Then run the bundled Python 3 helper, relative to this skill directory:

```sh
python3 scripts/choose_direction.py path/to/directions.json
```

Implement the chosen description. Keep the plan and returned seed in project design notes or the handoff so the selection can be replayed with `--seed NUMBER`. Consecutive seeds choose different candidates when the pool has multiple choices. The selection occurs at design time. Keep layout stable across visitors, reloads, routes, and resizes. The seed replays a direction for an identical plan; pixel-identical output also requires retaining code, assets, fonts, and content. If tools cannot run Python, choose a direction explicitly and record it by name.

## Build the whole agreed experience

Use the existing project stack where applicable. Shape navigation, layout, type, visuals, and content around the main task. Make the most important task recognizable on the first screen at the primary device size. Give the primary action visual priority and place secondary actions by the objects they affect. Pick a visual direction grounded in the subject, content, or existing brand. Carry it through typography, composition, and imagery without adding a tagline to explain the concept.

Build every agreed route and interaction with meaningful content. Connect controls to real behavior within the requested scope. Use clearly identified sample data where appropriate. A local demo can save local data or prepare an email draft. Describe those actions accurately in the UI. Identify placeholders where a user would otherwise mistake them for real contact details, bookings, or transactions. Keep prices, exceptions, and other decision-critical details near the associated action wherever it appears. Implement feedback for states the actual flow can reach. Include accessible labels, keyboard focus, and responsive layouts.

For landing pages, make clear what the visitor is evaluating: a service engagement, a software product, or an individual’s work. A demo should illustrate that offer. Start from the visitor’s decision. A SaaS buyer may need to see a representative workflow, understand fit and pricing, and try the product. A hiring manager may need to see the developer’s own contribution and explore a case. Use the brief to select and order sections. Give each section a distinct buyer or reader question to answer. Expand long pages with concrete examples, trade-offs, and working demonstrations. Use only supplied or verifiable testimonials, client logos, performance numbers, and professional claims.

## Make visual decisions as you build

Apply the following rules when choosing elements and writing copy. The build is one workflow, with no separate design approval or UI audit round.

1. Give overlines, codes, and numbering a purpose such as placement in a flow or identification. Let a clear heading stand on its own.
2. Describe the user's choices and their consequences. Mention architecture or implementation only when it affects a real decision such as privacy or where data is saved.
3. Reserve badges for changing, exceptional, or decision-critical states. Animate a badge only during an actual ongoing operation. Use movement for progress, orientation, or feedback and respect reduced motion.
4. Choose accessible colors based on the brand and screen hierarchy. Give gradients, borders, and effects a job such as grouping controls or maintaining legibility over a photo.
5. Establish hierarchy through type, spacing, scale, and alignment. Use cards when they denote distinct objects or actions, and dividers or open layouts when content belongs together.
6. Use consistent icons for recognizable actions or states. Keep headings and controls free of emoji.
7. Write concrete headings, verbs, and outcome labels. Each title, subtitle, and section label should add information. Remove slogans, empty claims, and hints that repeat their controls.
8. Fit the medium. Purple gradients and cream paper with editorial serif type can both become defaults. Choose type, palette, composition, and imagery that belong to this particular product and audience.

## Inspect the rendered result

Before handoff, open the real page at a desktop and narrow phone width when a browser is available. Look at the first viewport and the full page as images. Check the image crop, text contrast over the image, headline wraps, section rhythm, and the visibility and reachability of the primary action. Use the keyboard and complete the primary flow with representative data. Fix concrete problems and render the affected views again. Do this within the build, without another client approval round. Report what you actually inspected and any material limits.

Source: [LLM UI Smells & How to Avoid Them](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb/3a763f1c06cd710e21c7d5966256ac6ac8809e2c)
