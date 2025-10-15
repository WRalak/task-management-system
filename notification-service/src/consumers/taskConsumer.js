



const amqp = require('amqplib');
const notificationService = require('../services/notification.service');

const startConsumer = async () => {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://rabbitmq:5672');
    const channel = await connection.createChannel();

    await channel.assertExchange('tasks', 'topic', { durable: true });
    const q = await channel.assertQueue('', { exclusive: true });

    channel.bindQueue(q.queue, 'tasks', 'task.*');

    console.log('Waiting for task events...');

    channel.consume(q.queue, (msg) => {
      if (msg) {
        const routingKey = msg.fields.routingKey;
        const content = JSON.parse(msg.content.toString());

        console.log(`Received event: ${routingKey}`, content);
        notificationService.handleTaskEvent(routingKey, content);

        channel.ack(msg);
      }
    });
  } catch (error) {
    console.error('Error starting consumer:', error);
    setTimeout(startConsumer, 5000);
  }
};

module.exports = { startConsumer };