import { defineConfig } from 'cypress'
export default defineConfig({
  e2e: {
    baseUrl: 'https://novo-sig.homolog.ledes.net',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
  },
})
