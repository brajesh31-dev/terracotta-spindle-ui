# Verification

```sh
npm test
npm install --no-save --no-package-lock playwright
npx playwright install chromium
npm run test:browser
```

Use `CHROMIUM_BIN` for a custom Chromium executable. Set `TERRACOTTA_EVIDENCE` to save browser screenshots outside the repository. The browser suite checks native keyboard reorder, stable IDs, mouse/touch cancellation and commit, mobile reduced motion, pitch spacing and repeat geometry. The packaging suite verifies all standalone archives and the umbrella with independent offline consumer installs.
