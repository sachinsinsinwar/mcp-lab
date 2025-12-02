const express = require('express');
const client = require('prom-client');

const app = express();
const register = client.register;
client.collectDefaultMetrics({ register });

const demoOrdersTotal = new client.Counter({
  name: 'demo_orders_total',
  help: 'Total number of demo orders processed',
});

const httpRequestDurationMs = new client.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duration of HTTP requests in ms',
  labelNames: ['method', 'route', 'code'],
  buckets: [50, 100, 200, 500, 1000]
});

app.get('/', (req, res) => {
  res.send('Hello from sample app');
});

app.get('/order', (req, res) => {
  const end = httpRequestDurationMs.startTimer({ method: 'GET', route: '/order' });
  demoOrdersTotal.inc();
  setTimeout(() => {
    end({ code: 200 });
    res.json({ ok: true, id: Math.floor(Math.random() * 10000) });
  }, Math.floor(Math.random() * 200));
});

app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (ex) {
    res.status(500).end(ex.message);
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`sample-app listening on ${PORT}`);
});
