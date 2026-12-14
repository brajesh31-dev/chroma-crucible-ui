# Release checklist

1. Run `npm run check`. This checks deterministic single-file bundles, pure component/view tests, and a fresh offline installation of each individual component tarball. Run `npm run test:browser:isolated` so each isolated demo is opened in Chromium and only its tag is registered.
2. Run `npm run build`. Check the six `dist/<slug>/` pages and `dist/r/<slug>.json` file registry items. Test the full gallery and reduced-motion cancellation without replacing the v1.2 mechanics. GitHub Pages uses the SHA in `dist/version.json` to attest the exact candidate.
3. Pack the umbrella with `npm pack` and pack six individual archives with `npm run pack:components`. Verify package names, scoped exports, archive contents and independent installation; download and checksum the precise artifacts if attached to a GitHub Release.
4. Verify any registry separately. A scoped name, shadcn file entry, or GitHub Release tarball does not verify any publication to npmjs.com or GitHub Packages.
