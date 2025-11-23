#!/usr/bin/env node

// import amqp from "amqplib";
// import { randomUUID } from "crypto";

const amqp = require("amqplib");
const { randomUUID } = require("crypto");

const n = parseInt(process.argv[2]) || 30;

const start = async () => {
  const conn = await amqp.connect("amqp://localhost");
  const channel = await conn.createChannel();

  const q = await channel.assertQueue("", { exclusive: true });

  const correlationId = randomUUID();

  console.log(`[x] Requesting fib(${n})`);

  channel.consume(
    q.queue,
    (msg) => {
      if (msg.properties.correlationId === correlationId) {
        console.log("[.] Got result:", msg.content.toString());
        setTimeout(() => conn.close(), 500);
      }
    },
    { noAck: true }
  );

  channel.sendToQueue(
    "rpc_queue",
    Buffer.from(n.toString()),
    {
      correlationId,
      replyTo: q.queue
    }
  );
};

start();
