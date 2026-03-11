const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 30000,
  reporter: [['html', { open: 'never' }]],
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    extraHTTPHeaders: { 'Content-Type': 'application/json' }
  },
  projects: [
    {
      name: 'UI Tests',
      testMatch: /tests\/ui\/.*\.spec\.js/
    },
    {
      name: 'API Tests',
      testMatch: /tests\/api\/.*\.spec\.js/
    }
  ]
});