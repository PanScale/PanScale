# @panscale/core

## 0.4.1

### Patch Changes

- [#19](https://github.com/PanScale/PanScale/pull/19) [`a30fc95`](https://github.com/PanScale/PanScale/commit/a30fc95a327f1316c1f2289dba97f1260846ef4f) Thanks [@byoklab](https://github.com/byoklab)! - Add a package description.

- [#16](https://github.com/PanScale/PanScale/pull/16) [`5dfda76`](https://github.com/PanScale/PanScale/commit/5dfda760cfda52fffcc03747ad8305c0c320db2a) Thanks [@byoklab](https://github.com/byoklab)! - The package has a README.

- [#21](https://github.com/PanScale/PanScale/pull/21) [`24423bd`](https://github.com/PanScale/PanScale/commit/24423bdad953975d657e5513e45f262e7c32805d) Thanks [@byoklab](https://github.com/byoklab)! - A drag that rests for more than 100 ms before the finger lifts no longer glides on. The time passed to `doTouchEnd` is now compared with the last move.

- [#20](https://github.com/PanScale/PanScale/pull/20) [`9328d31`](https://github.com/PanScale/PanScale/commit/9328d31e2c2b4db7036e8bd477e7c42ebbbaa286) Thanks [@byoklab](https://github.com/byoklab)! - Without `requestAnimationFrame`, the fallback frame id is a real number, as the type says.

- [#15](https://github.com/PanScale/PanScale/pull/15) [`782e5a7`](https://github.com/PanScale/PanScale/commit/782e5a7faecb52791fa16ad859f0054586ff5a31) Thanks [@byoklab](https://github.com/byoklab)! - Development tooling only: the workspace now typechecks with TypeScript 7. No change to the published code or its API.

## 0.4.0

### Minor Changes

- [#10](https://github.com/PanScale/PanScale/pull/10) [`84cf572`](https://github.com/PanScale/PanScale/commit/84cf5726f3e650d0a4e8ec8f2910297b76656c3b) Thanks [@byoklab](https://github.com/byoklab)! - New opt-in `bounds` option: `{ kind: "keepVisible", minVisible }` lets the content move past the viewport edges while at least `minVisible` pixels stay in view. A wheel or pinch zoom stays anchored on the point under the cursor; a zoom out is never clamped, and a pan or zoom in that would hide the content stops with `minVisible` pixels left. The default, `{ kind: "contain" }`, is unchanged.

## 0.3.2

### Patch Changes

- [#8](https://github.com/PanScale/PanScale/pull/8) [`5760096`](https://github.com/PanScale/PanScale/commit/5760096d254d0c3343adc39ed864faab6e9ab3ae) Thanks [@byoklab](https://github.com/byoklab)! - Publish with the built `dist/` folder. 0.3.1 was published without it, so it cannot be used; this release has the same code as 0.3.1 and the package contents of 0.3.0.

## 0.3.1

### Patch Changes

- [#3](https://github.com/PanScale/PanScale/pull/3) [`cdd1aae`](https://github.com/PanScale/PanScale/commit/cdd1aae90b68f6e3e38050d4309b3449c736f39a) Thanks [@byoklab](https://github.com/byoklab)! - Change the content size after creation. `Scaler` gets `setContentSize(width, height)`. The web adapter's resize handler now reads the size set by `updateContentSize`, so a resize no longer puts the scroll back inside the size given at creation. `useScaler` passes a changed `contentWidth` / `contentHeight` option to the live scaler, and the React Native `ScalerView` does the same when its `contentWidth` / `contentHeight` props change.

- [#5](https://github.com/PanScale/PanScale/pull/5) [`eedf4d0`](https://github.com/PanScale/PanScale/commit/eedf4d05ff40816ee92c8243cc79438b33089cc0) Thanks [@byoklab](https://github.com/byoklab)! - Add the `repository` field to package.json so npm provenance can link each release to its source.
