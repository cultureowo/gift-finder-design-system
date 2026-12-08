# Review checklists

## Design Review

- [ ] Verify the 16 px alert padding, 16 px card and button radii, and 12 px alert radius.
- [ ] Review all five states across the responsive stand widths, including long alert text at 288 px.
- [ ] Confirm the disabled fallback CTA, visible keyboard focus on Back to quiz and the primary gradient override.

## Code Review

- [ ] Confirm JSON and CSS aliases resolve consistently through Primitive → Semantic → Component.
- [ ] Confirm the native CTA and handler share their disabled condition, and Back to quiz retains the global `isDisabled` contract.
- [ ] In fallback, toggle `isDisabled` on and confirm Back to quiz is disabled. Toggle it off and confirm keyboard activation produces one `onBack()` event and one `onStatusChange("default")` event.
- [ ] Confirm the public props, callback events and non-fallback states behave as documented.
- [ ] Review the build, TypeScript and [Design QA](DESIGN_QA.md) regression results before approving.
