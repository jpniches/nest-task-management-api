# Task Management API

Este README foi criado para te ajudar a entender **o NestJS como framework**, não só o projeto. O objetivo aqui é transformar esse gerenciador de tarefas em um exemplo didático de como o NestJS funciona na prática.

---

## 🧠 O que é o NestJS?

O **NestJS** é um framework para **Node.js** escrito em **TypeScript** que ajuda a construir APIs e aplicações backend de forma **modular, organizada e escalável**.

Ele foi pensado para quem vem do mundo **Angular**, já que usa padrões como:

- **decorators**
- **injeção de dependência**
- **módulos**
- **controllers**
- **providers/services**

O NestJS não é uma biblioteca isolada. Ele é um **framework completo** que roda sobre o **Express** (por padrão) e pode usar o **Fastify** também.

### Por que usar NestJS?

- Organização por módulos
- Tipagem forte com TypeScript
- Arquitetura escalável
- Suporte a autenticação, validação, Swagger, config, testes e mais
- Facilita a manutenção em times grandes

---

## 🏗️ Como este projeto está estruturado

A aplicação está em `src/` e se divide em módulos de domínio:

- `auth/` → autenticação e JWT
- `task/` → CRUD de tarefas
- `users/` → criação e persistência de usuários
- `app.module.ts` → módulo raiz
- `main.ts` → ponto de entrada da aplicação

### Fluxo geral da aplicação

1. A aplicação inicia em `main.ts`
2. O `AppModule` registra os módulos da API
3. Cada módulo expõe controllers e providers
4. Os controllers recebem requisições HTTP
5. Os services fazem a regra de negócio
6. Guards e Pipes interceptam a requisição antes ou durante o fluxo

---

## 📁 Tipos de arquivo deste projeto

### Arquivos principais

#### `main.ts`

É o **ponto de entrada** da aplicação.

Aqui acontece:

- criação da instância do Nest
- configuração do `ValidationPipe`
- configuração do Swagger
- inicialização da API na porta `3000`

#### `app.module.ts`

É o **módulo raiz** da aplicação.

Ele registra:

- `TaskModule`
- `UsersModule`
- `AuthModule`
- `ConfigModule.forRoot({ isGlobal: true })`

Esse é o arquivo que “liga” todo o app.

#### `app.controller.ts`

Controller raiz, responsável por rotas simples e handlers básicos.

Nesta aplicação ele expõe uma rota de teste com `@Get()`.

#### `app.service.ts`

Service do app, normalmente usado para lógica simples e mensagens.

---

### Arquivos de módulo

Cada módulo possui arquivos do tipo:

- `*.module.ts`
- `*.controller.ts`
- `*.service.ts`
- `*.dto.ts`

#### `task.module.ts`

Define o módulo de tarefas. Ele registra controller e service.

#### `task.controller.ts`

Recebe requisições HTTP como:

- `POST /task`
- `GET /task`
- `GET /task/:id`
- `PUT /task`
- `DELETE /task/:id`

#### `task.service.ts`

Contém a regra de negócio das tarefas.

Aqui está a lógica de:

- criar tarefa
- buscar tarefa por id
- listar todas
- atualizar
- remover

> Neste projeto, as tarefas são armazenadas em memória, ou seja, não há banco de dados real ainda.

#### `task.dto.ts`

Define o **Data Transfer Object** da tarefa.

Ele descreve o formato dos dados que entram e saem da API.

Também usa decorators de validação como `@IsString()`, `@IsUUID()` e `@IsDateString()`.

---

### Arquivos de autenticação

#### `auth.module.ts`

Registra o módulo de autenticação.

Aqui o `JwtModule` é configurado com `secret` e `expiresIn` usando `ConfigService`.

#### `auth.service.ts`

Responsável por:

- buscar o usuário
- comparar senha com bcrypt
- gerar o JWT
- retornar o token e o tempo de expiração

#### `auth.controller.ts`

Expõe a rota `POST /auth/login`.

#### `auth.guard.ts`

É o **Guard** da aplicação.

Ele verifica se o usuário enviou um token válido no header `Authorization`.

Se o token for válido, ele coloca o payload do JWT em `request.user`.

---

### Arquivos de usuário

#### `users.module.ts`

Registra o módulo de usuários.

#### `users.service.ts`

Armazena usuários em memória e faz o hash da senha com `bcrypt`.

#### `users.controller.ts`

Expõe o endpoint de criação de usuário: `POST /users`.

