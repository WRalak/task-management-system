const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
require('dotenv').config();

const app = express();
app.use(express.json());

connectDB();

app.use('/', authRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'Auth Service is running' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});


