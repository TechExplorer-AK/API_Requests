import {test,expect} from '@playwright/test';
import { getRandomRepo } from '../../Utility/dataGenerator';
import { testName,token ,owner} from '../../Utility/gitenv';
import fs from 'fs'
test('Update Repo',async({request,baseURL})=>{
    const newrepo=await getRandomRepo()
    const cdata=await JSON.parse(fs.readFileSync('./Testdata/test-data.json','utf8'))
    const reponame=cdata.reponame
    await request.patch(`${baseURL}/repos/${owner}/${reponame}`,{
        headers:{
            'Authorization':`Bearer ${token}`
        },
        data:{
            owner:owner,
            repo:reponame,
            name:newrepo,
            private:false
        }
    })
    cdata.reponame=newrepo
    fs.writeFileSync('./TestData/test-data.json',JSON.stringify(cdata))
    
})