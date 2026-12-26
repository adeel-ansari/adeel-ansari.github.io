# adeel-ansari.github.io

A React site that publishes ontologies for modelling organizational strategy.

## Strategy ontology

The strategy ontology models Roger Martin's strategic choice cascade from *Playing to Win*
(winning aspiration, where to play, how to win, must-have capabilities, enabling management systems).

- `src/ontology/strategy.json` is the single source of truth used by the site.
- `npm run build:ontology` regenerates the Turtle/OWL file in `public/ontologies/strategy.ttl`
  (downloadable from the site) and `artifacts/ontologies/strategy.ttl`. It also runs before `npm run deploy`.

## Building and deploying

This project uses `react-scripts` 4, which needs Node 16 (newer Node versions fail with
`ERR_PACKAGE_PATH_NOT_EXPORTED`). Install with `npm ci --ignore-scripts` (the
`azure-functions-core-tools` post-install download is not needed for the site), then run
`npm run deploy` under Node 16 to build and publish to the `gh-pages` branch.

## License

- **Code:** [MIT](LICENSE).
- **Ontologies and written content** (`src/ontology/*.json`, the `.ttl` files, `src/demo/tidewell.js` and the
  text on the site): [CC BY 4.0](LICENSE-CONTENT). Please credit Adeel Ansari and link to this site.

These licenses cover only original contributions. The books and frameworks referred to here belong to their
authors and publishers, and any material from them stays under its own terms. *The Scrum Guide*, by Ken Schwaber
and Jeff Sutherland, is offered under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

This is independent work, not affiliated with or endorsed by those authors or publishers.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
