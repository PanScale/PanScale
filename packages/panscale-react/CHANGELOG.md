# @panscale/react

## 0.3.4

### Patch Changes

- [#19](https://github.com/PanScale/PanScale/pull/19) [`a30fc95`](https://github.com/PanScale/PanScale/commit/a30fc95a327f1316c1f2289dba97f1260846ef4f) Thanks [@byoklab](https://github.com/byoklab)! - Add a package description.

- [#16](https://github.com/PanScale/PanScale/pull/16) [`5dfda76`](https://github.com/PanScale/PanScale/commit/5dfda760cfda52fffcc03747ad8305c0c320db2a) Thanks [@byoklab](https://github.com/byoklab)! - The package has a README.

- [#15](https://github.com/PanScale/PanScale/pull/15) [`782e5a7`](https://github.com/PanScale/PanScale/commit/782e5a7faecb52791fa16ad859f0054586ff5a31) Thanks [@byoklab](https://github.com/byoklab)! - Development tooling only: the workspace now typechecks with TypeScript 7. No change to the published code or its API.

## 0.3.3

### Patch Changes

- Peer dependencies on other `@panscale` packages are now version ranges, not one exact version: `@panscale/react` and `@panscale/react-native` accept `@panscale/core` 0.3 and 0.4 (and `@panscale/react` accepts `@panscale/web` 0.3 and 0.4). `@panscale/web` 0.4 needs `@panscale/core` 0.4, which has the `bounds` option it passes through.

## 0.3.2

### Patch Changes

- [#8](https://github.com/PanScale/PanScale/pull/8) [`5760096`](https://github.com/PanScale/PanScale/commit/5760096d254d0c3343adc39ed864faab6e9ab3ae) Thanks [@byoklab](https://github.com/byoklab)! - Publish with the built `dist/` folder. 0.3.1 was published without it, so it cannot be used; this release has the same code as 0.3.1 and the package contents of 0.3.0.

- Updated dependencies [[`5760096`](https://github.com/PanScale/PanScale/commit/5760096d254d0c3343adc39ed864faab6e9ab3ae)]:
  - @panscale/core@0.3.2
  - @panscale/web@0.3.2

## 0.3.1

### Patch Changes

- [#3](https://github.com/PanScale/PanScale/pull/3) [`cdd1aae`](https://github.com/PanScale/PanScale/commit/cdd1aae90b68f6e3e38050d4309b3449c736f39a) Thanks [@byoklab](https://github.com/byoklab)! - Change the content size after creation. `Scaler` gets `setContentSize(width, height)`. The web adapter's resize handler now reads the size set by `updateContentSize`, so a resize no longer puts the scroll back inside the size given at creation. `useScaler` passes a changed `contentWidth` / `contentHeight` option to the live scaler, and the React Native `ScalerView` does the same when its `contentWidth` / `contentHeight` props change.

- [#5](https://github.com/PanScale/PanScale/pull/5) [`eedf4d0`](https://github.com/PanScale/PanScale/commit/eedf4d05ff40816ee92c8243cc79438b33089cc0) Thanks [@byoklab](https://github.com/byoklab)! - Add the `repository` field to package.json so npm provenance can link each release to its source.

- Updated dependencies [[`cdd1aae`](https://github.com/PanScale/PanScale/commit/cdd1aae90b68f6e3e38050d4309b3449c736f39a), [`eedf4d0`](https://github.com/PanScale/PanScale/commit/eedf4d05ff40816ee92c8243cc79438b33089cc0)]:
  - @panscale/core@0.3.1
  - @panscale/web@0.3.1
