# adeel-ansari.github.io

A React site collecting architecture patterns, learnings and explorations in data sharing. The first section publishes ontologies for modelling
organizational strategy, with a demo.

To add a section, add a route in `src/App.js` and an entry in `src/components/Home/topics.js`.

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

The walkthrough's chapters are listed in `src/components/Walkthrough/chapters.js`. Skills live in `public/skills/`, and the
site shows and offers those same files. The notes beside a skill are kept in its chapter, not in the skill.
`public/.nojekyll` stops GitHub Pages turning `SKILL.md` into a web page, which would break the skill viewer.

## Building and deploying

You need a recent version of Node (built and tested with Node 22).

- `npm ci` installs the dependencies.
- `npm start` runs the site locally at http://localhost:3000.
- `npm test` runs the tests.
- `npm run deploy` regenerates the ontology files, builds the site and publishes it to the `gh-pages` branch,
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
