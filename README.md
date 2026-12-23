
@'
# Nexora AI — Backend

API backend do Nexora AI, desenvolvida em TypeScript com Fastify, Prisma ORM e PostgreSQL hospedado no Neon.

## Stack tecnológica

- Node.js
- TypeScript
- Fastify 5
- Prisma ORM 7
- PostgreSQL (Neon)
- Zod para validação de dados
- Vitest para testes automatizados

## Requisitos

- Node.js compatível com as dependências do projeto
- npm
- PostgreSQL acessível por meio da variável DATABASE_URL

## Instalação

```bash
npm install
```

## Variáveis de ambiente

Configure um arquivo `.env` local com:

```env
DATABASE_URL="sua_connection_string"
PORT=3000
```

Nunca versione arquivos `.env` ou exponha credenciais.

Na Vercel, configure as variáveis de ambiente diretamente nas configurações do projeto.

## Execução

Desenvolvimento:

```bash
npm run start:dev
```

Execução local:

```bash
npm run start
```

Build e verificação de tipos:

```bash
npm run build
```

## Endpoints disponíveis

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/` | Verificação básica da API |
| GET | `/health` | Estado da aplicação |
| GET | `/health/db` | Verificação da conexão com PostgreSQL |

O endpoint `/health/db` retorna HTTP 503 quando o banco não está configurado ou não está acessível.

## Testes

Executar todos os testes:

```bash
npm test
```

Executar testes e2e:

```bash
npm run test:e2e
```

Executar cobertura:

```bash
npm run test:cov
```

Verificar lint:

```bash
npm run lint
```

## Banco de dados e Prisma

O schema está em:

```text
prisma/schema.prisma
```

As migrations estão em:

```text
prisma/migrations/
```

Consultar o estado das migrations:

```bash
npx prisma migrate status --config prisma7.config.ts
```

Aplicar migrations existentes:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

Geração do Prisma Client:

```bash
npx prisma generate
```

Não execute reset, drop ou recriação do banco de produção sem autorização explícita.

## Arquitetura

- `src/app.ts`: criação e configuração da aplicação Fastify.
- `src/server.ts`: inicialização do servidor e conexão com Prisma.
- `src/generated/prisma/`: cliente Prisma gerado.
- `prisma/`: schema e migrations.
- `test/`: testes automatizados.

## Deploy

O projeto utiliza a Vercel para hospedagem e Neon para PostgreSQL.

A migração para Fastify está sendo validada na branch:

```text
migration/fastify
```

A branch `main` e o ambiente de produção devem permanecer preservados até a validação completa da migração.

## Estado do projeto

A infraestrutura inicial da API Fastify e os endpoints de saúde estão implementados.

Os módulos de negócio, autenticação, integração com IA e funcionalidades comerciais ainda precisam ser implementados e testados antes da disponibilização comercial.

## Segurança

- Não versionar segredos ou credenciais.
- Validar entradas com Zod.
- Utilizar consultas parametrizadas por meio do Prisma.
- Preservar migrations e dados existentes.
- Não executar alterações destrutivas em produção sem autorização.

---
Nexora AI
'@ | Set-Content -Encoding utf8 README.md
