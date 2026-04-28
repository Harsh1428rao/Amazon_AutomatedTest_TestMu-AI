// @ts-check
require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,

  use: {
    baseURL: 'https://www.amazon.in',
    trace: 'on',
  },

  projects: [
    {
      name: 'LambdaTest Chrome',
      use: {
        browserName: 'chromium',

        connectOptions: {
          wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
            browserName: 'Chrome',
            browserVersion: 'latest',
            'LT:Options': {
              platform: 'Windows 10',
              build: 'Playwright Amazon Tests',
              name: 'Amazon Automation Test',
              user: process.env.LT_USERNAME,
              accessKey: process.env.LT_ACCESS_KEY,
              video: true,
              console: true,
            }
          }))}`
        }
      }
    }
  ]
});