#### `user.dto.ts`

Representa o formato do usuário.

---

## 🧩 Conceitos principais do NestJS explicados

### 1. Decorators

Decorators são funções que adicionam metadados à classe, método ou propriedade.

Exemplos usados aqui:

- `@Module()`
- `@Controller('task')`
- `@Get()`
- `@Post()`
- `@UseGuards()`
- `@Body()`
- `@Param()`
- `@Query()`

Eles são a forma do NestJS “dizer” o que aquele trecho faz.

### 2. Módulos

Um módulo é uma unidade de organização.

Neste projeto:

- `AppModule` é o módulo raiz
- `TaskModule` organiza as tarefas
- `UsersModule` organiza os usuários
- `AuthModule` organiza a autenticação

Os módulos ajudam a separar responsabilidades e manter o projeto limpo.

### 3. Controllers

Controllers recebem chamadas HTTP e retornam respostas.

Eles não fazem regra de negócio pesada, apenas coordenam a requisição.

Exemplo: `TaskController` recebe `POST /task` e chama `taskService.create()`.

### 4. Providers / Services

Providers são classes que podem ser injetadas.

Os services geralmente guardam a lógica de negócio.

Neste projeto:

- `TaskService`
- `UsersService`
- `AuthService`

Eles são injetados no controller via construtor.

### 5. Dependency Injection

O NestJS usa **injeção de dependência** nativamente.

Isso significa que o controller não cria o service manualmente. Ele recebe o service no construtor.

Esse padrão deixa o código mais fácil de testar e manter.

### 6. DTOs

DTO = **Data Transfer Object**.

Ele define o formato esperado dos dados que entram na API.

No projeto, o `TaskDto` e `UserDto` descrevem os dados.

### 7. Pipes

Pipes transformam e validam dados antes de chegarem ao controller.

Neste projeto, o `ValidationPipe()` é aplicado globalmente em `main.ts`.

Ele usa `class-validator` para garantir que os dados estejam no formato correto.

### 8. Guards

Guards protegem rotas.

O `AuthGuard` impede que alguém aceda a rotas protegidas sem um JWT válido.

### 9. Exceptions

O NestJS lida com exceções de forma centralizada.

Exemplos usados aqui:

- `UnauthorizedException`
- `NotFoundException`

Se uma tarefa não existe, o service lança `NotFoundException`.

### 10. Swagger

O Swagger gera documentação automática da API.

Neste projeto ele fica disponível em:

- `http://localhost:3000/swagger`

A configuração acontece em `main.ts` usando `DocumentBuilder` e `SwaggerModule`.

---

## 🔐 Autenticação e JWT neste projeto

### Como a autenticação funciona

1. O usuário cria uma conta em `POST /users`
2. O `UsersService` salva o usuário e faz hash da senha com `bcrypt`
3. O usuário envia `POST /auth/login` com `username` e `password`
4. O `AuthService` valida a senha
5. Se estiver correta, ele gera um JWT
6. O cliente recebe o token e deve enviá-lo no header `Authorization`

### Header esperado

```http
Authorization: Bearer <seu-token>
```

### Como o Guard valida o token

O `AuthGuard`:

1. pega o header `Authorization`
2. verifica se começa com `Bearer`
3. extrai o token
4. chama `jwtService.verifyAsync(token)`
5. se válido, coloca o payload no `request.user`
6. se inválido, lança `UnauthorizedException`

### O que é o JWT

JWT = **JSON Web Token**.

Ele é uma forma segura de enviar informações entre cliente e servidor.

Estrutura padrão:

- **Header** → informa o tipo do token e o algoritmo
- **Payload** → contém dados como `sub`, `username`, `exp`
- **Signature** → garante que o token não foi alterado

Neste projeto, o payload é algo parecido com:

```json
{
  "sub": "id-do-usuario",
  "username": "joao",
  "exp": 1710000000
}
```

### Por que usar JWT

- não precisa de sessão no servidor
- funciona bem com APIs REST
- facilita autenticação em apps web/mobile
- permite escalar a aplicação facilmente

---

## 📦 Bibliotecas instaladas e o que cada uma faz

### Core do NestJS

- `@nestjs/core` → núcleo do framework
- `@nestjs/common` → decorators, exceptions, pipes, guards e utilidades
- `@nestjs/platform-express` → integração com Express

### Infraestrutura e utilidades

