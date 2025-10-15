const amqp = require('amqplib');

let channel = null;

const connectRabbitMQ = async () => {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://rabbitmq:5672');
    channel = await connection.createChannel();
    await channel.assertExchange('tasks', 'topic', { durable: true });
    console.log('Connected to RabbitMQ');
  } catch (error) {
    console.error('RabbitMQ connection error:', error);
    setTimeout(connectRabbitMQ, 5000);
  }
};

connectRabbitMQ();

const publishTaskEvent = async (routingKey, data) => {
  try {
    if (!channel) {
      console.error('RabbitMQ channel not available');
      return;
    }
    channel.publish('tasks', routingKey, Buffer.from(JSON.stringify(data)));
    console.log(`Published event: ${routingKey}`);
  } catch (error) {
    console.error('Error publishing event:', error);
  }
};

module.exports = { publishTaskEvent };