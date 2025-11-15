import {test,expect} from '@playwright/test';
import { getRandomRepo } from '../../Utility/dataGenerator';
import { owner, testName, token} from '../../Utility/gitenv';
import fs from 'fs'
test(testName,async({request,baseURL})=>{
    const {reponame}=JSON.parse(fs.readFileSync('./TestData/test-data.json','utf8'))
    console.log(owner);
    console.log(reponame);
    console.log(token);

    const response=await request.get(`${baseURL}/repos/${owner}/${reponame}`,{
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        },
        data:{
           'owner':owner,
           repo:reponame
        }
    })
    console.log(response.status());
    console.log(await response.text());
})