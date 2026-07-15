describe('ServeRest - Cenários de API', () => {
  let apiEmail;

  beforeEach(() => {
    apiEmail = `api_tech_${Date.now()}@test.com`;
  });

  it('Cenário 1: Criar um usuário via POST e validar Contrato/Status 201', () => {
    cy.request({
      method: 'POST',
      url: 'https://serverest.dev',
      body: {
        nome: 'QA Engineer API',
        email: apiEmail,
        password: 'testepassword',
        administrador: 'true'
      }
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('message', 'Cadastro realizado com sucesso');
      expect(response.body).to.have.property('_id'); // Valida contrato
    });
  });

  it('Cenário 2: Tentar cadastrar usuário com email já existente (Cenário Alternativo - 400)', () => {
    const userPayload = {
      nome: 'Duplicated User',
      email: apiEmail,
      password: 'password123',
      administrador: 'false'
    };

    // Primeiro cadastro (Sucesso)
    cy.request('POST', 'https://serverest.dev', userPayload).then(() => {
      // Segundo cadastro com o mesmo payload (Falha esperada)
      cy.request({
        method: 'POST',
        url: 'https://serverest.dev',
        failOnStatusCode: false, // Impede o Cypress de quebrar o teste antes da asserção
        body: userPayload
      }).then((response) => {
        expect(response.status).to.eq(400);
        expect(response.body).to.have.property('message', 'Este email já está sendo usado');
      });
    });
  });

  it('Cenário 3: Buscar todos os usuários via GET e validar estrutura da lista', () => {
    cy.request({
      method: 'GET',
      url: 'https://serverest.dev'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('quantidade');
      expect(response.body.usuarios).to.be.an('array');
      
      // Valida se o primeiro usuário do array possui os campos obrigatórios
      if (response.body.quantidade > 0) {
        const primeiroUsuario = response.body.usuarios[0];
        expect(primeiroUsuario).to.have.all.keys('nome', 'email', 'password', 'administrador', '_id');
      }
    });
  });
});  