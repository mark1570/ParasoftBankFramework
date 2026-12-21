import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 2,

  reporter: [
    ['list'],                                              // live output in terminal
    ['html', { outputFolder: 'playwright-report', open: 'never' }],  // HTML report
  ],

  use: {
    baseURL: 'https://parabank.parasoft.com/parabank/',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',   // optional: keep video only for failures
  },

  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        viewport: null,
        deviceScaleFactor: undefined,
        launchOptions: { args: ['--start-maximized'] },
      },
    },
  ],
});