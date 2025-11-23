const amqp = require('amqplib');

async function receiveLogs() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();

  const exchange = 'logs';
  await channel.assertExchange(exchange, 'fanout', { durable: false });

  const q = await channel.assertQueue('', { exclusive: true }); // random queue
  console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", q.queue);

  channel.bindQueue(q.queue, exchange, '');

  channel.consume(q.queue, (msg) => {
    if (msg.content) {
      console.log(" [x] Received '%s'", msg.content.toString());
    }
  }, { noAck: true });
}

receiveLogs().catch(console.error);
