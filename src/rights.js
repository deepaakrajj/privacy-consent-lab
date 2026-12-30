const crypto = require('node:crypto');
const express = require('express');
const pool = require('./db');

const router = express.Router();
const TYPES = ['copy', 'delete'];
const MAX_CODES = 3;
const MAX_ATTEMPTS = 5;
const HASH_KEY = crypto.randomBytes(32);

const hash = (text) => crypto.createHmac('sha256', HASH_KEY).update(text).digest('hex');
const cleanEmail = (value) => String(value ?? '').trim().toLowerCase();

router.post('/code', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const type = req.body?.type;
  if (!email || email.length > 254 || !TYPES.includes(type)) {
    return res.status(400).json({ message: 'Enter your email and choose copy or delete.' });
  }

  await pool.execute('DELETE FROM rights_codes WHERE expires_at < NOW()');
  const [subscribers] = await pool.execute('SELECT id FROM subscribers WHERE email = ?', [email]);
  const [codes] = await pool.execute('SELECT id FROM rights_codes WHERE email_hash = ?', [hash(email)]);

  if (subscribers.length === 1 && codes.length < MAX_CODES) {
    const code = String(crypto.randomInt(1000000)).padStart(6, '0');
    await pool.execute(
      'INSERT INTO rights_codes (email_hash, type, code_hash, expires_at) VALUES (?, ?, ?, NOW() + INTERVAL 10 MINUTE)',
      [hash(email), type, hash(code)]
    );
    console.log(`[simulated email to subscriber ${subscribers[0].id}] Your code is ${code}. It works for 10 minutes.`);
  }
  res.status(202).json({ message: 'If this email is on our list, we sent a code.' });
});

async function codeIsRight(email, type, code) {
  const [rows] = await pool.execute(
    'SELECT id, code_hash FROM rights_codes WHERE email_hash = ? AND type = ? AND expires_at > NOW() ORDER BY id DESC LIMIT 1',
    [hash(email), type]
  );
  if (rows.length === 0) return false;

  const [counted] = await pool.execute(
    'UPDATE rights_codes SET attempts = attempts + 1 WHERE id = ? AND attempts < ?',
    [rows[0].id, MAX_ATTEMPTS]
  );
  if (counted.affectedRows === 0 || rows[0].code_hash !== hash(code)) return false;

  const [used] = await pool.execute('DELETE FROM rights_codes WHERE id = ?', [rows[0].id]);
  return used.affectedRows === 1;
}

async function record(type, deletedData, keptData) {
  await pool.execute(
    'INSERT INTO rights_requests (type, deleted_data, kept_data) VALUES (?, ?, ?)',
    [type, deletedData, keptData]
  );
}

router.post('/complete', async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const type = req.body?.type;
  const code = String(req.body?.code ?? '').trim();

  if (!TYPES.includes(type) || !(await codeIsRight(email, type, code))) {
    return res.status(403).json({ message: 'The code is wrong or too old. Ask for a new one.' });
  }

  if (type === 'copy') {
    const [rows] = await pool.execute('SELECT name, email, created_at FROM subscribers WHERE email = ?', [email]);
    await record('copy', 'Nothing', 'Everything. The person asked only for a copy.');
    return res.json({
      message: 'This is all the data we have with your email.',
      data: { name: rows[0].name, email: rows[0].email, signedUp: rows[0].created_at, usedFor: 'Sending the newsletter' }
    });
  }

  await pool.execute('DELETE FROM subscribers WHERE email = ?', [email]);
  await pool.execute('DELETE FROM rights_codes WHERE email_hash = ?', [hash(email)]);
  const kept = 'This record of the request, without name or email, to prove it was completed.';
  await record('delete', 'Name, email, signup time and subscriber number', kept);
  res.json({ message: 'Your data was deleted.', deleted: 'Name, email, signup time and subscriber number', kept });
});

module.exports = router;
