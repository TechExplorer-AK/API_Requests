import {test,expect} from '@playwright/test'
import { getRandomEmail,getRandomPassword} from '../../Utility/dataGenerator'
import { testName } from '../../Utility/envSetup';
import fs from 'fs'
test(testName,async({request,baseURL},testInfo)=>{
    console.log(testInfo.title);
    
   const email= getRandomEmail()
   const password=getRandomPassword()
   console.log(email);
   console.log(password);
   
  const response= await request.post(`${baseURL}/shoppers`,{
    headers:{
        'Content-Type':'application/json'
    },
    data:{
  "city": "Bangalore",
  "country": "India",
  "email": email,
  "firstName": "Jack",
  "gender": "MALE",
  "lastName": "smith",
  "password": password,
  "phone": 8456974523,
  "state": "karnataka",
  "zoneId": "ALPHA" 
    }
   })
   const body=await response.json()
   const emailId= await body.data.email 
   const shopperId=await body.data.userId
    
//    console.log(response.status());
   console.log(await response.text());
   console.log(shopperId);
   await fs.writeFileSync('./TestData/test-data.json', JSON.stringify({ emailId,password,shopperId ,}));
   
    await expect(response.status()).toBe(201)
    await expect(body.data.email).toBe(email)

    expect(body.data.zoneId).toBe("ALPHA")
   
})