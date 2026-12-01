# LostLibrary Toolkit

- Runtime: Node.js 24, npm workspaces, ESM. Run `npm ci --ignore-scripts` and `npm run check`.
- Keep each package independent of application databases, sessions, branding and private data.
- Put public APIs under `src/`; keep implementation details out of package exports.
- Preserve the originating license and NOTICE when extracting existing code.
- Use Portuguese Conventional Commit messages and the documentation headers/index/footer established in README.md.
- Mark unimplemented packages as planned; do not describe scaffolding as a completed integration.
- Keep version history consistent with CHANGELOG.md#versioning and each package changelog.
- Publishing Git commits does not authorize registry publication or changes in consumer projects.
