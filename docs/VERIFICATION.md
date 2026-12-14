# Verification

```sh
npm test
npm ci
npm run build
npx playwright install chromium # only if Chromium is not installed already
npm run test:browser
```

Use `CHROMIUM_BIN` for a custom Chromium executable. Set `TERRACOTTA_EVIDENCE` to save browser screenshots outside the repository. The browser suite checks native keyboard reorder, stable IDs, mouse/touch cancellation and commit, mobile reduced motion, pitch spacing and repeat geometry. The packaging suite verifies all standalone archives and the umbrella with independent offline consumer installs.
