---
source: observed-failure
disposition: open
---

# Check the install before bisecting a tool crash

`mtc` crashed with "Unable to access Marko File outside of a compilation" after a rebase, and a full `git bisect` blamed an unrelated commit. The cause was a worktree whose `node_modules` still held a real `@marko/compiler` directory from an earlier npm install, so two compiler copies loaded; `pnpm install --frozen-lockfile` reported it up to date. A crash inside a tool, rather than a type error, points at the environment first: compare the stack's package paths and reinstall before bisecting code.

Disposition: open — maintainers, raised 2026-12-15
