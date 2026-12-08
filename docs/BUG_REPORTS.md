# GiftSearchWidget bug reports

## GF-BUG-01 — Alert Padding Mismatch

The reported visual mismatch was 12 px versus the required 16 px. In the imported snapshot, the alert already resolved to 16 px through the card padding variable. It now explicitly uses `padding: var(--spacing-alert)`, an alias of semantic card spacing. Verify with GF-DQA-03.

## GF-BUG-02 — Fallback Search Action

The imported snapshot already disabled the fallback CTA at the DOM level, but its handler only guarded busy and globally disabled states. The same condition now guards the handler and the native button. Back to quiz calls `onBack()` with `isDisabled=false`. Verify with GF-DQA-05.

## GF-BUG-03 — Hardcoded Radius Values

In the imported snapshot, the alert inherited a 20 px card radius and the buttons used the 16 px control radius. The card now resolves to 16 px, buttons use `var(--radius-button)` via semantic card radius, and alerts use `var(--radius-alert)` at 12 px. Verify with GF-DQA-03.
