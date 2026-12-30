const path = require('node:path');
const express = require('express');
const pool = require('./db');
const consentRouter = require('./consent');
const rightsRouter = require('./rights');
const deleteOldData = require('./retention');

const app = express();
const HOST = process.env.HOST || '127.0.0.1';
const PORT = process.env.PORT || 3000;
const TRACKERS = ['analytics', 'marketing'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/vendor/klaro', express.static(path.join(__dirname, '..', 'node_modules', 'klaro', 'dist')));

app.post('/collect/:tracker', (req, res) => {
  const { tracker } = req.params;
  if (!TRACKERS.includes(tracker)) {
    return res.status(404).end();
  }
  console.log(`[${tracker}] ${JSON.stringify(req.body)}`);
  res.status(204).end();
});

app.post('/api/newsletter', async (req, res) => {
  const name = String(req.body?.name ?? '').trim();
  const email = String(req.body?.email ?? '').trim().toLowerCase();

  if (name.length > 100 || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ message: 'Enter a valid email address.' });
  }

  try {
    await pool.execute('INSERT INTO subscribers (name, email) VALUES (?, ?)', [name, email]);
  } catch (error) {
    if (error.code !== 'ER_DUP_ENTRY') {
      console.error('Signup failed:', error.code);
      return res.status(500).json({ message: 'Something went wrong. Try again.' });
    }
  }
  res.status(201).json({ message: 'Thanks for signing up.' });
});

app.use('/api/consent', consentRouter);
app.use('/api/rights', rightsRouter);

app.use((error, req, res, next) => {
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ message: 'The request is not valid.' });
  }
  console.error('Request failed:', error.code || error.message);
  res.status(500).json({ message: 'Something went wrong. Try again.' });
});

app.listen(PORT, HOST, () => {
  console.log(`Store running at http://localhost:${PORT}`);
});

deleteOldData();
setInterval(deleteOldData, 24 * 60 * 60 * 1000);
