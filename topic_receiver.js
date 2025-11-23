#!/usr/bin/env node

const amqp = require("amqplib");

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log("Usage: topic_receiver.js <binding_key>");
  process.exit(1);
}

const exchange = "topic_logs";

const connect = async () => {
  const conn = await amqp.connect("amqp://localhost");
  const channel = await conn.createChannel();

  await channel.assertExchange(exchange, "topic", { durable: false });

  const q = await channel.assertQueue("", { exclusive: true });

  console.log("[*] Waiting for messages. To exit press CTRL+C");

  // Bind queue with each binding key
  for (let key of args) {
    await channel.bindQueue(q.queue, exchange, key);
    console.log(`[*] Bound to pattern: ${key}`);
  }

  channel.consume(
    q.queue,
    (msg) => {
      console.log(`[x] Received '${msg.fields.routingKey}':'${msg.content.toString()}'`);
    },
    { noAck: true }
  );
};

connect();
