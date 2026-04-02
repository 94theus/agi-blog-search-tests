import searchPageSteps from '../support/pages/Search/steps'

describe('Search Feature', () => {

  beforeEach(() => {
    searchPageSteps.acessarBlog()
    cy.clearCookies()
    cy.clearLocalStorage()
  })

  it("Buscar artigo com termo valido", () => {

    searchPageSteps.clicarLupaBusca()
    searchPageSteps.digitarTermoBusca('Páscoa')
    searchPageSteps.validarResultadosBusca()
  })

  it("Buscar artigo com termo invalido", () => {

    searchPageSteps.clicarLupaBusca()
    searchPageSteps.digitarTermoBusca('abc123xyz')
    searchPageSteps.validarBuscaSemResultados()
  })
})