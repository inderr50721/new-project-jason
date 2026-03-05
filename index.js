const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();


app.use(express.json());           
app.use(cors());                  


app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Server is running smoothly!',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});


app.get('/api/hello', (req, res) => {
  const name = req.query.name || 'Bhai';
  res.json({
    message: `Hello ${name}! Backend ready to serve you!`
  });
});


app.post('/api/echo', (req, res) => {
  res.json({
    received: req.body,
    message: 'Data received!'
  });
});


app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server error' });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server chal raha hai bhai → http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});