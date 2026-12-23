# Nexora AI

**Plataforma SaaS de atendimento, automação e inteligência artificial para empresas.**

O Nexora AI é uma plataforma projetada para centralizar o relacionamento com clientes, automatizar processos de atendimento e disponibilizar recursos de inteligência artificial em um ambiente multiempresa (multi-tenant).

A proposta é atender empresas de diferentes segmentos, incluindo comércio, prestadores de serviços, clínicas, imobiliárias, academias, escritórios e outras organizações que precisam melhorar seus processos de comunicação e relacionamento com clientes.

O projeto está em desenvolvimento, com a fundação do backend em processo de estruturação e validação.

---

## Sumário

- [Visão geral](#visão-geral)
- [Objetivos do projeto](#objetivos-do-projeto)
- [Funcionalidades planejadas](#funcionalidades-planejadas)
- [Arquitetura tecnológica](#arquitetura-tecnológica)
- [Arquitetura multiempresa](#arquitetura-multiempresa)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Configuração do ambiente](#configuração-do-ambiente)
- [Executando o backend](#executando-o-backend)
- [Endpoints disponíveis](#endpoints-disponíveis)
- [Banco de dados e Prisma](#banco-de-dados-e-prisma)
- [Testes e qualidade](#testes-e-qualidade)
- [Segurança](#segurança)
- [Estratégia de desenvolvimento](#estratégia-de-desenvolvimento)
- [Estado atual do projeto](#estado-atual-do-projeto)
- [Roadmap](#roadmap)
- [Contribuição e manutenção](#contribuição-e-manutenção)

---

## Visão geral

O Nexora AI será uma solução SaaS multiempresa na qual diferentes organizações poderão utilizar uma mesma plataforma, mantendo seus usuários, clientes, departamentos, conversas e configurações isolados.

A plataforma terá como objetivo oferecer:

- Centralização dos canais de atendimento.
- Gerenciamento de clientes.
- Atendimento com assistência de inteligência artificial.
- Automação de processos e tarefas.
- Gerenciamento de equipes e departamentos.
- Controle de usuários e permissões.
- Integrações com serviços externos.
- Gestão comercial e financeira da assinatura SaaS.

A arquitetura será desenvolvida para permitir evolução modular, escalabilidade e manutenção independente dos diferentes componentes do sistema.

## Objetivos do projeto

1. Desenvolver uma plataforma SaaS que possa atender empresas de diferentes segmentos.
2. Implementar isolamento rigoroso de dados entre organizações.
3. Disponibilizar ferramentas de atendimento e relacionamento com clientes.
4. Integrar modelos de inteligência artificial aos fluxos de atendimento.
5. Automatizar tarefas repetitivas e processos operacionais.
6. Criar uma estrutura comercial baseada em planos e assinaturas.
7. Desenvolver uma interface web intuitiva e responsiva.

---

## Funcionalidades planejadas

As funcionalidades abaixo representam o escopo previsto do produto. Sua inclusão nesta documentação não significa que já estejam implementadas.

### 1. Gestão de organizações

- Cadastro de empresas.
- Identificação por nome e slug.
- Gerenciamento de organizações.
- Controle de situação da organização.
- Associação de usuários às organizações.
- Isolamento de dados por organização.

### 2. Usuários e permissões

- Cadastro e autenticação de usuários.
- Recuperação e redefinição de senha.
- Gerenciamento de sessões.
- Associação de usuários a diferentes organizações.
- Controle de permissões por organização.

Papéis inicialmente previstos:

| Papel | Responsabilidade |
|---|---|
| OWNER | Proprietário da organização |
| ADMIN | Administração da organização |
| MANAGER | Gerenciamento operacional |
| AGENT | Atendimento e operação |

### 3. Gestão de clientes

- Cadastro de clientes.
- Atualização de informações.
- Histórico de relacionamento.
- Identificação por e-mail e telefone.
- Associação dos clientes à organização correspondente.

### 4. Atendimento e conversas

- Gerenciamento de conversas.
- Histórico de mensagens.
- Organização das filas de atendimento.
- Distribuição de conversas entre atendentes.
- Associação de conversas a clientes.
- Controle de status e responsáveis.

### 5. Inteligência artificial

- Agentes de inteligência artificial.
- Assistência automatizada no atendimento.
- Contextualização das conversas.
- Integração com provedores de modelos de linguagem.
- Configuração de comportamento dos agentes.
- Possibilidade de transferência para atendimento humano.

### 6. Automações

- Fluxos automatizados.
- Gatilhos e condições.
- Ações configuráveis.
- Respostas automáticas.
- Integrações com serviços externos.
- Execução de processos conforme eventos.

### 7. Canais e integrações

A arquitetura prevê integração gradual com canais e serviços externos, como:

- WhatsApp.
- E-mail.
- APIs de terceiros.
- Outros canais de comunicação.

Cada integração deverá respeitar as credenciais, permissões e configurações da organização correspondente.

### 8. Gestão comercial

- Planos de assinatura.
- Controle de limites por plano.
- Assinaturas por organização.
- Integração com gateways de pagamento.
- Controle de pagamentos.
- Histórico financeiro.
- Gerenciamento de situação das assinaturas.

---

## Arquitetura tecnológica

O projeto utiliza uma arquitetura baseada em tecnologias modernas do ecossistema Node.js.

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução |
| TypeScript | Linguagem principal |
| Fastify 5 | Framework HTTP |
| Prisma ORM 7 | Mapeamento objeto-relacional |
| PostgreSQL | Banco de dados |
| Neon | PostgreSQL gerenciado |
| Zod | Validação de dados |
| Vitest | Testes automatizados |
| Oxlint | Análise estática |
| Prettier | Formatação de código |

### Backend

O backend é desenvolvido com Fastify e TypeScript.

A arquitetura utiliza separação entre inicialização do servidor e registro das rotas, permitindo maior facilidade de manutenção e testes.

### Banco de dados

O PostgreSQL é utilizado como banco relacional.

O Prisma ORM é responsável pela definição do modelo de dados, geração do cliente e gerenciamento de migrations.

### Frontend

O frontend ainda não foi iniciado.

Sua implementação será realizada após a consolidação das principais funcionalidades e contratos da API.

---

## Arquitetura multiempresa

O Nexora AI utiliza o conceito de multi-tenancy.

Cada empresa será representada por uma organização independente dentro da plataforma.

A estrutura inicial do banco contempla os seguintes modelos:

| Modelo | Responsabilidade |
|---|---|
| Organization | Organizações cadastradas |
| User | Usuários da plataforma |
| Membership | Associação entre usuários e organizações |
| Customer | Clientes de cada organização |
| Department | Departamentos de cada organização |

### Isolamento de dados

O isolamento é um requisito fundamental da arquitetura.

As consultas e operações relacionadas a dados empresariais deverão considerar o `organizationId` da organização autenticada.

A autorização deverá ser validada no backend, não apenas na interface.

As restrições do banco de dados complementam essa proteção, mas não substituem as verificações de autorização.

### Papéis e permissões

As permissões são associadas ao relacionamento entre usuário e organização.

Isso permite que um mesmo usuário participe de diferentes organizações com papéis distintos.

---

## Estrutura do projeto

Estrutura conhecida do backend:

```text
Nexora-AI/
│
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── prisma7.config.ts
│
├── src/
│   ├── ai/
│   ├── auth/
│   ├── channels/
│   ├── conversations/
│   ├── customers/
│   ├── departments/
│   ├── messages/
│   ├── users/
│   ├── generated/
│   ├── application.ts
│   └── server.ts
│
├── test/
├── package.json
├── tsconfig.json
└── README.md
```

**Observação:** os diretórios de módulos representam a organização planejada do código. Nem todos possuem implementações funcionais neste estágio.

O cliente Prisma gerado fica em `src/generated/prisma/` e não deve ser editado manualmente.

---

## Requisitos

Para executar o backend localmente, são necessários:

- Node.js compatível com as dependências do projeto.
- npm.
- Git.
- PostgreSQL acessível, localmente ou por um serviço gerenciado.
- Variável de ambiente `DATABASE_URL` quando forem utilizadas operações de banco de dados.

---

## Instalação

Clone o repositório:

```bash
git clone https://github.com/edusilverfit/Nexora-AI.git
```

Entre na pasta do projeto:

```bash
cd Nexora-AI
```

Instale as dependências:

```bash
npm install
```

O processo de instalação também executa a geração do Prisma Client por meio do script `postinstall`.

---

## Configuração do ambiente

Crie um arquivo `.env` na raiz do backend.

Exemplo:

```env
DATABASE_URL="postgresql://usuario:senha@host:5432/database?sslmode=require"
PORT=3000
```

Substitua os valores de exemplo pelas credenciais correspondentes ao seu ambiente.

### Segurança das variáveis

- Nunca versione arquivos `.env`.
- Nunca publique senhas ou tokens.
- Não inclua credenciais diretamente no código.
- Utilize variáveis de ambiente nos ambientes de desenvolvimento e produção.
- Não compartilhe URLs de conexão completas em logs, capturas de tela ou documentação pública.

---

## Executando o backend

### Desenvolvimento

```bash
npm run start:dev
```

O comando utiliza `tsx watch` para reiniciar o servidor durante alterações nos arquivos TypeScript.

### Execução local

```bash
npm run start
```

### Verificação de tipos

```bash
npm run build
```

Atualmente, esse comando executa `tsc --noEmit`: verifica os tipos sem gerar arquivos JavaScript de distribuição.

A compilação de produção deverá ser configurada em uma etapa posterior.

---

## Endpoints disponíveis

No estágio atual, a API possui os seguintes endpoints:

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/` | Verificação básica da API |
| GET | `/health` | Estado da aplicação |
| GET | `/health/db` | Verificação da conexão com o banco |

### GET /

Retorna uma resposta textual básica para confirmar que a API está respondendo.

### GET /health

Retorna informações sobre o estado da aplicação.

### GET /health/db

Verifica a disponibilidade da conexão com o PostgreSQL.

Se o banco não estiver configurado ou estiver indisponível, o endpoint retorna HTTP 503.

---

## Banco de dados e Prisma

O schema principal está localizado em:

```text
prisma/schema.prisma
```

A configuração do Prisma 7 está localizada em:

```text
prisma7.config.ts
```

As migrations são armazenadas em:

```text
prisma/migrations/
```

### Validar o schema

```bash
npx prisma validate --config prisma7.config.ts
```

### Gerar o Prisma Client

```bash
npx prisma generate --config prisma7.config.ts
```

### Consultar o estado das migrations

```bash
npx prisma migrate status --config prisma7.config.ts
```

### Aplicar migrations existentes

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

**Atenção:** a aplicação de migrations altera a estrutura do banco. Antes de executar esse comando, revise o SQL, confirme o ambiente de destino e verifique as condições de preservação dos dados.

Não execute `migrate reset`, operações de `DROP` ou recriações do banco de produção como procedimento de rotina.

As migrations devem ser versionadas e revisadas antes de sua aplicação.

---

## Testes e qualidade

O projeto utiliza Vitest para testes automatizados.

### Executar testes

```bash
npm test
```

### Executar testes em modo de observação

```bash
npm run test:watch
```

### Executar testes com cobertura

```bash
npm run test:cov
```

### Executar testes e2e

```bash
npm run test:e2e
```

### Executar análise estática

```bash
npm run lint
```

### Formatar arquivos

```bash
npm run format
```

Os testes devem acompanhar a implementação de cada módulo, incluindo cenários de sucesso, falha, autorização e isolamento entre organizações.

---

## Segurança

A segurança será tratada como requisito estrutural da plataforma.

Diretrizes:

1. Validar entradas recebidas pela API.
2. Implementar autenticação e autorização.
3. Proteger credenciais e informações sensíveis.
4. Aplicar isolamento de dados por organização.
5. Utilizar consultas parametrizadas.
6. Restringir permissões conforme o papel do usuário.
7. Registrar erros sem expor informações confidenciais.
8. Proteger operações administrativas e financeiras.
9. Revisar dependências e vulnerabilidades.
10. Testar cenários de acesso indevido entre organizações.

A autorização deverá ser aplicada no backend em todas as operações que envolvam recursos pertencentes a uma organização.

---

## Estratégia de desenvolvimento

O desenvolvimento seguirá uma abordagem incremental.

A prioridade é consolidar o backend antes de iniciar o frontend.

Ordem prevista:

1. Fundação multiempresa e integridade do banco.
2. Autenticação e recuperação de senha.
3. Organizações e memberships.
4. Usuários e permissões.
5. Gestão de clientes e departamentos.
6. Conversas e mensagens.
7. Integração com inteligência artificial.
8. Canais de atendimento.
9. Automações.
10. Planos, assinaturas e pagamentos.
11. Frontend.
12. Testes integrados e preparação comercial.

Cada etapa deverá passar por revisão técnica e testes antes de avançar para a próxima.

---

## Estado atual do projeto

**Fase: construção e validação da fundação do backend.**

### Implementado ou validado

- Estrutura inicial do servidor Fastify.
- Inicialização do servidor com TypeScript.
- Endpoints básicos de saúde.
- Integração estrutural com Prisma 7.
- Configuração do PostgreSQL via variável de ambiente.
- Schema inicial multiempresa.
- Geração do Prisma Client.
- Testes automatizados básicos.
- Verificação de tipos.
- Análise estática sem avisos ou erros na última validação registrada.

### Em revisão ou pendente

- Auditoria completa da migration multiempresa.
- Aplicação controlada da migration no banco.
- Implementação de autenticação.
- Implementação dos serviços e rotas de negócio.
- Implementação das permissões e isolamento multiempresa no backend.
- Integração funcional com provedores de IA.
- Integrações com canais de atendimento.
- Automações.
- Assinaturas e pagamentos.
- Frontend.
- Testes completos de segurança e integração.
- Preparação para disponibilização comercial.

Os resultados de testes e validações devem ser atualizados conforme novas execuções forem realizadas.

---

## Roadmap

### Fase 1 — Fundação do backend

- [x] Migração da estrutura para Fastify.
- [x] Configuração inicial do Prisma.
- [x] Configuração inicial do PostgreSQL.
- [x] Schema multiempresa.
- [ ] Auditoria e aplicação da migration multiempresa.

### Fase 2 — Identidade e acesso

- [ ] Cadastro de usuários.
- [ ] Login.
- [ ] Recuperação de senha.
- [ ] Controle de sessões.
- [ ] Organizações.
- [ ] Memberships e permissões.

### Fase 3 — Operação e atendimento

- [ ] Clientes.
- [ ] Departamentos.
- [ ] Conversas.
- [ ] Mensagens.
- [ ] Filas de atendimento.
- [ ] Distribuição de atendimentos.

### Fase 4 — Inteligência e automação

- [ ] Agentes de IA.
- [ ] Integração com provedores de modelos.
- [ ] Contexto e histórico.
- [ ] Automações.
- [ ] Integrações com canais.

### Fase 5 — Comercialização

- [ ] Planos.
- [ ] Assinaturas.
- [ ] Pagamentos.
- [ ] Controle de limites.
- [ ] Gestão de cobrança.

### Fase 6 — Experiência do usuário

- [ ] Frontend.
- [ ] Dashboard.
- [ ] Painel administrativo.
- [ ] Interface de atendimento.
- [ ] Configurações da organização.

### Fase 7 — Preparação para produção

- [ ] Testes completos.
- [ ] Auditoria de segurança.
- [ ] Monitoramento.
- [ ] Estratégia de backup.
- [ ] Deploy.
- [ ] Testes de aceitação.
- [ ] Documentação operacional.

---

## Contribuição e manutenção

O repositório é privado e seu desenvolvimento é controlado.

Diretrizes de manutenção:

- Preservar a branch principal de produção.
- Desenvolver e validar mudanças em branches apropriadas.
- Manter migrations versionadas.
- Não modificar arquivos gerados manualmente.
- Executar testes antes de integrar alterações.
- Documentar mudanças arquiteturais relevantes.
- Não incluir segredos ou credenciais nos commits.
- Revisar alterações de banco antes de sua aplicação.

---

## Licença

Projeto privado e proprietário.

Todos os direitos reservados. A utilização, cópia, distribuição ou modificação do código depende de autorização expressa do titular.

---

**Nexora AI — Atendimento inteligente. Automação. Conexões que impulsionam negócios.**
