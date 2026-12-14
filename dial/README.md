# Refraction Dial

Scrub a beam through fifteen leaded panes. Fast moves split the highlights.

[Play the isolated demo](https://brajesh31-dev.github.io/chroma-crucible-ui/dial/)

## Install this component only

Copy `index.js` and load it as an HTML module (the complete stylesheet is embedded), or install the verified tarball from a GitHub Release and import `@brajesh31-dev/chroma-crucible-ui-dial`. Installing a tarball does not imply public npm availability. The umbrella subpath `chroma-crucible-ui/dial` also registers this tag only.

```html
<script type="module" src="./index.js"></script>
<crucible-dial label="Refraction" value="42"></crucible-dial>
```

For a configured shadcn project, `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/chroma-crucible-ui/r/dial.json` copies the native module, stylesheet source, and license into `public/chroma-crucible-ui/`. It does not install a React package.

## Contract

- `value` integer 0–100, `label`, `disabled`.
- `crucible-input` reports `{value}` while editing, and `crucible-change` commits. A canceled glass drag rolls back with a corrective input event when needed.
- Drag across the glass or focus the native range and use its arrow keys. With reduced motion the aperture follows without a spring.

`styles.css` is exported separately for inspecting or reusing the shadow stylesheet; normal use does not require linking CSS. Copyright © 2026 Brajesh Kumar, MIT.
