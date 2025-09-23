# teste1-qa

Este projeto tem como objetivo a Automação de Testes de Regressão para o Sistema **BugBank** utilizando a Ferramenta **Cypress**.

---

## 🧪 Tecnologias Utilizadas
1. **Cypress:** Testes End-to-End.
2. **Node.js & npm:** Ambiente de execução.


---

## 📁 Estrutura do Projeto
- cypress/
- e2e/ (Testes E2E (.cy.js/.ts))
- fixtures/ (Dados de teste (JSON))
- support/ (Commands e hooks globais)
- cypress.env.json (Variáveis de ambiente (não versionado))
- cypress.config.js (Configuração principal Cypress)
- package.json (Dependências e scripts)
- README.md (Instruções do projeto)

---

## 🔧 Pré-requisitos

1. **Node.js** (Versão superior recomendado)
2. **npm**


---

🚀 Como Executar
1. Clonar o repositório
- git clone https://github.com/adilsonbagli/teste1-qa.git
- cd teste1-qa
2. Instalar dependências
- npm install
3. Rodar os testes
- npm run cypress:open
- npm run cypress:run

---


🔒 Variáveis de Ambiente
1. As credenciais e dados sensíveis devem ser definidos em cypress.env.json. Esse arquivo está no .gitignore e não deve ser versionado.

---

✅ Boas Práticas
1. Utilize atributos data-cy para selecionar elementos (mais estáveis).
2. Use beforeEach() para setup de testes e limpeza.
3. Armazene dados fixos em fixtures/ para independência de ambiente.
4. Prefira testes pequenos, rápidos e independentes.
5. Centralize comandos e seletores reutilizáveis em support/commands.js.

---

🤝 Colaboração
1. Crie uma branch com a feature ou correção:
- git checkout -b feature/minha-feature
2. Faça commits claros:
- git commit -m "feat: adiciona teste manter cadastro perfil"
3. Envie a branch:
- git push origin feature/minha-feature
4. Abra um Pull Request e aguarde revisão.

---

👩‍💻 Autoria
- Adilson Augusto Bertaco Bagli (adilson.bagli@gmail.com) 