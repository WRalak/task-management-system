const { startConsumer } = require('./consumers/taskConsumer');
require('dotenv').config();

console.log('Starting Notification Service...');

startConsumer().catch(console.error);


