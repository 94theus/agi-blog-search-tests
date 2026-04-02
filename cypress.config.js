const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportWidth: 1366,
  viewportHeight: 768,
  defaultCommandTimeout: 8000,

  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.js',
    baseUrl: 'https://blogdoagi.com.br/',
    video: false
  },
});