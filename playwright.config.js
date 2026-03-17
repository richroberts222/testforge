// Minimal Playwright configuration that tells the test runner where tests live and uses the local Edge browser on Windows.
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    channel: 'msedge',
    headless: true,
  },
});
