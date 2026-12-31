import { test, expect } from '@playwright/test';

test('native scroll pin releases on chapter change and replay', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open Your Surprise' }).click();
  await expect(page.locator('.pin-spacer')).toHaveCount(1);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
  await page.getByRole('button', { name: 'There’s more' }).click();
  await expect(page.locator('.scene-2')).toBeVisible();
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.getByRole('link').click();
  await expect(page.locator('.scene-0')).toBeVisible();
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
});

test('entire experience survives unavailable WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') return null;
      return original.apply(this, [type, ...args] as Parameters<typeof original>);
    } as typeof original;
  });
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('[data-renderer="webgl"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Open Your Surprise' }).click();
  await page.getByRole('button', { name: 'There’s more' }).click();
  await page.getByRole('button', { name: 'A letter for you' }).click();
  await page.getByRole('button', { name: 'I have three wishes for you' }).click();
  await page.getByRole('button', { name: /Happiness/ }).click();
  await page.getByRole('button', { name: 'Step into 2027' }).click();
  await expect(page.locator('.scene-5')).toBeVisible();
  await expect(page.locator('.year')).toHaveCSS('opacity', '1');
  await page.getByRole('button', { name: 'One last thing', exact: true }).click();
  await page.getByRole('button', { name: 'Experience Again' }).click();
  await expect(page.locator('.scene-0')).toBeVisible();
  expect(errors).toEqual([]);
});

test('WebGL context loss keeps navigation available', async ({ page }) => {
  await page.goto('/');
  const world = page.locator('.world-canvas[data-ready="true"]');
  await expect(world).toBeVisible({ timeout: 15000 });
  await world.locator('canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })));
  await expect(page.locator('.world-canvas')).toHaveCount(0);
  await expect(page.locator('[data-renderer="fallback"]')).toBeVisible();
  await page.getByRole('button', { name: 'Open Your Surprise' }).click();
  await expect(page.locator('.scene-1')).toBeVisible();
  await page.getByRole('button', { name: 'There’s more' }).click();
  await expect(page.locator('.scene-2')).toBeVisible();
});

test('lite mode and motion pause retain readable content', async ({ page }) => {
  await page.goto('/?quality=lite');
  await page.getByRole('button', { name: 'Pause animations' }).click();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Open Your Surprise' }).click();
  await page.getByRole('button', { name: 'There’s more' }).click();
  await expect(page.locator('.kinetic-letter').first()).toHaveCSS('opacity', '1');
  await page.getByRole('button', { name: 'Resume animations' }).click();
  await expect(page.locator('[data-renderer="webgl"]')).toHaveCount(0);
});

test('tilted wish cards stay clickable across their whole surface', async ({ page }) => {
  await page.goto('/?quality=lite');
  await page.getByRole('button', { name: 'Open Your Surprise' }).click();
  for (const name of ['There’s more', 'A letter for you', 'I have three wishes for you']) await page.getByRole('button', { name }).click();
  const card = page.locator('.wish-card').nth(1);
  await expect(card).toBeVisible();
  await page.waitForTimeout(2000);
  await card.scrollIntoViewIfNeeded();
  const missed = await card.evaluate((element: HTMLElement) => {
    const entry = element.parentElement!;
    let count = 0;
    for (const tilt of [-5, 5]) {
      element.style.transform = `rotateX(${tilt}deg) rotateY(${tilt}deg)`;
      const box = entry.getBoundingClientRect();
      for (const fx of [.2, .5, .8]) for (const fy of [.2, .5, .8]) {
        const y = box.y + box.height * fy;
        if (y < 0 || y > innerHeight) continue;
        if (!document.elementFromPoint(box.x + box.width * fx, y)?.closest('button')) count++;
      }
    }
    return count;
  });
  expect(missed).toBe(0);
});
