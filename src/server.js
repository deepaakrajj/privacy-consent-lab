const path = require('node:path');
const express = require('express');

const app = express();
const HOST = process.env.HOST || '127.0.0.1';
const PORT = process.env.PORT || 3000;
const TRACKERS = ['analytics', 'marketing'];

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.post('/collect/:tracker', (req, res) => {
  const { tracker } = req.params;
  if (!TRACKERS.includes(tracker)) {
    return res.status(404).end();
  }
  console.log(`[${tracker}] ${JSON.stringify(req.body)}`);
  res.status(204).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Store running at http://localhost:${PORT}`);
});
