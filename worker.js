const amqp = require('amqplib');
async function startWorker(){
    const connection = await amqp.connect('amqp://localhost');

    const channel = await connection.createChannel();

    const queue = 'task_queue';

    await channel.assertQueue(queue, {durable: true});

    console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", queue);

    channel.prefetch(1);

    channel.consume(queue,async (msg) => {
        const task = msg.content.toString();
        console.log(" [x] Received '%s'", task);

        await new Promise(resolve => setTimeout(resolve, task.length * 1000));
        console.log(" [x] Done");

        channel.ack(msg);
        
        
})
}

startWorker().catch(console.error);

