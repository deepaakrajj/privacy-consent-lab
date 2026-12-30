const pool = require('./db');

const LIMITS = [
  'DELETE FROM subscribers WHERE created_at < NOW() - INTERVAL 24 MONTH',
  'DELETE FROM consent_events WHERE created_at < NOW() - INTERVAL 24 MONTH',
  'DELETE FROM rights_requests WHERE completed_at < NOW() - INTERVAL 24 MONTH',
  'DELETE FROM rights_codes WHERE expires_at < NOW()'
];

async function deleteOldData() {
  try {
    let total = 0;
    for (const sql of LIMITS) {
      const [result] = await pool.execute(sql);
      total += result.affectedRows;
    }
    console.log(`[retention] Old rows deleted: ${total}`);
  } catch (error) {
    console.error('[retention] Cleanup failed:', error.code || error.message);
  }
}

module.exports = deleteOldData;
