import { defineConfig, devices } from '@playwright/test'

// Smoke-тесты в настоящем браузере.
// Локально и в CI — против собранной версии (vite preview).
// После публикации — против сайта: BASE_URL=https://... npm run test:e2e
const baseURL = process.env.BASE_URL ?? 'http://localhost:4173/'

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'mobile-chrome', use: { ...devices['Pixel 7'] } }],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'npm run preview -- --port 4173 --strictPort',
        url: 'http://localhost:4173/',
        reuseExistingServer: !process.env.CI,
      },
})
