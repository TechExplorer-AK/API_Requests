import {test,expect} from '@playwright/test'
import { testName } from '../../Utility/envSetup'
import fs from 'fs'
test(testName,async({request,baseURL})=>{
      const cdata=await JSON.parse(fs.readFileSync('./TestData/test-data.json','utf8'))
      const {shopperId,email,password,token}=cdata
      
      const response=await request.patch(`${baseURL}/shoppers/${shopperId}`,{
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        data:{
            "city":'Mumbai',
            "state":'Maharashtra',
            "country": "India",
            "email": email,
            "firstName": "Jack",
            "gender": "MALE",
            "lastName": "smith",
            "password": password,
            "phone": 8456974523,
            "zoneId": "ALPHA" 
        }
      })
      const body=await response.json()
      console.log(response.status());
      console.log(await response.text());
      
})