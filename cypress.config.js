const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Define as URLs base para facilitar a manutenção do código
    baseUrl: "https://serverest.dev",
    
    // Configura o padrão de busca dos arquivos de teste de acordo com a nossa estrutura
    specPattern: "cypress/e2e/**/*.cy.js",
    
    // Evita falhas de segurança causadas por cross-origin ao navegar entre o front e o swagger
    chromeWebSecurity: false,

    setupNodeEvents(on, config) {
      // Implemente listeners de eventos do Node aqui se necessário no futuro
    },
  },
  
  // Configurações de usabilidade e estabilidade para a execução
  viewportWidth: 1280,
  viewportHeight: 720,
  defaultCommandTimeout: 10000, // Aumenta o timeout para 10s para evitar falhas por lentidão na API pública
  video: false,                 // Desativa gravação de vídeo para deixar a execução mais rápida no CI/GitHub Actions
});