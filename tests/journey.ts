import { expect, type Page } from '@playwright/test';

export const button = (page: Page, name: string | RegExp) => page.getByRole('button', { name, exact: typeof name === 'string' });
export const at = (page: Page, scene: string) => expect(page.locator('.scene-' + scene)).toBeVisible({ timeout: 12000 });
/** Walk the main path from the current first screen to the requested chapter. */
export async function walkTo(page: Page, target: string) {
  const steps: [string, string[]][] = [
    ['envelope', ["OKAY, I'M CURIOUS 👀"]], ['moment', ['Open Your Surprise']], ['name', ['There’s more']], ['vibes', ['Keep going']],
    ['letter', ['Continue', 'A letter for you']], ['wishes', ['I have three wishes for you']], ['mission', ['One tiny mission']],
    ['newyear', ['Skip the mission']], ['final', ['One last thing']],
  ];
  for (const [scene, names] of steps) {
    for (const name of names) await button(page, name).click();
    if (scene === 'moment') { const skip = button(page, 'Skip animation'); if (await skip.isVisible()) await skip.click(); }
    await at(page, scene);
    if (scene === target) return;
  }
}
