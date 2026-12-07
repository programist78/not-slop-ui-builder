# Not Slop UI Builder

An agent skill for building pages, websites, and web apps from a short conversation. It clarifies the brief, studies current references for the audience, chooses a visual direction, and inspects the finished experience on desktop and mobile. A complete brief goes straight to implementation.

I wrote this skill after reading birep’s *LLM UI Smells & How to Avoid Them*. The idea I wanted to take into everyday work was the “motivated move”: a design choice should help someone understand where they are, what changed, or what to do next. [Read the original article](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb/3a763f1c06cd710e21c7d5966256ac6ac8809e2c).

## Install

With the open-source [Skills CLI](https://github.com/vercel-labs/skills), run:

```sh
npx skills add programist78/not-slop-ui-builder --skill not-slop-ui-builder
```

For a project-local Codex installation, copy the skill directory into your project:

```sh
git clone https://github.com/programist78/not-slop-ui-builder.git
mkdir -p .agents/skills
cp -R not-slop-ui-builder/skills/not-slop-ui-builder .agents/skills/
```

The installable directory contains the design instructions and a dependency-free Python 3 direction selector. Copy the whole directory to include both. Other agents that support the Agent Skills format can load the same directory. [Read the skill](skills/not-slop-ui-builder/SKILL.md).

## Try it

> Use Not Slop UI Builder to make a landing page for a company that integrates AI into accounting workflows. A controller needs to decide whether to try a pilot.

The most useful question in our trials was **“What should the visitor do next, and where does that action lead?”** The accounting brief led to a downloadable pilot brief. The recruiting team wanted a working product walkthrough. The developer wanted a technical lead to read a résumé after trying two examples.

A short research pass grounds the art direction in live, relevant work. The agent records what it observed and which decision changed. [See the dated reference notes for these examples](examples/reference-notes.md).

## Controlled variation

For an open brief, the agent proposes several art directions specific to the subject and available material. Each must preserve the visitor’s goal, brand constraints, content, and keyboard and mobile behavior. A build-time seed selects one complete direction. A fixed visual brief goes straight to the specified design.

To replay the two Shortlist examples from the repository root:

```sh
python3 skills/not-slop-ui-builder/scripts/choose_direction.py examples/shortlist-directions.json --seed 41
python3 skills/not-slop-ui-builder/scripts/choose_direction.py examples/shortlist-directions.json --seed 42
```

With this plan, seed **41** selects a split hero that leads directly into the hiring board. Seed **42** selects an editorial spread with a panoramic photograph. Both use the same copy, image source, three vacancies, filters, and next actions. Omit the seed to draw one randomly. The helper prints the seed, selected direction, and a fingerprint of the plan. To reproduce an approved rendering, keep its source code and assets too.

To render a static preview for the example, run the following command and open the generated file alongside its local assets:

```sh
python3 examples/render_shortlist.py --seed 42 > docs/recruiting/preview.html
```

## Three builds from the same skill

These examples came from role-played client interviews. The organizations, people, and records are fictional. Each page runs as a standalone static site with local assets. The editorial imagery was generated for these examples. The product views are working interfaces built with HTML, CSS, and JavaScript.

### Accounting integration

Review a batch of twelve documents, investigate two exceptions, and download a brief for a pilot. The page explains what AI extracts, what the matching rules compare, and which decisions stay with the accountant.

[![Svereno landing page with an invoice still life and a working exception register](docs/screenshots/accounting.png)](docs/accounting/)

### Recruiting SaaS

Explore three openings before a hiring review. Filter for decisions that are holding up a vacancy, then open its next action, owner, and deadline.

[![Shortlist team photograph and working vacancy board](docs/screenshots/recruiting.png)](docs/recruiting/)

### Developer portfolio

Inspect two frontend case studies. Navigate a shipment table with the keyboard, combine filters in an exhibition catalogue, and open the developer’s résumé.

[![Anna Belova’s portfolio introducing her work and interactive frontend projects](docs/screenshots/developer.png)](docs/developer/)

To run all three locally, start a server from the repository root and visit `http://localhost:3000`:

```sh
python3 -m http.server 3000 --directory docs
```

The example screening criteria included mobile layout, keyboard access, accurate state changes, and working primary actions. The underlying design rules live in the skill so they travel with each installation.

## License

The skill and original example code are available under the [MIT License](LICENSE). The accounting example bundles [Noto Sans](docs/accounting/assets/font-license.txt) and [Instrument Serif](docs/accounting/assets/display-font-license.txt). The portfolio bundles [Space Grotesk](docs/developer/assets/space-grotesk-OFL.txt). Their font licenses are included.
