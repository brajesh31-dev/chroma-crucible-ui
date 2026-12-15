# Chroma Crucible architecture

## One control, one entry

The six top-level folders own their canonical `component.js` and complete shadow `styles.css`. The bundler embeds the shared runtime primitives, that component's style text and behavior, and the MIT license in `<slug>/index.js`. There are no script imports or sibling definitions in that standalone entry. The umbrella only imports these six entries and re-exports their constructors and shared numeric helpers.

An isolated `<slug>/index.html` is declarative. A module tag loads its own component; the shared demonstration module only wires the playground and verifies registration isolation. The shared demonstration code does not import the umbrella or any component module. Its styling is separate from reusable control styling.

The motion state stays in the controls. The five stationary fixtures own independent finite spring states; the dial also tracks pointer position and velocity and returns to rest after a gesture. The glass ornament is decorative, not a duplicate semantic control. Reduced motion snaps spring targets while preserving input, state, and commit semantics.

## Generated and shipped files

- `npm run bundle:components` updates the six standalone ESM entries. Tests fail when generation is stale.
- `npm run build` creates a static site with each gallery, the actual item files under `dist/r/`, the custom-element manifest, and exact version metadata in GitHub Actions.
- Root npm exports include the umbrella, single-component subpaths, theme, registry, and manifest. Each component package includes only its standalone entry, style sheet, license, README, and package manifest.
- `npm run pack:components` verifies tarball shape before writing the six archives. `npm run test:packages` installs them separately offline and asserts one registration per archive. `npm run test:browser:isolated` verifies the actual rendered demo modules do not register siblings.

The compatibility target is the v1.2 tags and public APIs. Structure and packaging changed; the authored hot-glass controls and their semantics were preserved.


## Follow a change from source to consumer

```mermaid
flowchart LR
    A[Control source and shadow CSS] --> B[Component bundler]
    R[Shared runtime] --> B
    B --> C[Standalone module]
    C --> D[Single component demo]
    C --> E[Umbrella exports]
    C --> F[Scoped archive and registry item]
```

For a runtime change, review the source first and check whether it belongs to the component behavior or a shared primitive. A shared edit can change all standalone bundles even when a visible demo appears unchanged. Rebuild, verify the intended diffs, and test both the isolated entry and the umbrella before packing. Keep gallery scripts out of packaged modules. When only fixing documentation, review the package allowlist separately before interpreting differences in an archive dry run.

Useful acceptance checks are one registration per isolated route, expected event order on the real control, reduced-motion parity, and archive install without accessing an external registry. See [the integration guide](integration.md) for the consumer-side symptoms these tests protect.
