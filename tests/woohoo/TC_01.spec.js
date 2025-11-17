import {test,expect} from '@playwright/test';
import cdata from '../../TestData/woohodata.json'
import { Home } from '../../pageobjects/woohoo/Home.page';
import { KalyanEGiftCards } from '../../pageobjects/woohoo/Kalyan E-Gift Cards.page';
test('',async({page})=>{
      let homepage=new Home(page)
      await page.goto(cdata.url)
    //   await page.waitForLoadState('domcontentloaded',{timeout:40000})
      await homepage.popup.click()
    //   await homepage.categoriesDD.click()
    //   await homepage.electronicsAppLink.click()
    //   await page.waitForTimeout(3000)
      await homepage.searchTF.fill(cdata.gifttype)
      await homepage.suggestionLink.click()
   
    await expect(page).toHaveTitle('Woohoo')
       const kalyangift=new KalyanEGiftCards(page)
      console.log(await kalyangift.alllocators);
      const allopt=await kalyangift.alllocators
      for(let opt of allopt){
        // console.log(await opt.textContent());
        
        console.log(await opt.textContent());
        console.log("test execution failed");
        console.log("report generated");
        
      }
      

})