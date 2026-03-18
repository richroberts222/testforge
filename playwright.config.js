// Minimal Playwright configuration that tells the test runner where tests live and uses Playwright defaults for the browser runtime.
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    headless: true,
  },
});
