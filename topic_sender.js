#!/usr/bin/env node

const amqp = require("amqplib");

const args = process.argv.slice(2);

const routingKey = args[0] || "anonymous.info";
const msg = args.slice(1).join(" ") || "Hello World!";

const exchange = "topic_logs";

const connect = async () => {
  const conn = await amqp.connect("amqp://localhost");
  const channel = await conn.createChannel();

  await channel.assertExchange(exchange, "topic", { durable: false });

  channel.publish(exchange, routingKey, Buffer.from(msg));
  console.log(`[x] Sent '${routingKey}':'${msg}'`);

  setTimeout(() => {
    conn.close();
  }, 500);
};

connect();
