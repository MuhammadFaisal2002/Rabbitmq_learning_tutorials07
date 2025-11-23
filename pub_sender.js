const amqp = require('amqplib');

async function publishMessage() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();

  const exchange = 'logs';
  await channel.assertExchange(exchange, 'fanout', { durable: false });

  const message = process.argv.slice(2).join(' ') || 'Hello Everyone!';

  channel.publish(exchange, '', Buffer.from(message));
  console.log(" [x] Sent '%s'", message);

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

publishMessage().catch(console.error);
