// Node.js AI Server Example (server.js)
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Dummy ML logic: returns sum and if sum > 10
function dummyPredict(features) {
  const sum = features.reduce((a, b) => a + b, 0);
  return { prediction: sum > 10 ? 1 : 0, sum };
}

app.get('/', (req, res) => {
  res.send('<h1>Node.js AI Server</h1><p>Use /predict for ML inference.</p>');
});

app.post('/predict', (req, res) => {
  const features = req.body.features;
  if (!Array.isArray(features)) {
    return res.status(400).json({ error: 'features must be an array' });
  }
  const result = dummyPredict(features);
  res.json(result);
});

app.get('/random_predict', (req, res) => {
  const features = Array.from({ length: 5 }, () => Math.random() * 10);
  const result = dummyPredict(features);
  res.json({ features, ...result });
});

app.get('/stats', (req, res) => {
  const arr = Array.from({ length: 100 }, () => Math.random() * 10);
  const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const std = Math.sqrt(arr.map(x => Math.pow(x - mean, 2)).reduce((a, b) => a + b, 0) / arr.length);
  res.json({ mean, min, max, std });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
