const express = require('express');
const pool = require('./db');

const router = express.Router();
const POLICY_VERSIONS = ['1.0'];
const VISITOR_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

router.param('visitorId', (req, res, next, visitorId) => {
  if (!VISITOR_ID.test(visitorId)) {
    return res.status(400).json({ message: 'Visitor ID is not valid.' });
  }
  next();
});

async function getHistory(visitorId) {
  const [rows] = await pool.execute(
    'SELECT action, analytics, marketing, policy_version, created_at FROM consent_events WHERE visitor_id = ? ORDER BY id DESC',
    [visitorId]
  );
  return rows.map((row) => ({
    action: row.action,
    categories: { analytics: Boolean(row.analytics), marketing: Boolean(row.marketing) },
    policyVersion: row.policy_version,
    time: row.created_at
  }));
}

async function addEvent(visitorId, action, categories, policyVersion) {
  await pool.execute(
    'INSERT INTO consent_events (visitor_id, action, analytics, marketing, policy_version) VALUES (?, ?, ?, ?, ?)',
    [visitorId, action, categories.analytics, categories.marketing, policyVersion]
  );
}

router.post('/', async (req, res) => {
  const { visitorId, categories, policyVersion } = req.body ?? {};

  if (typeof visitorId !== 'string' || !VISITOR_ID.test(visitorId)) {
    return res.status(400).json({ message: 'Visitor ID is not valid.' });
  }
  if (typeof categories?.analytics !== 'boolean' || typeof categories?.marketing !== 'boolean') {
    return res.status(400).json({ message: 'Analytics and marketing must be true or false.' });
  }
  if (!POLICY_VERSIONS.includes(policyVersion)) {
    return res.status(400).json({ message: 'Policy version is not known.' });
  }

  await addEvent(visitorId, 'save', categories, policyVersion);
  const [current] = await getHistory(visitorId);
  res.status(201).json(current);
});

router.get('/:visitorId', async (req, res) => {
  const history = await getHistory(req.params.visitorId);
  if (history.length === 0) {
    return res.status(404).json({ message: 'No choice found.' });
  }
  res.json({ current: history[0], history });
});

router.post('/:visitorId/withdraw', async (req, res) => {
  const { visitorId } = req.params;
  const [last] = await getHistory(visitorId);
  if (!last) {
    return res.status(404).json({ message: 'No choice found.' });
  }
  await addEvent(visitorId, 'withdraw', { analytics: false, marketing: false }, last.policyVersion);
  const [current] = await getHistory(visitorId);
  res.json(current);
});

module.exports = router;
