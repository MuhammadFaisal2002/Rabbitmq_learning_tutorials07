const amqp = require('amqplib');

async function sendMessage() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();

  const exchange = 'direct_logs';
  await channel.assertExchange(exchange, 'direct', { durable: false });

  const severity = process.argv[2] || 'info'; 
  const message = process.argv.slice(3).join(' ') || 'Hello!';

  channel.publish(exchange, severity, Buffer.from(message));
  console.log(" [x] Sent '%s':'%s'", severity, message);

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

sendMessage().catch(console.error);
