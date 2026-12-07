# Not Slop UI Builder

Use this skill to build websites, mobile apps, and other interfaces without the usual AI slop.

I wrote it after reading birep’s [*LLM UI Smells & How to Avoid Them*](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb).

## Install

```sh
npx skills add programist78/not-slop-ui-builder --skill not-slop-ui-builder
```

## Use it

Tell your agent who the interface is for and what they should be able to do. For example:

> Use Not Slop UI Builder to build a returns screen for a mobile shopping app. A shopper should be able to choose an item from a past order and see how to send it back.

The agent asks a few questions if the brief needs clarification, builds the interface, and checks the main interaction on the target device when available.

## Screenshots

![Accounting integration website with an invoice review workflow](docs/screenshots/accounting.png)

![Recruiting SaaS landing page with an interactive hiring board](docs/screenshots/recruiting.png)

![Frontend developer portfolio with a portrait and selected projects](docs/screenshots/developer.png)
