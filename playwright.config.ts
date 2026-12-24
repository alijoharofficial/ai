import { defineConfig, devices } from '@playwright/test'

// Set BASE_URL to Vercel preview URL when running in CI, else local
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  retries: 1,
  workers: 1,
  reporter: [['list'], ['json', { outputFile: 'qa/test-results.json' }]],
  use: {
    baseURL: BASE_URL,
    screenshot: 'only-on-failure',
    // Use pre-installed Chromium
    launchOptions: {
      executablePath: '/opt/pw-browsers/chromium',
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
