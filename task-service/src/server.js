const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/task.routes');
require('dotenv').config();

const app = express();
app.use(express.json());

connectDB();

app.use('/tasks', taskRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'Task Service is running' });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Task Service running on port ${PORT}`);
});



