import { defineConfig, devices } from '@playwright/test';

const desktop = devices['Desktop Chrome'];

export default defineConfig({
  testDir: './tests/visual',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 60_000,
  expect: {
    timeout: 15_000,
    toHaveScreenshot: {
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
      // 한글은 Pretendard로 같게 그려진다. 한자(궁반 숫자·24산·안내의 飛·宮)는
      // 시스템 글꼴로 떨어져, 이 환경과 GitHub Actions의 픽셀이 최대 약 0.28% 달랐다.
      // 0.5%까지는 그 가장자리 차이로 보고, 줄이 통째로 바뀌는 레이아웃 차이는 그대로 실패한다.
      maxDiffPixelRatio: 0.005,
    },
  },
  reporter: process.env.CI ? [['html', { open: 'never' }], ['github'], ['list']] : 'list',
  snapshotPathTemplate: '{testDir}/baselines/{arg}-{projectName}-{platform}{ext}',
  use: {
    ...desktop,
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    colorScheme: 'light',
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1',
    url: 'http://127.0.0.1:4173/compass.html?force=desktop',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
