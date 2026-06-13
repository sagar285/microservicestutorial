const amqplib = require('amqplib');

const connectRabbitMQConsumer = async () => {
    try{
        const connection = await amqplib.connect('amqp://localhost');
        const channel = await connection.createChannel();
        await channel.assertQueue('user_registered')
        console.log("rabbit mq consumer connected")
        await channel.consume('user_registered',(message)=>{
            const data = JSON.parse(message?.content?.toString())
            console.log(data);
        channel.ack(message);
        });
    }catch(error){
        console.log(error.message);
    }
}

module.exports = {
    connectRabbitMQConsumer
}