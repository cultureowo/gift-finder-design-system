# GiftSearchWidget Design QA

Use the [Storybook-style Playground](../README.md#run). Start with `retryCount=2`, `maxRetries=3`, Demo transitions off and `isDisabled` unchecked.

| ID | Steps | Expected result |
| --- | --- | --- |
| GF-DQA-01 | Select default and click the primary CTA. | CTA is enabled. Actions Log shows `onSearch()` and the requested loading status. |
| GF-DQA-02 | Select loading and try the primary CTA. | CTA is disabled, the loading status is visible and no search callback is logged. |
| GF-DQA-03 | Select error, inspect the alert and click Retry. | Alert has 16 px padding and 12 px radius, CTA has 16 px radius and Actions Log shows `onRetry()`. |
| GF-DQA-04 | Select retry and change progress to 67%. | The disabled CTA, wait panel and progressbar are visible. The accessible progress value is 67. |
| GF-DQA-05 | Select fallback, try Search, then tab to Back to quiz and press Enter. | Search is disabled and has no callback. Back has visible focus and logs `onBack()` and the requested default status. |
| GF-DQA-06 | Select each state at 1200, 960, 720, 448 and 288 px. At 288 px, enter an 80+ character alert message. In default, toggle Primary. | The widget fits each container, the message wraps, and the CTA gradient updates with the primitive color. |

## Regression results

When checking responsive fit, compare the widget edges with the selected Canvas container. The Canvas can scroll horizontally for wider presets. Clear Actions Log before testing each callback so earlier entries cannot be mistaken for new events.

All six cases passed in Chrome headless using DevTools Protocol against the Vite Playground. The browser checks exercised all 25 state and container combinations, computed spacing and radii, callback logs, retry progress semantics, a 100-character unbroken helper message, the primitive color toggle, and keyboard focus and activation in fallback. The 288 px fallback screenshot was also visually inspected.

`npm run build` and `npx --no-install tsc --noEmit` passed. The project has no automated test script or checked-in test suite.
