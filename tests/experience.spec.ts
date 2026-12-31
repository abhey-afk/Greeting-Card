import { test, expect } from '@playwright/test';
import { at, button } from './journey';

for (const width of [360, 375, 390, 430, 768, 1440]) {
  test('complete experience at ' + width + 'px', async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height: width > 900 ? 900 : 844 });
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    const check = async (scene: string) => {
      await at(page, scene);
      await expect(page.locator('.app')).toHaveAttribute('data-scene', scene);
      await page.waitForTimeout(400);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
      const small = await page.locator('main button, header button, footer button').evaluateAll(all => all.filter(e => { const b = e.getBoundingClientRect(); return b.height < 43.5 || b.width < 43.5; }).map(e => e.textContent));
      expect(small).toEqual([]);
    };
    await page.goto('/');
    await check('hello');
    await expect(page.locator('img,audio,video')).toHaveCount(0);
    await button(page, "I'M TOO COOL FOR THIS 😎").click();
    await expect(page.getByText("Understandable. Akash will pretend that didn't hurt.")).toBeVisible();
    await button(page, 'FINE, SHOW ME ANYWAY').click(); await check('envelope');
    await button(page, 'Open Your Surprise').click();
    await expect(button(page, 'Opening your surprise...')).toBeDisabled();
    await expect(page.getByText('404 — BORING CONTENT NOT FOUND.')).toBeVisible();
    await check('moment');
    await button(page, 'There’s more').click(); await check('name');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Mehak');
    await button(page, 'Keep going').click(); await check('vibes');
    await button(page, 'Continue').click();
    await expect(page.getByText('404 — BAD VIBES NOT FOUND.')).toBeVisible();
    await button(page, 'A letter for you').click(); await check('letter');
    await button(page, 'Read all').click();
    await expect(page.locator('.letter-paragraph').last()).toHaveCSS('opacity', '1');
    await expect(button(page, 'Read all')).toHaveCount(0);
    await expect(page.getByRole('article')).toContainText('Hey Mehak');
    await expect(page.locator('.signature')).toHaveText('– Akash');
    await button(page, 'I have three wishes for you').click(); await check('wishes');
    for (const label of ['Happiness', 'Success', 'Peace']) {
      const card = button(page, new RegExp('· ' + label));
      for (const open of ['true', 'false', 'true']) { await card.click(); await expect(card).toHaveAttribute('aria-expanded', open); }
    }
    await expect(page.getByText('Overthinking has been put on airplane mode.')).toBeVisible();
    await button(page, 'One tiny mission').click(); await check('mission');
    for (let star = 1; star <= 5; star++) { await button(page, 'Collect star ' + star).click(); await expect(page.locator('.mission-status')).toContainText(star + '/5'); }
    await expect(page.getByText(/promoted to Chief Star Collector/)).toBeVisible();
    await expect(button(page, 'Skip the mission')).toHaveCount(0);
    await button(page, 'Step into 2027').click(); await at(page, 'newyear');
    await expect(page.locator('.countdown')).toHaveText('3');
    await expect(page.locator('.year-frame')).toBeVisible({ timeout: 10000 }); await check('newyear');
    await button(page, 'One last thing').click(); await check('final');
    await expect(page.getByText('Happy New Year 2027, Mehak.')).toBeVisible();
    await button(page, 'Back').click(); await check('newyear');
    await button(page, 'Skip animation').click();
    await button(page, 'One last thing').click(); await check('final');
    await button(page, 'Experience Again').click(); await check('hello');
    await expect(button(page, "I'M TOO COOL FOR THIS 😎")).toBeVisible();
    await button(page, 'Pause animations').click(); await expect(page.locator('canvas')).toHaveCount(0);
    await button(page, 'Resume animations').click();
    await expect.poll(() => page.locator('canvas').count()).toBeGreaterThan(0);
    expect(errors).toEqual([]);
  });
}

test('reduced motion and keyboard complete the journey', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/a-special-note');
  for (const control of [page.getByRole('link'), button(page, 'Turn sound on'), button(page, 'Pause animations'), button(page, "OKAY, I'M CURIOUS 👀")]) {
    await page.keyboard.press('Tab'); await expect(control).toBeFocused();
  }
  await page.keyboard.press('Enter'); await at(page, 'envelope');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  const press = async (name: string) => { await button(page, name).focus(); await page.keyboard.press('Enter'); };
  await press('Open Your Surprise'); await at(page, 'moment');
  await press('There’s more'); await press('Keep going'); await press('Continue');
  await expect(page.getByText('404 — BAD VIBES NOT FOUND.')).toBeVisible();
  await press('A letter for you'); await at(page, 'letter');
  await expect(button(page, 'Read all')).toHaveCount(0);
  await press('I have three wishes for you'); await press('One tiny mission'); await at(page, 'mission');
  await button(page, 'Collect star 1').focus();
  for (let i = 0; i < 5; i++) await page.keyboard.press('Enter');
  await expect(page.getByText(/promoted to Chief Star Collector/)).toBeVisible();
  await press('Step into 2027');
  await expect(page.locator('.year')).toHaveCSS('opacity', '1');
  await press('One last thing'); await press('Experience Again'); await at(page, 'hello');
});
