import locators from './locators'

class SearchPageSteps {

  acessarBlog() {
    cy.visit('/')
    cy.get('body').should('be.visible')
  }

  clicarLupaBusca() {
    cy.get(locators.BOTAO_LUPA, { timeout: 10000 })
      .scrollIntoView()
      .should('be.visible')
      .click()

    cy.get(locators.CONTAINER_BUSCA)
      .should('exist')
  }

  digitarTermoBusca(termo) {
    cy.get(locators.INPUT_BUSCA, { timeout: 10000 })
      .should('exist')
      .type(`${termo}{enter}`, { force: true })
  }

  validarResultadosBusca() {
    cy.get(locators.RESULTADOS, { timeout: 10000 })
      .should('exist')
  }

  validarBuscaSemResultados() {
    cy.contains(
      'Lamentamos, mas nada foi encontrado para sua pesquisa, tente novamente com outras palavras.',
      { timeout: 10000 }
    ).should('be.visible')
  }
}

export default new SearchPageSteps()