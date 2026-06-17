/// <reference types="cypress" />

describe('Completar Cadastro de Usuario', () => {
  let dados: any

  before(() => {
    cy.fixture('completar-cadastro').then((fixture) => {
      dados = fixture
    })
  })

  beforeEach(() => {
    cy.visit('/login')
    cy.get('input[type="email"]').type('teste@ufms.br')
    cy.get('input[type="password"]').type('senha123')
    cy.get('button[type="submit"]').click()
    cy.url().should('not.include', '/login')
  })

  context('Step 1 - Dados Pessoais', () => {
    it('CT-SIGFAP-CADASTRO-001: campo e-mail deve ser nao editavel', () => {
      cy.visit('/perfil')
      cy.get('input[name="email"]').should('be.disabled')
    })

    it('CT-SIGFAP-CADASTRO-002: deve exibir CPF somente quando Brasil selecionado', () => {
      cy.visit('/perfil')
      cy.get('input[name="pais"]').type('Argentina')
      cy.get('input[name="cpf"]').should('not.exist')
    })

    it('CT-SIGFAP-CADASTRO-003: deve impedir avanco sem campos obrigatorios', () => {
      cy.visit('/perfil')
      cy.get('button').contains('Proximo').click()
      cy.get('body').should('contain.text', 'obrigatorio')
    })

    it('CT-SIGFAP-CADASTRO-004: deve preencher dados pessoais e avancar', () => {
      cy.visit('/perfil')
      cy.get('input[name="nome"]').type(dados.usuario.nome)
      cy.get('input[name="dataNascimento"]').type(dados.usuario.dataNascimento)
      cy.get('input[name="pais"]').type(dados.usuario.pais)
      cy.get('input[name="cpf"]').type(dados.usuario.cpf)
      cy.get('button').contains('Proximo').click()
      cy.get('body').should('contain.text', 'Endereco')
    })
  })

  context('Step 2 - Endereco', () => {
    it('CT-SIGFAP-CADASTRO-005: botao Anterior deve voltar para Dados Pessoais', () => {
      cy.visit('/perfil')
      cy.get('input[name="nome"]').type(dados.usuario.nome)
      cy.get('input[name="dataNascimento"]').type(dados.usuario.dataNascimento)
      cy.get('button').contains('Proximo').click()
      cy.get('button').contains('Anterior').click()
      cy.get('body').should('contain.text', 'Dados Pessoais')
    })

    it('CT-SIGFAP-CADASTRO-006: deve preencher CEP e autocompletar logradouro', () => {
      cy.visit('/perfil')
      cy.get('input[name="nome"]').type(dados.usuario.nome)
      cy.get('input[name="dataNascimento"]').type(dados.usuario.dataNascimento)
      cy.get('button').contains('Proximo').click()
      cy.get('input[name="cep"]').type(dados.endereco.cep)
      cy.get('input[name="logradouro"]', { timeout: 5000 }).should('not.have.value', '')
      cy.get('input[name="numero"]').type(dados.endereco.numero)
      cy.get('button').contains('Proximo').click()
      cy.get('body').should('contain.text', 'Academicos')
    })
  })

  context('Step 5 - Documentos Pessoais', () => {
    it('CT-SIGFAP-CADASTRO-007: ultimo step deve exibir Finalizar e nao Proximo', () => {
      cy.visit('/perfil/documentos')
      cy.get('button').contains('Finalizar').should('exist')
      cy.get('button').contains('Proximo').should('not.exist')
    })
  })
})
