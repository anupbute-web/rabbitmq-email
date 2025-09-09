const nodemailer = require('nodemailer');

const transposter = nodemailer.createTransport({
    host:'smtp.gmail.com',
    port:587,
    secure:false,
    auth:{
        user:'anupbute7@gmail.com',
        pass:'vixcltbmfvymucan'
    }
});

async function actual_mail(msg) {
    console.log("m1")
    try {
        let {to , from , subject , text} = msg;
        console.log(to,from,subject,text)
        if(!to || !from || !subject || !text){
            return new Error("parameter missing");
        }

        let ackn = await transposter.sendMail({to,from,subject,text});
        return ackn;
    } catch (error) {
        console.log(error);
    } 
};

console.log("m2")

module.exports={actual_mail};