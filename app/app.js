const express = require('express');
const os = require('os');
const app = express();


app.use(express.json());
app.get('/', (req, res) => {
  res.send("Welcome to Sample App - Immverse AI project by Rishikesh Kourav ");
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    hostname: os.hostname(),
    uptime: process.uptime()
  });
});


app.get('/metrics', (req, res) => {
  const memUsage = process.memoryUsage();
  res.set('Content-Type', 'text/plain');
  res.send(`

process_memory_heap_used ${memUsage.heapUsed}

process_uptime ${process.uptime()}
  `);
});


app.get('/api/info', (req, res) => {
  res.status(200).json({
    app: 'Sample Node.js App',
    author: 'Rishikesh Kourav',
    company: 'Immverse AI',
    node_version: process.version,
    platform: os.platform(),
    cpu_count: os.cpus().length,
    total_memory: `${Math.round(os.totalmem() / 1024 / 1024)} MB`
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;