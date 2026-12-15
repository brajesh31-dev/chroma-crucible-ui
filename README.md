# Chroma Crucible UI

![Original workshop banner with a six-pane stained-glass wheel](docs/workshop-banner.svg)

[![Live demo](https://img.shields.io/badge/Live-demo-166c72)](https://brajesh31-dev.github.io/chroma-crucible-ui/) [![GitHub release v1.3.0](https://img.shields.io/badge/Release-v1.3.0-356449)](https://github.com/brajesh31-dev/chroma-crucible-ui/releases/tag/v1.3.0) [![MIT license](https://img.shields.io/badge/License-MIT-614b75)](LICENSE) [![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-444b55)](https://github.com/brajesh31-dev/chroma-crucible-ui/actions)

**Heat. Hue. Hinge.** Six motion-first controls built as a hot-glass workshop. The v1.2 fixture artwork, timelines, and tag contracts remain, but each control now works as a self-contained standalone module and a separately installable package.

[🎨 Open the Pages gallery](https://brajesh31-dev.github.io/chroma-crucible-ui/) · [📚 Component API](docs/components.md) · [🧰 Integration and theming](docs/integration.md) · [Accessibility](docs/accessibility.md) · [Release guide](docs/release.md) · [Architecture](docs/architecture.md) · [Support](SUPPORT.md) · [Security](SECURITY.md)

## Contents

- [Choose a control](#choose-a-control)
- [Install one or all](#install-one-or-all)
- [Develop](#develop)
- [Integration and troubleshooting](docs/integration.md)

## Choose a control

| Component / demo | Standalone package |
| --- | --- |
| [Blast Shutter](https://brajesh31-dev.github.io/chroma-crucible-ui/switch/) · [README](switch/README.md) | `@brajesh31-dev/chroma-crucible-ui-switch` |
| [Kiln Gauge](https://brajesh31-dev.github.io/chroma-crucible-ui/gauge/) · [README](gauge/README.md) | `@brajesh31-dev/chroma-crucible-ui-gauge` |
| [Refraction Dial](https://brajesh31-dev.github.io/chroma-crucible-ui/dial/) · [README](dial/README.md) | `@brajesh31-dev/chroma-crucible-ui-dial` |
| [Facet Fold](https://brajesh31-dev.github.io/chroma-crucible-ui/fold/) · [README](fold/README.md) | `@brajesh31-dev/chroma-crucible-ui-fold` |
| [Prism Tabs](https://brajesh31-dev.github.io/chroma-crucible-ui/tabs/) · [README](tabs/README.md) | `@brajesh31-dev/chroma-crucible-ui-tabs` |
| [Cast Notice](https://brajesh31-dev.github.io/chroma-crucible-ui/notice/) · [README](notice/README.md) | `@brajesh31-dev/chroma-crucible-ui-notice` |

## Install one or all

Copy a component’s self-contained `index.js` to a static project and load it as a module. No other components or CSS assets are required for that entry. For example:

```html
<script type="module" src="./dial/index.js"></script>
<crucible-dial label="Color shift" value="42"></crucible-dial>
```

Install a scoped component tarball attached to the versioned GitHub Release, then import that package name. From the umbrella tarball, `import 'chroma-crucible-ui/dial'` registers only the dial, while `import 'chroma-crucible-ui'` registers all six. The existing root classes, helpers, and `chroma-crucible-ui/theme.css` remain available. The scoped names describe the archives, not an assertion that they are on public npm.

In a configured shadcn project, `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/chroma-crucible-ui/r/dial.json` copies the dial module, its stylesheet source, and license under `public/chroma-crucible-ui/dial/`. This is a native Web Component, not a React dependency.

## Develop

Edit `<component>/component.js` and `<component>/styles.css`. The code shared by all controls lives in `shared/runtime.js`. Run `npm run bundle:components` to regenerate the standalone entries, then `npm run check`. Each generated entry inlines the shared primitives and local styles without importing a sibling or registering any other tag.

```sh
npm run check
npm run test:browser:isolated
npm run pack:components
```

Use Node 20+. The browser check expects Chromium (`CHROME=/path/to/chromium` can override it). `npm run pack:components` writes six standalone tarballs into `component-dist/`; it does not publish them. Serve `dist` over HTTP for a local Pages reproduction.

For tools and integrations: [`llms.txt`](llms.txt), its [`llm.txt`](llm.txt) alias, and the [Custom Elements Manifest](custom-elements.json).

Original code and art, MIT © 2026 Brajesh Kumar.
