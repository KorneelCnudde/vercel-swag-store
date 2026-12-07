import { readFileSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';
import { devMode, remoteBaseUrl, startsLocalServer } from './e2e/support/env';

// `pnpm test:dev` sets PLAYWRIGHT_DEV: test the running `next dev` server, whose URL is in `.next/dev/lock`.
const devServerUrl = () => {
  try {
    return JSON.parse(readFileSync('.next/dev/lock', 'utf8')).appUrl as string;
  } catch {
    throw new Error('No running dev server (.next/dev/lock missing). Start it with `pnpm dev`.');
  }
};

// Set PLAYWRIGHT_BASE_URL to test a deployed site; otherwise a local production build is used.
const baseURL = remoteBaseUrl || (devMode ? devServerUrl() : 'http://localhost:3100');

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // Dev compiles each route on first request, so allow more time there.
  timeout: devMode ? 60_000 : 30_000,
  expect: { timeout: devMode ? 15_000 : 5_000 },
  // CLAUDECODE is set by Claude Code: a compact reporter keeps the output (and token cost) small.
  reporter: process.env.CI
    ? [['github'], ['html', { open: 'never' }]]
    : process.env.CLAUDECODE
      ? './e2e/support/agent-reporter.ts'
      : 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: startsLocalServer
    ? { command: 'pnpm next start -p 3100', url: baseURL, reuseExistingServer: !process.env.CI }
    : undefined,
});
