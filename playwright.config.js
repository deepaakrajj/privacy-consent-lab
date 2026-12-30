const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  reporter: 'list',
  use: { baseURL: process.env.STORE_URL || 'http://localhost:3000' }
});
