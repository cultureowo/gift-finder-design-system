# Changelog

## GiftSearchWidget v1.0

- Five controlled states: default, loading, error, retry and fallback.
- React + TypeScript Props API with configurable copy, retry settings, disabled behavior and callbacks for search, retry, back and requested status changes.
- CSS tokens with Primitive → Semantic → Component aliases.
- Responsive Stand with 1200, 960, 720, 448 and 288 px container presets and a manual width slider.
- Controls for live prop editing and Actions Log for observing callbacks and state changes.
- Accessibility through native buttons, visible keyboard focus, alert and status semantics, and an accessible progress bar.

### Bug fixes

- [GF-BUG-01](docs/BUG_REPORTS.md#gf-bug-01--alert-padding-mismatch) — alert padding consumes the 16 px spacing alias.
- [GF-BUG-02](docs/BUG_REPORTS.md#gf-bug-02--fallback-search-action) — fallback blocks search in the UI and handler. Back to quiz calls `onBack()` when controls are enabled.
- [GF-BUG-03](docs/BUG_REPORTS.md#gf-bug-03--hardcoded-radius-values) — button and alert consume dedicated radius tokens.
