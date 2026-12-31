import { test, expect } from '@playwright/test';
for (const width of [360,375,390,430,768,1440]) {
 test('complete experience at '+width+'px', async ({page})=>{
  await page.setViewportSize({width,height:width>900?900:844});
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
  await page.goto('/');
  const check=async(scene:number)=>{
   await expect(page.locator('.app')).toHaveAttribute('data-scene',String(scene));
   await expect(page.locator('.scene-'+scene)).toBeVisible();
   await page.waitForTimeout(500);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  };
  await check(0);
  await expect(page.locator('img')).toHaveCount(0);
  await expect(page.locator('audio,video')).toHaveCount(0);
  await page.screenshot({path:'test-results/intro-'+width+'.png',fullPage:true});
  await page.getByRole('button',{name:'Open Your Surprise'}).click();
  await expect(page.getByRole('button',{name:'Opening your surprise...'})).toBeDisabled();
  await check(1);
  await page.getByRole('button',{name:'There’s more'}).click();await check(2);
  await page.getByRole('button',{name:'A letter for you'}).click();await check(3);
  await expect(page.getByRole('article')).toContainText('Mehak');
  await page.screenshot({path:'test-results/letter-'+width+'.png',fullPage:true});
  await page.getByRole('button',{name:'I have three wishes for you'}).click();await check(4);
  for(const title of ['Happiness','Success','Peace']){
   const card=page.getByRole('button',{name:new RegExp(title)});
   await card.click();await expect(card).toHaveAttribute('aria-expanded','true');
   await card.click();await expect(card).toHaveAttribute('aria-expanded','false');
   await card.click();await expect(card).toHaveAttribute('aria-expanded','true');
  }
  await page.getByRole('button',{name:'Step into 2027'}).click();
  await expect(page.getByRole('status')).toBeVisible();await check(5);
  await page.waitForTimeout(1200);
  await page.screenshot({path:'test-results/fireworks-'+width+'.png',fullPage:true});
  await page.getByRole('button',{name:'One last thing',exact:true}).click();await check(6);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Never stop being the wonderful person you are.');
  await page.getByRole('button',{name:'Back',exact:true}).click();await check(5);
  await page.getByRole('button',{name:'One last thing',exact:true}).click();await check(6);
  await page.getByRole('button',{name:'Experience Again'}).click();await check(0);
  await page.getByRole('button',{name:'Pause animations'}).click();
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.getByRole('button',{name:'Resume animations'}).click();
  await expect.poll(async () => page.locator('canvas').count()).toBeGreaterThan(0);
  expect(errors).toEqual([]);
 });
}
test('reduced motion, keyboard, fallback and cancellation',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/a-special-note');
 await expect(page.getByRole('heading',{level:1})).toBeVisible();
 await page.keyboard.press('Tab');await expect(page.getByRole('link')).toBeFocused();
 await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Pause animations'})).toBeFocused();
 await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Open Your Surprise'})).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(page.locator('.app')).toHaveAttribute('data-scene','1');
 await page.waitForTimeout(950);await expect(page.getByRole('heading',{level:1})).toBeFocused();
 await page.getByRole('link').click();await expect(page.locator('.app')).toHaveAttribute('data-scene','0');
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.getByRole('button',{name:'Open Your Surprise'}).click();
 await page.getByRole('link').click();await page.waitForTimeout(2100);
 await expect(page.locator('.app')).toHaveAttribute('data-scene','0');
});
