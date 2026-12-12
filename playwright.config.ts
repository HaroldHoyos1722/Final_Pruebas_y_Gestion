import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  workers: 1,
  retries: 0,
  timeout: 200_000,

  use: {
    baseURL: 'https://practicesoftwaretesting.com/',
    trace: 'on',
    screenshot: 'only-on-failure',
    locale: 'es-ES',
    testIdAttribute: 'data-test',
    headless: !!process.env.CI,
  },

  /* Configure projects for major browsers */
  projects: [
    //{ name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: {
        viewport: null,
        launchOptions: { args: ['--start-maximized'] },
        //storageState: '.auth/user.json',
      },
      //dependencies: ['setup'],
    },
    {
      name: 'edge',
      use: {
        channel: 'msedge',
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
