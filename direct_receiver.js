const amqp = require('amqplib');

async function receiveLogs() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();

  const exchange = 'direct_logs';
  await channel.assertExchange(exchange, 'direct', { durable: false });

  const q = await channel.assertQueue('', { exclusive: true });
  const severityKeys = process.argv.slice(2); 

  if (severityKeys.length === 0) {
    console.log("Usage: node direct_receiver.js [info] [warning] [error]");
    process.exit(1);
  }

  severityKeys.forEach(key => {
    channel.bindQueue(q.queue, exchange, key);
  });

  console.log(" [*] Waiting for logs in %s. To exit press CTRL+C", q.queue);

  channel.consume(q.queue, (msg) => {
    console.log(" [x] Received '%s':'%s'", msg.fields.routingKey, msg.content.toString());
  }, { noAck: true });
}

receiveLogs().catch(console.error);
