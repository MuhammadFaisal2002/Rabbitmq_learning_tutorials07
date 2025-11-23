#!/usr/bin/env node

// import amqp from "amqplib";

const amqp = require("amqplib");

const fibonacci = (n) => {
  if (n < 2) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};

const start = async () => {
  const conn = await amqp.connect("amqp://localhost");
  const channel = await conn.createChannel();

  const queue = "rpc_queue";
  await channel.assertQueue(queue, { durable: false });
  channel.prefetch(1);

  console.log("[x] Awaiting RPC requests...");

  channel.consume(queue, (msg) => {
    const n = parseInt(msg.content.toString());
    console.log("[.] Calculating fib(%d)", n);

    const result = fibonacci(n);

    // **Reply back**
    channel.sendToQueue(
      msg.properties.replyTo,
      Buffer.from(result.toString()),
      { correlationId: msg.properties.correlationId }
    );

    channel.ack(msg);
  });
};

start();
