import {test,expect} from '@playwright/test'
import { testName } from '../../Utility/envSetup'
import fs from 'fs';
import { getRandomEmail,getRandomPassword } from '../../Utility/dataGenerator'
test(testName, async({request,baseURL})=>{
        const data = JSON.parse(fs.readFileSync('./TestData/test-data.json', 'utf8'));
        const { emailId, password } = data;
        const response= await request.post(`${baseURL}/users/login`,{
            data:{
                'email':emailId,
                'password':password,
                'role':'SHOPPER'
            }
        })
        
        const body=await response.json()
        const token=body.data.jwtToken

        // Add token
        data.token = token;

        // Write back updated JSON
        fs.writeFileSync('./TestData/test-data.json', JSON.stringify(data));

        console.log(response.status());
        console.log(emailId);
        console.log(password);
        console.log(await response.text());
        
        
        
        
})