import{test, expect} from '@playwright/test'
import { qspLoginPage } from '../pageobjects/loginpage'
import tdata from "../testdata/tdata.json"

tdata.forEach(({url, email,pwd},index)=>{
test(`Qsplogin #${index+1}`, async({page}) => {

    const qslgn = new qspLoginPage(page)
    await qslgn.navigation(url)
    await qslgn.loginaction(email,pwd)
     
});
});
