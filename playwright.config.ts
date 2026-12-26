import { defineConfig, devices } from '@playwright/test';

const previewOrigin = 'http://localhost:4173';
const previewPath = process.env.KITTY_PAGES_TEST === '1' ? '/ellas-kpop-kitty-world/' : '/';
const previewUrl = previewOrigin + previewPath;
const testUrl = process.env.KITTY_TEST_URL;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.e2e.ts',
  workers: 1,
  timeout: 45_000,
  reporter: 'list',
  use: {
    baseURL: testUrl ?? previewUrl,
    channel: process.env.KITTY_BROWSER ?? 'chrome',
    actionTimeout: 7000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    serviceWorkers: 'allow',
  },
  projects: [
    { name: 'työpöytä', use: { viewport: { width: 1280, height: 900 } } },
    { name: 'android-emulaatio', use: { ...devices['Pixel 7'], defaultBrowserType: 'chromium' } },
  ],
  webServer: testUrl ? undefined : {
    command: previewPath === '/' ? 'npm run preview' : 'npm run preview -- --base ' + previewPath,
    url: previewUrl,
    reuseExistingServer: false,
  },
});
