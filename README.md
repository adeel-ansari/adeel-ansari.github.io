# adeel-ansari.github.io

A React site that publishes ontologies for modelling organizational strategy.

## Strategy ontology

The strategy ontology models Roger Martin's strategic choice cascade from *Playing to Win*
(winning aspiration, where to play, how to win, must-have capabilities, enabling management systems).

- `src/ontology/strategy.json` is the single source of truth used by the site.
- `npm run build:ontology` regenerates the Turtle/OWL file in `public/ontologies/strategy.ttl`
  (downloadable from the site) and `artifacts/ontologies/strategy.ttl`. It also runs before `npm run deploy`.

## Business model ontology

Models the nine building blocks of Osterwalder and Pigneur's Business Model Canvas, linked to the strategy ontology.
The source is `src/ontology/businessmodel.json`, published as `public/ontologies/business-model.ttl`.

## Building and deploying

This project uses `react-scripts` 4, which needs Node 16 (newer Node versions fail with
`ERR_PACKAGE_PATH_NOT_EXPORTED`). Install with `npm ci --ignore-scripts` (the
`azure-functions-core-tools` post-install download is not needed for the site), then run
`npm run deploy` under Node 16 to build and publish to the `gh-pages` branch.

## License

- **Code:** [MIT](LICENSE).
- **Ontologies and written content** (`src/ontology/*.json`, the `.ttl` files, `src/demo/tidewell.js` and the
  text on the site): [CC BY 4.0](LICENSE-CONTENT). Please credit Adeel Ansari and link to this site.
  The business model ontology is the exception.
- **Business model ontology** (`src/ontology/businessmodel.json`, the `.ttl` files made from it, and its canvas view):
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), because it is adapted from the Business Model
  Canvas by [Strategyzer.com](https://www.strategyzer.com), which is shared under CC BY-SA 3.0.

These licenses cover only original contributions. The books and frameworks referred to here belong to their
authors and publishers, and any material from them stays under its own terms. *The Scrum Guide*, by Ken Schwaber
and Jeff Sutherland, is offered under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

This is independent work, not affiliated with or endorsed by those authors or publishers.
