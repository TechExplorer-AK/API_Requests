import {expect,test} from '@playwright/test'

test('GetAddress',async({request,baseURL})=>{
    const response=await request.post(`${baseURL}/shoppers`,{
  headers: {
      'Content-Type': 'application/json',  // <--- tell server it’s JSON
    },
  data:{"city": "Bangalore",
  "country": "India",
  "email": "jack88215@gmail.com",
  "firstName": "Jack",
  "gender": "MALE",
  "lastName": "Smith",
  "password": "jack@92234",
  "phone": 8786321478,
  "state": "Karnataka",
  "zoneId": "ALPHA"
   }
})
// const responseBody=await response.json()
console.log(response.status());
console.log(await response.text());

await expect(response.status()).toBe(201)
})