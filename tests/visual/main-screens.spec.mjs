import { expect, test } from '@playwright/test';

/**
 * 주요 화면 시각 회귀.
 * 화면: 데스크톱·모바일 페이지의 첫 화면, 사용 안내, 궁반.
 * 너비: 360·390·430(휴대폰), 768·1024(태블릿).
 * 기준 이미지는 Linux Chromium에서 만들고 GitHub Actions가 같은 브라우저로 비교한다.
 * 날짜·오늘의 괘·첫 방문 안내는 고정해 두어 픽셀이 날짜에 따라 흔들리지 않게 한다.
 */

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
];

const PAGES = [
  { id: 'desktop', path: '/compass.html?force=desktop' },
  { id: 'mobile', path: '/compass-mobile.html?force=mobile' },
];

const FROZEN_TIME = new Date('2026-11-30T03:00:00.000Z');

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: FROZEN_TIME });
  await page.addInitScript(() => {
    const saved = {
      beginnerTutorialSeen: 'true',
      'xuankong-step-help-coach-seen': 'true',
      'xuankong-quick-rescue-seen': 'true',
      'xuankong-theme': 'light',
      'xuankong-user-mode': 'beginner',
      'iching-circle-daily|2026-11-30|hexagram': JSON.stringify({
        value: 1,
        unit: 'hexagram',
        method: 'uniform-crypto-v1',
      }),
      'iching-circle-daily|2026-11-30|line': JSON.stringify({
        value: 0,
        unit: 'line',
        method: 'uniform-crypto-v1',
      }),
    };
    for (const [key, value] of Object.entries(saved)) localStorage.setItem(key, value);
  });
});

async function openCompass(page, path, viewport) {
  page.on('pageerror',error=>console.error(`App runtime error: ${error.message}`));
  await page.setViewportSize(viewport);
  await page.goto(path, { waitUntil: 'domcontentloaded' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images]
        .filter((img) => !img.complete)
        .map((img) => new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        })),
    );
  });
  const fontReady = await page.evaluate(() =>
    [...document.fonts].some((face) => /pretendard/i.test(face.family) && face.status === 'loaded'),
  );
  expect(fontReady, 'Pretendard 글꼴이 로드되어야 기준 이미지가 같습니다').toBe(true);
  await expect(page.locator('#starGrid .palace')).toHaveCount(9);
  await expect(page.locator('#workspace-analysis')).toBeVisible();
  await expect(page.locator('#mountainLabels .mountain')).toHaveCount(24);
  await expect(page.locator('#sitting')).toHaveText('남（午）');
  await expect(page.locator('#facing')).toHaveText('북（子）');
  await page.waitForFunction(() => {
    const grid = document.getElementById('starGrid');
    const beam = grid && grid.querySelector('.fx-beam-wrap');
    if (!grid || !beam || grid.classList.contains('fx-develop') || grid.classList.contains('fx-dev-wait')) return false;
    return !beam.classList.contains('is-on');
  });
  expect(await page.locator('#instrument').evaluate(instrument=>{const panel=instrument.getBoundingClientRect();return [...instrument.querySelectorAll('.mountain')].every(node=>{const r=node.getBoundingClientRect();return r.left>=panel.left&&r.right<=panel.right;});}),'24산 라벨이 나침반 패널 안에 있어야 합니다').toBe(true);
}

async function shoot(page, name) {
  await expect(page).toHaveScreenshot(`${name}.png`, {
    animations: 'disabled',
    caret: 'hide',
    scale: 'css',
  });
}

test.describe('주요 화면', () => {
  for (const screen of PAGES) {
    for (const viewport of VIEWPORTS) {
      const name = `${screen.id}-${viewport.width}`;

      test(`${screen.id} 첫 화면 ${viewport.width}`, async ({ page }) => {
        await openCompass(page, screen.path, viewport);
        await expect(page.locator('#periodName')).toHaveText('9운');
        await shoot(page, `${name}-home`);
      });

      test(`${screen.id} 사용 안내 ${viewport.width}`, async ({ page }) => {
        await openCompass(page, screen.path, viewport);
        await page.locator('#openGuide').click();
        await expect(page.locator('#guideDialog')).toBeVisible();
        await expect(page.locator('#guideTitle')).toHaveText('7단계로 주택 분석 완료');
        await expect(page.locator('#guideContent .tour-card')).toHaveCount(7);
        await shoot(page, `${name}-guide`);
      });

      test(`${screen.id} 궁반 ${viewport.width}`, async ({ page }) => {
        await openCompass(page, screen.path, viewport);
        await page.locator('#chartStep').evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await expect.poll(()=>page.locator('#chartStep').evaluate(el=>Math.abs(el.getBoundingClientRect().top))).toBeLessThan(160);
        await expect(page.locator('#chartTitle')).toContainText('午산子향');
        await expect(page.locator('#starGrid .palace')).toHaveCount(9);
        await shoot(page, `${name}-chart`);
      });
    }
  }
});
