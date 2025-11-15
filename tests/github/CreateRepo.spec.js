import {test,expect} from '@playwright/test';
import { getRandomRepo } from '../../Utility/dataGenerator';
import { testName,token } from '../../Utility/gitenv';
// import { log } from 'node:console';
import fs from 'fs'
test(testName,async({baseURL,request})=>{
    const reponame=await getRandomRepo()
    const response= await request.post(`${baseURL}/user/repos`,{
        headers:{
           'Authorization':`Bearer ${token}`,
           'Content-Type':'application/json'
        },
          data:{
            name:reponame,
            private:true
        }
    })
    const body=await response.json()
    const cdata=await JSON.parse(fs.readFileSync('./TestData/test-data.json','utf8'))
    cdata.reponame=reponame
    fs.writeFileSync('./TestData/test-data.json',JSON.stringify(cdata))
    console.log(response.status());
    console.log(await response.text());
    console.log(token);
    console.log(reponame); 
})