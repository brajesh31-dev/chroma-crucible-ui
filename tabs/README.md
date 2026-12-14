# Prism Tabs

Seat an enamel plate and send reflected pigment across the tray.

[Play the isolated demo](https://brajesh31-dev.github.io/chroma-crucible-ui/tabs/)

## Install this component only

Copy `index.js` and load it as an HTML module (the complete stylesheet is embedded), or install the verified tarball from a GitHub Release and import `@brajesh31-dev/chroma-crucible-ui-tabs`. Installing a tarball does not imply public npm availability. The umbrella subpath `chroma-crucible-ui/tabs` also registers this tag only.

```html
<script type="module" src="./index.js"></script>
<crucible-tabs labels="Amber,Violet,Rose" label="Enamel swatches"><span slot="panel-0">Amber · honey and copper</span><span slot="panel-1">Violet · dusk and plum</span><span slot="panel-2">Rose · hibiscus and blush</span></crucible-tabs>
```

For a configured shadcn project, `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/chroma-crucible-ui/r/tabs.json` copies the native module, stylesheet source, and license into `public/chroma-crucible-ui/`. It does not install a React package.

## Contract

- `labels` comma-separated; `active` zero-based; `label`; `panel-0`, `panel-1` etc. slots.
- `crucible-change` reports `{active}` for user selection.
- Press Left/Right, Home or End to move the active tab. Inactive panels are hidden semantically.

`styles.css` is exported separately for inspecting or reusing the shadow stylesheet; normal use does not require linking CSS. Copyright © 2026 Brajesh Kumar, MIT.
