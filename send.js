const amqp = require('amqplib');

async function sendMessage(){
    const connection = await amqp.connect('amqp://localhost');

    const channel = await connection.createChannel();

    const queue = 'hello';

    await channel.assertQueue(queue, {durable: false });
    const message = 'HELLO WORLD';

    channel.sendToQueue(queue, Buffer.from(message));

    console.log("X sent '%s'", message);

    setTimeout, function() {
        connection.close();
        process.exit(0);
    }, 500;
    

}
sendMessage().catch(console.error);
