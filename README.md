## Tecnologias utilizadas no projeto

- NodeJS (https://nodejs.org/en/download);
- Cypress 11.2.0 (comando para instalação no terminal: "npm install cypress@^11.2.0 --save-dev");
- IDE de desenvolvimento (Sugestão) - VS Code (https://code.visualstudio.com/download).

## Abrindo o projeto (Baseado no uso do VS Code)

1. Baixar o projeto
2. Abrir VS Code 
3. Clicar em "File"
4. Clicar em "Open Folder"
5. Selecionar a pasta raiz do projeto
6. Clicar em "OK"

## Arquitetura:

O projeto foi estruturado utilizando uma arquitetura em camadas, com foco em organização, reutilização e desacoplamento.

A arquitetura padrão é composta por:

- `cypress/e2e`: Contém os cenários de teste automatizados.
  - **search.cy.js:** Contém os testes relacionados à funcionalidade de busca do blog.

- `cypress/support`: Contém os arquivos auxiliares e de suporte à execução dos testes.
  - **pages:** Contém os arquivos responsáveis pela organização da página testada:
    - **locators.js:** Responsável por centralizar os elementos (seletores) utilizados nos testes.
    - **steps.js:** Responsável por encapsular as ações e validações executadas na página.
  - **commands.js:** Responsável por configurações globais e tratamento de exceções conhecidas da aplicação.
  - **e2e.js:** Responsável por carregar configurações globais antes da execução dos testes.

- `cypress.config.js`: Arquivo de configuração do Cypress, responsável por definir parâmetros como baseUrl, timeouts e padrão de localização dos testes.

- `package.json`: Arquivo responsável por gerenciar as dependências do projeto e os comandos de execução.

Essa arquitetura permite separação de responsabilidades, facilitando manutenção e escalabilidade dos testes automatizados.

O projeto foi desenvolvido visando execução em linha de comando e integração com pipelines de CI/CD.

## Cenários de Teste

Foram automatizados os seguintes cenários utilizando a funcionalidade de busca do blog do Agi:

---

### Busca de artigos

- URL: `https://blogdoagi.com.br/`
- Funcionalidade: Pesquisa de artigos através da lupa no canto superior direito

#### Cenários automatizados

- Deve retornar resultados ao buscar um termo válido  
- Deve retornar mensagem de erro ao buscar um termo inválido  

#### Validações realizadas

- Abertura do campo de busca ao clicar na lupa  
- Inserção do termo de busca  
- Redirecionamento para a página de resultados  
- Presença de artigos no retorno para busca válida  
- Exibição da mensagem:  
  `Lamentamos, mas nada foi encontrado para sua pesquisa, tente novamente com outras palavras.`  
  para busca sem resultados  

## Executando testes através do Cypress:

Para rodar os testes, siga os seguintes passos:

- Abra o terminal;
- Execute o comando: `npx cypress open`;
- Selecione a opção **E2E Testing**;
- Escolha o navegador desejado;
- Selecione o arquivo de teste (exemplo: `search.cy.js`) e aguarde a execução.

## Padrão de escrita dos testes

Os testes foram desenvolvidos seguindo um padrão de escrita descritivo e organizado, com o objetivo de facilitar a leitura e manutenção.

- Os nomes dos testes descrevem claramente o comportamento esperado.
- As ações e validações foram separadas em métodos específicos (steps), promovendo reutilização de código.
- Os elementos da página foram centralizados em um arquivo de locators, facilitando a manutenção em caso de mudanças na interface.
- A estrutura dos testes prioriza clareza e entendimento do fluxo executado.