import { test, expect } from '@playwright/test';
import { at, button, walkTo } from './journey';

test('native scroll pin releases on chapter change and replay', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await walkTo(page, 'moment');
  await expect(page.locator('.pin-spacer')).toHaveCount(1);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
  await button(page, 'There’s more').click();
  await at(page, 'name');
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await button(page, 'Restart').click();
  await at(page, 'hello');
});

test('entire experience survives unavailable WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type.includes('webgl')) return null;
      return original.apply(this, [type, ...args] as Parameters<typeof original>);
    } as typeof original;
  });
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('[data-renderer="webgl"]')).toHaveCount(0);
  await walkTo(page, 'newyear');
  await expect(page.locator('.year')).toHaveCSS('opacity', '1', { timeout: 10000 });
  await button(page, 'One last thing').click();
  await button(page, 'Experience Again').click();
  await at(page, 'hello');
  expect(errors).toEqual([]);
});

test('WebGL context loss keeps navigation available', async ({ page }) => {
  await page.goto('/');
  const world = page.locator('.world-canvas[data-ready="true"]');
  await expect(world).toBeVisible({ timeout: 15000 });
  await world.locator('canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })));
  await expect(page.locator('.world-canvas')).toHaveCount(0);
  await expect(page.locator('[data-renderer="fallback"]')).toBeVisible();
  await walkTo(page, 'name');
});

test('lite mode and motion pause retain readable content', async ({ page }) => {
  await page.goto('/?quality=lite');
  await button(page, 'Pause animations').click();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByText("Akash said: only for Mehak. That's you, right?")).toBeVisible();
  await walkTo(page, 'name');
  await expect(page.locator('.kinetic-letter').first()).toHaveCSS('opacity', '1');
  await button(page, 'Resume animations').click();
  await expect(page.locator('[data-renderer="webgl"]')).toHaveCount(0);
});

test('restarting mid-opening cancels the pending chapter change', async ({ page }) => {
  await page.goto('/?quality=lite');
  await walkTo(page, 'envelope');
  await button(page, 'Open Your Surprise').click();
  await button(page, 'Restart').click();
  await at(page, 'hello');
  await page.waitForTimeout(5500);
  await expect(page.locator('.app')).toHaveAttribute('data-scene', 'hello');
});

test('easter eggs, sound and sharing respond', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: undefined });
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text: string) => { (window as unknown as { copied: string }).copied = text; } } });
  });
  await page.goto('/?quality=lite');
  await button(page, 'Turn sound on').click();
  await expect(button(page, 'Turn sound off')).toHaveAttribute('aria-pressed', 'true');
  await button(page, 'Turn sound off').click();
  await expect(button(page, 'Turn sound on')).toHaveAttribute('aria-pressed', 'false');
  await walkTo(page, 'envelope');
  await button(page, 'A tiny sleeping star').click();
  await expect(page.getByText('zzz... five more minutes...')).toBeVisible();
  await button(page, 'Open Your Surprise').click();
  await button(page, 'Skip animation').click();
  await button(page, 'There’s more').click();
  for (const line of ['Hi.', 'Oh, hello again.', "You're really committed to this.", "Fine. Here's a tiny sparkle."]) {
    await button(page, 'A decorative star').click();
    await expect(page.getByText(line, { exact: true })).toBeVisible();
  }
  for (const name of ['Keep going', 'Continue', 'A letter for you', 'I have three wishes for you', 'One tiny mission', 'Skip the mission', 'One last thing']) await button(page, name).click({ timeout: 12000 });
  for (let i = 0; i < 3; i++) await button(page, 'A glowing heart').click();
  await expect(page.getByText("Secret unlocked: this one was always yours, Mehak.")).toBeVisible();
  await button(page, 'Share this surprise').click();
  await expect(page.getByText('Link copied. Pass the magic on.')).toBeVisible();
  const copied = await page.evaluate(() => (window as unknown as { copied: string }).copied);
  expect(copied).not.toMatch(/mehak|akash/i);
});

test('tilted wish cards stay clickable across their whole surface', async ({ page }) => {
  await page.goto('/?quality=lite');
  await walkTo(page, 'wishes');
  const card = page.locator('.wish-card').nth(1);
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
