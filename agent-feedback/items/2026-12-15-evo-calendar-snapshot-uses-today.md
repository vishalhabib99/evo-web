---
type: dx
impact: low
effort: low
site: packages/evo-marko/src/tags/evo-calendar/test/test.server.ts › "renders default non-interactive calendar"
---

# Freeze the date in evo-calendar's default SSR snapshot

The snapshot renders the current month, so it fails whenever the month differs from when it was recorded (June 2026 in the snapshot). Fake the date with `vi.useFakeTimers({ now, toFake: ["Date"] })` as `evo-date-field`'s server test does.

Check: `cd packages/evo-marko && npx vitest run src/tags/evo-calendar` in any month but June 2026
