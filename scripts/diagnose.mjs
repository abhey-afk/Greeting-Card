import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage({viewport:{width:1440,height:900}});
page.on('pageerror',e=>console.log('PAGE ERROR',e.message));
page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log(m.type(),m.text())});
page.on('requestfailed',r=>console.log('REQUEST FAILED',r.url(),r.failure()));
try {
 await page.goto('http://127.0.0.1:5177');await page.waitForTimeout(4000);
 for(const name of ['Open Your Surprise','There’s more','A letter for you','I have three wishes for you']){
  await page.getByRole('button',{name,exact:true}).click();await page.waitForTimeout(2500);
  console.log('CHAPTER',await page.locator('.app').getAttribute('data-scene'));
 }
 console.log('BUTTONS',await page.getByRole('button').allTextContents());
 await page.screenshot({path:'artifacts/diagnostic.png',fullPage:true});
}finally{await browser.close();}
