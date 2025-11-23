const amqp = require('amqplib');
async function send2Message(){
    const connection = await amqp.connect('amqp://localhost');

    const channel = await connection.createChannel();
    const queue = 'task_queue';
    await channel.assertQueue(queue, {durable: true });

    const Tasks = ['dring water','drink tea' , 'eat food'];

    Tasks.forEach((task) => {
        channel.sendToQueue(queue, Buffer.from(task), {persistent: true});
        console.log(" [x] Sent '%s'", task);
    });
    setTimeout(()=> {
        connection.close();
        process.exit(0);
    }, 500);
}

send2Message().catch(console.error);
