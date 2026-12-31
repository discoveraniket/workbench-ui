# Versioning & Releasing Guide

`@discoveraniket/workbench-ui` follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html) (`MAJOR.MINOR.PATCH`). `package.json`'s `"version"` field is the single source of truth.

## Version Bump Rules

- **`patch` (`0.1.1`):** Bug fixes, CSS tweaks, docs, internal refactors.
- **`minor` (`0.2.0`):** New components, props, or tokens (and breaking changes while on `0.x`).
- **`major` (`1.0.0`):** First stable public API and any breaking change after `1.0.0`.

## Release Checklist

1. Ensure the working tree is clean on the default branch.
2. Move items under `## [Unreleased]` in [CHANGELOG.md](../CHANGELOG.md) into a new dated version section (e.g. `## [0.2.0] - YYYY-MM-DD`).
3. Run the full verification gate:
   ```bash
   npm run check
   ```
4. Bump the version and create the Git tag:
   ```bash
   npm version minor   # or patch / major
   ```
5. Push the commit and tag:
   ```bash
   git push && git push --tags
   ```
6. Publish to public npm:
   ```bash
   npm publish --access public
   ```

## Installing in Consuming Apps (CI / Render)

- **Preferred (after publishing to npm):**
  ```bash
  npm install @discoveraniket/workbench-ui
  ```
- **Stepping stone (from public GitHub tag):**
  ```bash
  npm install github:discoveraniket/workbench-ui#v<version>
  ```
  Avoid `file:../...` links in hosted CI/CD environments (such as Render), which cannot access sibling local directories.
