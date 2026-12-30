const express = require('express');

const router = express.Router();
const TRACKERS = ['analytics', 'marketing'];

function readChoice(req) {
  const cookie = (req.get('Cookie') ?? '')
    .split('; ')
    .find((item) => item.startsWith('store_consent='));
  try {
    return JSON.parse(decodeURIComponent(cookie.split('=')[1])) ?? {};
  } catch {
    return {};
  }
}

router.post('/:tracker', (req, res) => {
  const { tracker } = req.params;
  if (!TRACKERS.includes(tracker)) {
    return res.status(404).end();
  }
  if (tracker === 'marketing' && req.get('Sec-GPC') === '1') {
    return res.status(403).json({ message: 'Blocked by the browser privacy signal.' });
  }
  if (readChoice(req)[tracker] !== true) {
    return res.status(403).json({ message: 'Blocked because there is no consent.' });
  }
  console.log(`[${tracker}] ${JSON.stringify(req.body)}`);
  res.status(204).end();
});

module.exports = router;
