const express = require('express');
const nodemailer = require('nodemailer');
const {producer} = require("./producer");

const app = express();
try {
    console.log("a1");
    function data(){ 
        let main_data=[];
        for(let i=0;i<2;i++){
            main_data.push({
                to:"anupbute7@gmail.com",
                from:"anupbute7@gmail.com",
                subject:"otp",
                text:Math.floor(100000+Math.random()*900000)
            })
        }
        return main_data; 
    }

    app.get("/send",async (req,res)=>{
        const mail_data = data();
        let check = await producer(mail_data);
        res.send(check);
        console.log("a2")
    });
} catch (error) {
    console.log(error);
}
app.listen(4040)