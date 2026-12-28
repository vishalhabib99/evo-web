---
source: user-correction
disposition: open
---

# Test behavior, not that something rendered

A new date field shipped with SSR snapshot tests of each story, a test that an icon existed, and browser tests that repeated the date helpers' unit tests; the user had all of them removed. Test only what a consumer or assistive technology relies on (names, descriptions, states, events, form values) and what isn't already covered at a lower level.

Disposition: open — maintainers, raised 2026-12-17
