/**
 * 포트폴리오 사이트 검증 스크립트
 * 실행: node .playwright/verify.cjs
 */
const { chromium } = require('playwright');
const path = require('path');

const FILE_URL = 'file:///' + path.resolve(__dirname, '../index.html').replace(/\\/g, '/');
const SCREENSHOT_DIR = path.resolve(__dirname, 'screenshots');

const fs = require('fs');
if (!fs.existsSync(SCREENSHOT_DIR)) fs.mkdirSync(SCREENSHOT_DIR);

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // ── 데스크탑 ──
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(FILE_URL, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);

  await page.screenshot({ path: `${SCREENSHOT_DIR}/hero.png` });

  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/about.png` });

  await page.locator('#experience').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/experience.png` });

  await page.locator('#skills').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/skills.png` });

  // ── 모바일 ──
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(FILE_URL, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${SCREENSHOT_DIR}/mobile_hero.png` });

  await browser.close();
  console.log('✅ 스크린샷 저장 완료:', SCREENSHOT_DIR);
})();
