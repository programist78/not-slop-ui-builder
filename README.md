# Not Slop UI Builder

An agent skill for building pages, websites, and web apps from a short conversation. It asks up to three questions that change the design, then builds the agreed experience. A complete brief goes straight to implementation.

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

The installable skill consists of one Markdown file. Other agents that support the Agent Skills format can load the same directory. [Read the skill](skills/not-slop-ui-builder/SKILL.md).

## Try it

> Use Not Slop UI Builder to make a landing page for a company that integrates AI into accounting workflows. A controller needs to decide whether to try a pilot.

The most useful question in our trials was **“What should the visitor do next, and where does that action lead?”** The accounting brief led to a downloadable pilot brief. The recruiting team wanted a working product walkthrough. The developer wanted a technical lead to read a résumé after trying two examples.

## Three builds from the same skill

These examples came from role-played client interviews. The organizations, people, and records are fictional. Each page runs as a standalone static site with local assets.

### Accounting integration

Review a batch of twelve documents, investigate two exceptions, and download a brief for a pilot. The page explains what AI extracts, what the matching rules compare, and which decisions stay with the accountant.

[![Accounting integration landing page with a document reconciliation summary](docs/screenshots/accounting.png)](https://programist78.github.io/not-slop-ui-builder/accounting/)

### Recruiting SaaS

Explore three openings before a hiring review. Filter for decisions that are holding up a vacancy, then open its next action, owner, and deadline.

[![Recruiting product landing page showing a delayed hiring decision](docs/screenshots/recruiting.png)](https://programist78.github.io/not-slop-ui-builder/recruiting/)

### Developer portfolio

Inspect two frontend case studies. Navigate a shipment table with the keyboard, combine filters in an exhibition catalogue, and open the developer’s résumé.

[![Developer portfolio introducing two interactive frontend case studies](docs/screenshots/developer.png)](https://programist78.github.io/not-slop-ui-builder/developer/)

To run all three locally, start a server from the repository root and visit `http://localhost:3000`:

```sh
python3 -m http.server 3000 --directory docs
```

The example screening criteria included mobile layout, keyboard access, accurate state changes, and working primary actions. The underlying design rules live in the skill so they travel with each installation.

## License

The skill and original example code are available under the [MIT License](LICENSE). The accounting example bundles Noto Sans with its [font license](docs/accounting/assets/font-license.txt).
