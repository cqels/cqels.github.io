# CQELS website

Published at https://cqels.github.io from the root of the `master` branch using GitHub Pages.

This checkout contains the original precompiled React site, not its Replit source project. The readable ecosystem content is maintained in `assets/project-content.js`, with scoped styles in `assets/project-content.css`. Its factory reuses the existing React runtime, layout, links and code blocks; there are no new production dependencies.

## Update and validate

1. Verify content against the Java and Rust release pages, their getting-started guides, and the CQELS P2P and SSR-AAAI21 READMEs. The reviewed date is recorded in the content module. Java, Rust and P2P are pinned separately (`javaRelease`, `rustRelease`, `p2pRelease`), since one can release without the others. `p2pRelease` also names the server jar on the P2P page: move it only when both have that version, and then also update the sentences on that page about signing and `git checkout main`. Update release references in both the content module and the main bundle; do not assume Java/Rust feature parity.
2. Update the HTML shell if needed, then run `node scripts/generate-pages.mjs` to refresh direct-link entry points and sitemap metadata.
3. Run `node --test scripts/site.test.mjs`. This checks content rendering, internal links, section anchors, route entry points, local assets and JavaScript syntax. It does not execute the Java/Rust examples or Docker research demo and is not a browser end-to-end test.
4. Commit and push the reviewed changes; verify the GitHub Pages build before announcing publication.

There is no original package manifest or framework build/test command in this static export. Recover the original source project before undertaking a larger application redesign. Keep user-local files out of deployments.
