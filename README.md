# Chroma Crucible UI

**Heat. Hue. Hinge.** Six motion-first Web Components inspired by stained glass and molten enamel. All artwork is inline SVG or CSS, with no third-party assets, fonts, or runtime dependencies.

[Open the Pages gallery](https://brajesh31-dev.github.io/chroma-crucible-ui/) · [Component API](docs/components.md) · [Accessibility](docs/accessibility.md) · [Release guide](docs/release.md)

| Component | What it does |
| --- | --- |
| Blast Shutter | Paired enamel leaves part around a glowing kiln vent. |
| Kiln Gauge | Graduated vessel with a spring-driven liquid meniscus. |
| Refraction Dial | Native range and speed-sensitive optics across fifteen leaded glass facets. |
| Facet Fold | Native disclosure with paired, rim-mounted optical shutters. |
| Prism Tabs | Keyboard-operated enamel plates with spill lighting. |
| Cast Notice | Dismissible cast tile with a cooling trace and polite live announcement. |

## Run or use locally

```sh
npm test
npm run build
python -m http.server 8080 --directory dist
npm pack
```

Serve the project over HTTP, not a file URL. To embed, copy `src/index.js` and import it in a module; optional theme tokens are in `src/theme.css`.

```html
<script type="module" src="./src/index.js"></script>
<crucible-switch>Enamel lamp</crucible-switch>
<crucible-gauge value="42" label="Kiln charge"></crucible-gauge>
```

A generated tarball may be installed with `npm install ./chroma-crucible-ui-1.2.0.tgz`; then import `chroma-crucible-ui`. This documentation does not assert public npm availability.

## Contributing

Use Node 20+, run `npm run check`, and test keyboard navigation and reduced motion. Preserve native semantics and use original project assets only.

## License

MIT © 2026 Brajesh Kumar. The license covers original project source and artwork.