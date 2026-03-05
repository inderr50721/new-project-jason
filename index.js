const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());           // JSON body parse karne ke liye
app.use(cors());                   // Frontend se call allow karega

// Basic health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Server is running 🔥',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Example API route
app.get('/api/hello', (req, res) => {
  const name = req.query.name || 'Bhai';
  res.json({
    message: `Hello ${name}! Backend ready hai Render pe deploy karne ko! 🚀`
  });
});

// POST example (body bhej sakte ho)
app.post('/api/echo', (req, res) => {
  res.json({
    received: req.body,
    message: 'Data mila bhai!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route nahi mila bhai' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server mein gadbad ho gayi' });
});

// Render PORT use karega automatically
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server chal raha hai bhai → http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});