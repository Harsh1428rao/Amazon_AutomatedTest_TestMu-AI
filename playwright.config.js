const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  timeout: 60000,
  use: {
    headless: false,
    channel: 'chrome', // Uses your real installed Chrome — bypasses bot detection
    viewport: { width: 1280, height: 800 },
  },
});
