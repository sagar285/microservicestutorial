const amqplib = require('amqplib');

let channel ;

const connectRabbitMQ = async () => {
    try {
        const connection = await amqplib.connect('amqp://localhost');
        channel = await connection.createChannel();
        await channel.assertQueue('user_registered');

        console.log('Connected to RabbitMQ');
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}


const publishUserRegistered = async (data) => {
    try{
        await channel.sendToQueue('user_registered', Buffer.from(JSON.stringify(data)));
        console.log('Message sent to RabbitMQ',data);
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}

module.exports = { connectRabbitMQ, publishUserRegistered };