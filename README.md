# Gift Finder · Lab 21 · Task 3 — Storybook-style Playground

## Contents
- `src/GiftSearchWidget.tsx` — standalone strictly typed component with the exact Props API from Lab 21 Task 2.
- `src/StorybookPlayground.tsx` — live Controls, five width presets, slider, Actions Log and token cascade control.
- `src/tokens.css` and `tokens.json` — unchanged source tokens from Task 1 (58 DTCG tokens).
- `tailwind.config.cjs` — same Tailwind CSS v3 mapping from Task 1.
- `src/playground.css` — stylesheet for playground shell and UI, uses widget component token chain.

## Run
Requires Node.js 20+.
```
npm install
npm run dev
```
Open the local URL shown by Vite. For production build: `npm run build`.

## Publishing
Import the folder or Git repository into StackBlitz, or push to GitHub and deploy to Vercel/Netlify. Do **not** cite a local URL as the public submission. Share the *actual* published URL only after testing it while logged out.

## Testing
1. Switch five states: default, loading, error, retry, fallback.
2. Click all five viewport presets (container width 1200, 960, 720, 448, 288 px).
3. Check the 288px stress case (the Canvas itself may scroll to display larger presets; the widget must not overflow).
4. Edit `helperText` to 80+ characters, check wrapping.
5. Toggle the primitive primary color, observe gradient update through CSS alias chain.
6. Press Tab to verify focus indicator, then activate callback buttons and inspect Actions Log.
7. Toggle `isDisabled`, `answersPreserved`, retry count, retry delay, and progress.

## Contract notes
- `status` is controlled by the parent. The isolated component emits callbacks but never starts timers or network requests.
- The optional **Demo transitions** toggle updates parent state for demonstration only.
- Values of `retryCount`/`maxRetries` are clamped for display; the external controller decides when to enter `fallback`.
- The `errorTitle` and `helperText` fields fall back to localized defaults when empty.
- Changing primary color overrides the primitive token in the playground root, leaving Semantic and Component alias references intact.
- Browser viewport is not the same as the *test content container*: the presets correspond to 1440→1200, 1024→960, 768→720, 480→448 and 320→288.
