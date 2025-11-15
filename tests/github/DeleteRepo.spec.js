import {test,expect} from '@playwright/test';
import { owner, token } from '../../Utility/gitenv';
import fs from 'fs'
test('Delete Repo',async({request,baseURL})=>{
    const {reponame}=await JSON.parse(fs.readFileSync('./TestData/test-data.json','utf8'))
    const response=await request.delete(`${baseURL}/repos/${owner}/${reponame}`,{
        headers:{
            'Authorization':`Bearer ${token}`,
            'Content-Type':'application/json'
        },
        data:{
            'owner':owner,
            'repo':reponame
        }
    })

    console.log(response.status());
    expect(response.status()).toBe(204)
    // console.log(reponame);
    // console.log(owner);
    // console.log(token);
    
    
    
})