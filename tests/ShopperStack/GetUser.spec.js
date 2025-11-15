import {test,expect} from '@playwright/test'
import { testName } from '../../Utility/envSetup'
import fs from 'fs'
test(testName, async({request,baseURL})=>{
        const cdata= await JSON.parse(fs.readFileSync('./TestData/test-data.json','utf8'))
        const shopperId=cdata.shopperId
        console.log(shopperId);
        const token='eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyNzU4QGdtYWlsLmNvbSBTSE9QUEVSIiwiZXhwIjoxNzYzMDY3MDY2LCJpYXQiOjE3NjMwMzEwNjZ9.lW9ngqrg6pB-a9wCxyz-ZYzJjRr8vMwQsmWUsz4oCiw'
        const response= await request.get(`${baseURL}/shoppers/${shopperId}`,{
            headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
              }
        })
        const body=await response.json()
        console.log(response.status());
         console.log(await response.text());
        
})