const amqp = require('amqplib');
let {actual_mail} = require("./mail")

async function consumer() {
    console.log("c1");
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();
        const exchangeType = "direct";
        const exchange = "mail_send";
        const routingKey = "mail";
        const my_queue = "send_mail";

        await channel.assertQueue(my_queue,{durable:true});
        channel.consume(my_queue,async (msg)=>{
            // console.log(msg); 
            if(msg !== null){
                let t_f = await actual_mail(JSON.parse(msg.content));
                if(t_f){
                    channel.ack(msg);
                    console.log(t_f);
                    console.log("msg sended");
                }else{
                    console.log("msg not sended");
                }
            }
        });    
    } catch (error) {
        console.log(error);
    } 
}

consumer()

module.exports={consumer}