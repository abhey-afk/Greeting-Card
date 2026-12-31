import { chromium } from '@playwright/test';
import fs from 'node:fs';
fs.mkdirSync('artifacts', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const report = [];
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto('http://127.0.0.1:5177');
    await page.waitForTimeout(3000);
    const renderer = await page.locator('[data-renderer="webgl"]').count();
    await page.screenshot({ path: 'artifacts/cinema-intro-' + width + '.png', fullPage: true });
    await page.getByRole('button', { name: 'Open Your Surprise' }).click();
    await page.getByRole('button', { name: 'There’s more' }).waitFor();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: 'artifacts/cinema-tunnel-' + width + '.png', fullPage: false });
    await page.getByRole('button', { name: 'There’s more' }).click();
    await page.getByRole('button', { name: 'A letter for you' }).waitFor();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: 'artifacts/cinema-name-' + width + '.png', fullPage: true });
    await page.getByRole('button', { name: 'A letter for you' }).click();
    await page.getByRole('button', { name: 'I have three wishes for you' }).click();
    for (const title of ['Happiness', 'Success', 'Peace']) await page.getByRole('button', { name: new RegExp(title) }).click();
    await page.screenshot({ path: 'artifacts/cinema-wishes-' + width + '.png', fullPage: true });
    await page.getByRole('button', { name: 'Let’s welcome 2027' }).click();
    await page.getByRole('button', { name: 'One last thing', exact: true }).waitFor();
    await page.waitForTimeout(3500);
    await page.screenshot({ path: 'artifacts/cinema-year-' + width + '.png', fullPage: true });
    report.push({ width, renderer, yearRenderer: await page.locator('.year-canvas[data-ready="true"]').count(), errors });
    await page.close();
  }
  console.log(JSON.stringify(report, null, 2));
} finally { await browser.close(); }
