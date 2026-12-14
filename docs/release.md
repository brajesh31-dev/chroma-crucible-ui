# Release checklist

1. Run `npm run check` with Node 20 or newer. Serve `dist`, open `browser-smoke.html`, and verify all component checks; try the gallery at 375px and on desktop with normal and reduced motion.
2. Before tagging, confirm the source state is the same commit that passed tests and Pages. Configure repository Settings → Pages to use GitHub Actions. The Pages workflow builds and deploys the exact tested contents of `dist` on main.
3. Create a GitHub Release on the tested commit without moving an existing tag. Attach the npm-installable tarball produced by `npm pack` and its SHA-256 if binary downloads are requested. Test installation from the actual downloaded tarball.
4. Public npm and npm-backed CDNs are separate from a GitHub Release. Publish only after confirming access and package name; then verify the registry package and any CDN links against the released version.