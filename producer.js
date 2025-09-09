const amqp = require('amqplib');

async function producer(data) {
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();
        console.log("p1");
        const exchangeType = "direct"; 
        const exchange = "mail_send";
        const routingKey = "mail";
        const my_queue = "send_mail";

        await channel.assertExchange(exchange , exchangeType , {durable:true});
        await channel.assertQueue(my_queue,{durable:true});
        await channel.bindQueue(my_queue , exchange ,routingKey);
 
        for(let msg of data){
            await channel.publish(exchange , routingKey , Buffer.from(JSON.stringify(msg)),{durable:true});
        }

        setTimeout(() => {
            connection.close;
        }, 1000);
        console.log("p2");
        return true;
    } catch (error) {
        console.log(error);
        return false;
    }
}

module.exports={producer};