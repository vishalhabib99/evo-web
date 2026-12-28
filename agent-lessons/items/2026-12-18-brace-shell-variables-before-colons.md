---
source: observed-failure
disposition: open
---

# Brace shell variables before a colon in zsh

A force-push written as `--force-with-lease=$P:<sha>` and then `"+refs/heads/$P:refs/heads/$P"` failed twice, because zsh reads `$P:c…` and `$P:r…` as variable modifiers and mangles the argument. The first failure still printed exit code 0 from the trailing `echo`. Write `${P}:` in git refspecs and leases, and check the push output for `forced update` instead of the exit code.

Disposition: open — maintainers, raised 2026-12-18
