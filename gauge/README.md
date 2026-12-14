# Kiln Gauge

Pour into a graduated vessel and watch the molten meniscus lean and settle.

[Play the isolated demo](https://brajesh31-dev.github.io/chroma-crucible-ui/gauge/)

## Install this component only

Copy `index.js` and load it as an HTML module (the complete stylesheet is embedded), or install the verified tarball from a GitHub Release and import `@brajesh31-dev/chroma-crucible-ui-gauge`. Installing a tarball does not imply public npm availability. The umbrella subpath `chroma-crucible-ui/gauge` also registers this tag only.

```html
<script type="module" src="./index.js"></script>
<crucible-gauge label="Kiln charge" value="34"></crucible-gauge>
```

For a configured shadcn project, `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/chroma-crucible-ui/r/gauge.json` copies the native module, stylesheet source, and license into `public/chroma-crucible-ui/`. It does not install a React package.

## Contract

- `value` from 0–100; `label` names the process.
- Assign `element.value` from your application. The progress bar does not emit a user input event.
- Use the separate demo buttons to change the value. The drawn vessel keeps a numeric progressbar value.

`styles.css` is exported separately for inspecting or reusing the shadow stylesheet; normal use does not require linking CSS. Copyright © 2026 Brajesh Kumar, MIT.
