const path = require('node:path');
const express = require('express');

const app = express();
const HOST = process.env.HOST || '127.0.0.1';
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '..', 'public')));

app.listen(PORT, HOST, () => {
  console.log(`Store running at http://localhost:${PORT}`);
});
