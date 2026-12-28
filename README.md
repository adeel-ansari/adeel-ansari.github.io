# adeel-ansari.github.io

A site collecting architecture patterns, learnings and explorations in data sharing. It has a walkthrough of architecting
a data sharing platform, ontologies for modelling organizational strategy, and a demo.

It is built with [Astro](https://astro.build), with React for the interactive parts. Each file in `src/pages` is a page. To
add a section, add a page there, a link in `src/layouts/Base.astro` and a card in `src/pages/index.astro`.

## Strategy ontology

The strategy ontology models Roger Martin's strategic choice cascade from *Playing to Win*
(winning aspiration, where to play, how to win, must-have capabilities, enabling management systems).

- `src/ontology/strategy.json` is the single source of truth used by the site.
- `npm run build:ontology` regenerates the Turtle/OWL file in `public/ontologies/strategy.ttl`
  (downloadable from the site) and `artifacts/ontologies/strategy.ttl`. It also runs before `npm run deploy`.

## Business model ontology

Models the nine building blocks of Osterwalder and Pigneur's Business Model Canvas, linked to the strategy ontology.
The source is `src/ontology/businessmodel.json`, published as `public/ontologies/business-model.ttl`.

## Walkthrough and skills

To write a chapter, add a Markdown file to `src/content/walkthrough/` whose name matches a chapter in
`src/data/walkthrough.js`. The site links to it once the file exists.

- **Flow charts:** use `<FlowChart>` with [Mermaid](https://mermaid.js.org) text. Add `:::conflict`, `:::question` or
  `:::fine` after a box to light it up. Always give the chart a `label` for people who can't see it.
- **Skills:** these live in `public/skills/`, and `<Skill>` shows and offers those same files. The notes beside a skill are
  kept in `src/data/`, not in the skill.

`public/.nojekyll` makes GitHub Pages serve the files as they are. Without it the styles and skills don't load.

## Building and deploying

You need a recent version of Node (built and tested with Node 22).

- `npm ci` installs the dependencies.
- `npm start` runs the site locally at http://localhost:4321.
- `npm test` builds the site and runs the tests.
- `npm run deploy` regenerates the ontology files, builds and tests the site, and publishes it to the `gh-pages` branch,
  which GitHub Pages serves.

## License

- **Code:** [MIT](LICENSE).
- **Ontologies and written content** (`src/ontology/*.json`, the `.ttl` files, `src/demo/tidewell.js`, `public/skills/` and the
  text on the site): [CC BY 4.0](LICENSE-CONTENT). Please credit Adeel Ansari and link to this site.
  The business model ontology is the exception.
- **Business model ontology** (`src/ontology/businessmodel.json`, the `.ttl` files made from it, its canvas view, and
  `src/demo/businessModel.js`):
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), because it is adapted from the Business Model
  Canvas by [Strategyzer.com](https://www.strategyzer.com), which is shared under CC BY-SA 3.0.

These licenses cover only original contributions. The books and frameworks referred to here belong to their
authors and publishers, and any material from them stays under its own terms. *The Scrum Guide*, by Ken Schwaber
and Jeff Sutherland, is offered under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

This is independent work, not affiliated with or endorsed by those authors or publishers.
