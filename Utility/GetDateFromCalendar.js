
export async function getDateFromCalendar(expDate,actDate,selDay,nextLink){
     while(true){

         if(expDate.includes(await actDate.textContent())){
              await selDay.click()
              break
         }
         
         await nextLink.click()
         
     }
}