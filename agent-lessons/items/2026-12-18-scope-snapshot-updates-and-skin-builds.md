---
source: observed-failure
disposition: open
---

# Scope snapshot updates to exact files, and build Skin with its full script

Three times, `vitest run -u <path>` in evo-marko ran the whole suite and rewrote unrelated snapshots, which then had to be reverted by hand, even with an exact file path. Vitest 5's `--update` takes a value, so `-u <path>` consumes the path as that value and drops the filter. Put the flag after the paths (`vitest run <paths> --update`), and check `git status` for snapshot files outside the change before committing. Separately, `npm run build:css` in `packages/skin` deletes the rest of `dist/` (mixins, SVGs); use `npm run build` there, and rerun it after every Skin change before testing components that import it, since they read `dist/`.

Disposition: open — maintainers, raised 2026-12-18