- `@nestjs/config` → leitura de variáveis de ambiente
- `@nestjs/jwt` → geração e validação de JWT
- `@nestjs/swagger` → documentação automática da API
- `@nestjs/typeorm` → integração com TypeORM

### Validação e segurança

- `class-validator` → validação de DTOs
- `class-transformer` → transformação de dados
- `bcrypt` → hashing de senha

### Outras bibliotecas

- `reflect-metadata` → necessário para decorators em TypeScript
- `rxjs` → biblioteca reativa usada internamente pelo NestJS
- `uuid` → geração de ids únicos
- `swagger-ui-express` → interface visual do Swagger
- `typeorm` → ORM para banco de dados

### Ferramentas de desenvolvimento

- `@nestjs/cli` → cria módulos, controllers e projetos
- `typescript` → linguagem principal
- `ts-jest` → testes em TypeScript
- `jest` → framework de testes
- `eslint` / `prettier` → qualidade e formatação de código

---

## 🛠️ Como o NestJS roda nesta aplicação

### Ciclo de uma requisição

1. O cliente envia uma requisição HTTP
2. O Express recebe a requisição
3. O NestJS resolve o controller correto
4. O `ValidationPipe` valida os dados
5. O `Guard` verifica autenticação, se necessário
6. O controller chama o service
7. O service executa a regra de negócio
8. O resultado é retornado para o cliente

### Exemplo com tarefa protegida

A rota `POST /task` está protegida por `@UseGuards(AuthGuard)`.

Isso significa que:

- se o token não existir → erro `401`
- se o token estiver inválido → erro `401`
- se o token for válido → a tarefa é criada

---

## 💡 O que esse projeto ensina

Este projeto ajuda você a entender:

- como criar uma API em NestJS
- como organizar código em módulos
- como separar controller, service e DTO
- como validar dados
- como usar guards para proteger rotas
- como criar autenticação com JWT
- como gerar documentação com Swagger
- como lidar com injeção de dependência

---

## 📝 Arquitetura atual x arquitetura ideal

### Arquitetura atual

Atualmente o projeto usa:

- armazenamento em memória
- sem banco de dados conectado
- sem persistência real
- fácil de aprender

### Arquitetura ideal para evoluir

Você pode evoluir para algo mais real com:

- `TypeORM` conectado a PostgreSQL ou MySQL
- repositórios para persistência
- migrations
- entidades ORM
- testes automatizados
- Docker para banco
- refresh token
- roles e permissões

---

## 🚀 Como rodar o projeto

### Instalar dependências

```bash
npm install
```

### Rodar em modo desenvolvimento

```bash
npm run start:dev
```

### Rodar a aplicação

```bash
npm run start
```

### Acesso à documentação Swagger

Depois de subir a aplicação, acesse:

```text
http://localhost:3000/swagger
```

### Variáveis de ambiente

Este projeto usa `@nestjs/config`, então você pode criar um arquivo `.env` com algo assim:

```env
JWT_SECRET=minha-chave-secreta
JWT_EXPIRATION_TIME=3600
```

> O `ConfigModule.forRoot({ isGlobal: true })` faz essa configuração ficar disponível em toda a aplicação.

---

## 🧪 Exemplos de rotas

### Criar usuário

```http
POST /users
Content-Type: application/json

{
  "username": "joao",
  "password": "123456"
}
```

### Fazer login

```http
POST /auth/login
Content-Type: application/json

{
  "username": "joao",
  "password": "123456"
}
```

### Criar tarefa (rota protegida)

```http
POST /task
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Estudar NestJS",
  "description": "Revisar módulos e guards",
  "expirationDate": "2026-05-26"
}
```

### Buscar todas as tarefas

```http
GET /task
Authorization: Bearer <token>
```

---

## 📚 O que você deve estudar em seguida

Para continuar evoluindo no NestJS, recomendo estudar:

1. **TypeORM e bancos de dados**
2. **Migrations**
3. **Arquitetura em camadas**
4. **Middlewares**
5. **Interceptors**
6. **Custom Pipes**
7. **Filtros de exceção**
8. **Testes unitários e e2e**
9. **Autorização por roles**
10. **Refresh Token**

---

## ✅ Resumo rápido

O NestJS é um framework poderoso para criar APIs backend com **TypeScript**, **modularização**, **injeção de dependência** e **boa organização**.

Neste projeto você vê na prática:

- controllers
- services
- modules
- DTOs
- validation
- guards
- JWT
- Swagger
- configuração com env

