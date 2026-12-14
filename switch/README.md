# Blast Shutter

Open a pair of glazed leaves around a hot kiln vent.

[Play the isolated demo](https://brajesh31-dev.github.io/chroma-crucible-ui/switch/)

## Install this component only

Copy `index.js` and load it as an HTML module (the complete stylesheet is embedded), or install the verified tarball from a GitHub Release and import `@brajesh31-dev/chroma-crucible-ui-switch`. Installing a tarball does not imply public npm availability. The umbrella subpath `chroma-crucible-ui/switch` also registers this tag only.

```html
<script type="module" src="./index.js"></script>
<crucible-switch>Kiln vent</crucible-switch>
```

For a configured shadcn project, `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/chroma-crucible-ui/r/switch.json` copies the native module, stylesheet source, and license into `public/chroma-crucible-ui/`. It does not install a React package.

## Contract

- `checked`, `disabled`, `label`; the default slot supplies the caption.
- `checked` reflects state. User switches emit `crucible-change` with `{checked}`.
- Press Space on the focused switch to open or close both leaves.

`styles.css` is exported separately for inspecting or reusing the shadow stylesheet; normal use does not require linking CSS. Copyright © 2026 Brajesh Kumar, MIT.
