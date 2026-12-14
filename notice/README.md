# Cast Notice

Stamp a warm glass tile, then watch it chill and contract on dismissal.

[Play the isolated demo](https://brajesh31-dev.github.io/chroma-crucible-ui/notice/)

## Install this component only

Copy `index.js` and load it as an HTML module (the complete stylesheet is embedded), or install the verified tarball from a GitHub Release and import `@brajesh31-dev/chroma-crucible-ui-notice`. Installing a tarball does not imply public npm availability. The umbrella subpath `chroma-crucible-ui/notice` also registers this tag only.

```html
<script type="module" src="./index.js"></script>
<crucible-notice></crucible-notice>
```

For a configured shadcn project, `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/chroma-crucible-ui/r/notice.json` copies the native module, stylesheet source, and license into `public/chroma-crucible-ui/`. It does not install a React package.

## Contract

- Call `show(message)` with plain text and `dismiss()` to dismiss it.
- `crucible-dismiss` fires on dismissal. Focus returns to the origin when dismissal moved it.
- Use the supplied dismiss button. A separate live region announces the text; the fading fracture is decorative.

`styles.css` is exported separately for inspecting or reusing the shadow stylesheet; normal use does not require linking CSS. Copyright © 2026 Brajesh Kumar, MIT.
