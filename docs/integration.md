# Integrate Chroma Crucible without loading the whole workshop

Chroma Crucible is a library of browser-native custom elements. The gallery demonstrates them, but its layout, build and development tools are not required in a consumer project. Choose the smallest installation that matches your page and pin the version when you need a reproducible build.

## Pick a delivery format

| Goal | Install | Check |
| --- | --- | --- |
| Try one component without a package manager | Copy its standalone `<slug>/index.js` from a known release and load it as a module over HTTP | Only that tag should be defined in an otherwise empty demo. |
| Bundle one component from the umbrella | Install the published umbrella archive, then import a subpath such as `chroma-crucible-ui/dial` | The importing build must resolve the package export, not a hard-coded folder guess. |
| Install independent scoped components | Use the release tarball or the scoped GitHub Packages registry according to [release guidance](release.md) | Confirm the exact package name, version and registry before debugging a 404. |
| Copy files with shadcn | Use the published registry-item URL and inspect the copied files | A registry item copies browser files; it does not install a React component or public npm dependency. |

A page using the standalone Dial does not need `theme.css`, the sibling controls, or an import map. For browser modules, serve static files from an HTTP origin rather than relying on `file://`, which can block module loading.

## A small, complete browser example

```html
<label for="setting-status">Committed color shift</label>
<crucible-dial label="Color shift" value="42"></crucible-dial>
<output id="setting-status" aria-live="polite">42</output>
<script type="module">
  import './dial/index.js';

  document.querySelector('crucible-dial').addEventListener('crucible-change', ({ detail }) => {
    document.querySelector('#setting-status').textContent = String(detail.value);
  });
</script>
```

Place the entry at `dial/index.js` relative to this page. The visible output records the committed value rather than announcing every pointer move. See [the component API](components.md) for preview events and cancellation semantics. Test with pointer and keyboard before applying the same pattern to a durable setting in your app.

## Theme a group without changing its behavior

```css
.glass-controls {
  --cc-ink: #292139;
  --cc-muted: #575066;
  --cc-surface: #fffcf2;
  --cc-accent: #087d79;
  --cc-hot: #a53856;
  --cc-edge: #54436c;
}
```

Apply the custom properties to an ancestor so controls inherit the palette. Put brand styling in the consumer page rather than editing generated `index.js` files. Check the text, focus ring and selected state in the actual page after changing colors. Preserve a clear fallback at reduced motion; do not force the animated preset to convey a required state. See [accessibility](accessibility.md).

## Diagnose a module that did not register

- Open the browser's network inspector and confirm the module responded with JavaScript, not a routed HTML fallback.
- On a static deployment, confirm the relative URL is correct under your subpath. Leading slashes address the host root, not necessarily your project.
- Check whether the intended tag is defined with `customElements.get('crucible-dial')`. If an unexpected tag also registers, inspect whether another entry imports the umbrella.
- If registry authentication fails, distinguish GitHub Packages from npmjs.com and inspect [the relevant release channel](release.md); do not share tokens or an unredacted package manager configuration in an issue.
- Review [architecture](architecture.md) before making build changes. Component source, generated entries, and gallery fixtures have distinct responsibilities.
