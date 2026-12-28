---
source: observed-failure
disposition: open
---

# Use absolute paths when working across worktrees

Three times, a command that `cd`'d to a sibling worktree failed, the shell returned to the previous worktree, and the next commands ran there: a `git rebase --skip` in the wrong checkout a `git push` of the wrong branch, which the remote rejected only because it wasn't a fast-forward, and an interactive rebase that a relative `cd ../<topic>` sent into the wrong worktree, where it happened to change nothing. When a task spans several worktrees, start each git command with `cd <absolute path> &&` or use `git -C <absolute path>`, and check `git log --oneline -1` before a push or rebase.

Disposition: open — maintainers, raised 2026-12-17
