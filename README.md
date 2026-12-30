# Helpdesk Web

Front-end em Angular para a [Helpdesk API](https://github.com/pedrof777/help-desk) (Java 21 + Spring Boot).

![Tela de chamados](docs/tela-login.png)
![Tela de chamados](docs/tela-chamados.png)

## Funcionalidades

- Login com JWT
- Criar chamados com prioridade e prazo de SLA
- Filtrar por status
- Atender, resolver e reabrir chamados
- Rotas protegidas (guard) e token automático (interceptor)

## Como rodar

1. Suba a API seguindo o README dela (porta 8080)
2. `npm install`
3. `npx ng serve`
4. Acesse http://localhost:4200
