### Json Web Token - JWT
O que é o JWT?

É um padrão aberto definido pela RFC 7519 que permite transmitir informações entre duas partes de forma segura, compacta e verificável. É amplamente utilizado em autenticação e troca de informações por API's Rest.

A ideia central: em vez de guardar o estado da sessão no servidor, o próprio cliente carrega um token assinado que aprova sua identidade (requisição).

## Pra que usar o JWT?
- Login de usuários
- Autorização de API
- Microserviços
- Verificação de E-mail
- SSO / Outh 2.0
- Reset de Senha

JWT não é uma solução para tudo. Para sessões longas e complexas com a necessidade de invalidação imediata(bancos, sistemas críticos), sessions com REDIS é mais adequado. JWT -> API's e Microserviços.

### Estrutura do JWT
Contém as informações do usuário e os seus metadados
- 3 - Signature
Garante que o token não foi alterado durante a sessão.

### Fluxo de autenticação com JWT
O ciclo completo de login ao acesso de recursos protegidos.

- Usuário faz o login.
-> Envio de credenciais(e-mail + senha) via POST para /auth/login.

- Servidor validar as credenciais passadas
-> Buscar o usuário no banco de dados (relacional ou não), compara o hash de senha do bcrypt.

- Servidor gerar e retornar o token
-> Assine o token como SECRET_KEY  e definir a experição dessa secret(24h).

- Cliente armazenar o token
-> Localstorage guarda o nosso token ou HTTPOnly cookie (recomendado).

- Cliente envia o token nas requisições.
Header:Authorization: Bearer <token>.

- Servidor valida o JWT
-> Middleware que verifica a assinatura, expiração e extrai as claims.

- Acesso concedido ou negado
-> Se válido, retorna o recuso. Se inválido/expirado retorna o 401/403.

## Access Token vs Refresh token
Em sistemas reais, usamos dois tokens para balancear a segurança e a usabilidade.

### Access token
-> Vida curta: 15min a 1 hora.
-> Enviado em cada requisição.
-> Se vazar, o dano é limitado.

### Refresh Token
-> Vida longa: 7 a 30 dias.
-> Usado só para renovar o access.
-> Armazenado com mais cuidado.
