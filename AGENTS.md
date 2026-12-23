
@'
# AGENTS.md — Nexora AI

## Project overview

Nexora AI is a backend-only SaaS API built with TypeScript, Fastify, Prisma ORM and PostgreSQL hosted on Neon.

The project is migrating from NestJS to Fastify. Do not introduce NestJS dependencies, decorators, modules or conventions.

## Technology stack

- TypeScript with strict type checking.
- Fastify 5 for HTTP routing and server lifecycle.
- Prisma ORM 7 for database access.
- PostgreSQL on Neon.
- Prisma PostgreSQL adapter (`@prisma/adapter-pg`).
- Zod for request and environment validation.
- Vitest for automated tests.
- Vercel for application hosting.

## Project structure

- `src/app.ts`: creates and configures the Fastify application.
- `src/server.ts`: initializes Prisma and starts the HTTP server.
- `src/generated/prisma/`: generated Prisma Client.
- `prisma/schema.prisma`: database schema.
- `prisma/migrations/`: versioned database migrations.
- `test/`: automated tests.

## Development conventions

- Use TypeScript and preserve strict compiler checks.
- Use ESM imports with `.js` extensions for relative imports.
- Keep application construction separate from server startup.
- Prefer dependency injection for external resources such as Prisma.
- Validate external input with Zod.
- Use asynchronous Fastify route handlers.
- Handle errors explicitly and return appropriate HTTP status codes.
- Add focused Vitest tests for changed behavior.
- Avoid unnecessary dependencies and duplicated abstractions.

## Database safety

The Neon PostgreSQL database contains project data and must be preserved.

- Never reset, drop, truncate or recreate the production database without explicit authorization.
- Never delete or rewrite existing migrations without explicit authorization.
- Do not modify database structure without reviewing the impact on existing data.
- Use Prisma migrations for schema changes.
- Use `prisma migrate deploy` to apply existing migrations.
- Keep database credentials in environment variables.
- Use the pooled Neon connection for application runtime when appropriate.
- Use a direct connection for migration operations when required by Neon configuration.

## Security requirements

- Never commit `.env`, API keys, passwords, tokens or connection strings.
- Never print secrets in logs or responses.
- Validate request bodies, parameters and query strings.
- Do not expose internal exception details to API clients.
- Apply authentication and authorization before exposing protected business data.
- Enforce tenant isolation whenever multi-academy functionality is implemented.
- Use parameterized database operations through Prisma.

## Testing and validation

Before considering a change complete, run the relevant checks:

```bash
npm run build
npm test
npm run lint
```

Add or update tests for new routes, validation rules, database operations and security-sensitive behavior.

Do not claim that a feature works without test evidence.

## Deployment

The project uses Vercel and Neon.

- Develop and validate changes on `migration/fastify`.
- Preserve `main` and production until migration validation is complete.
- Do not deploy to production without explicit authorization.
- Verify runtime compatibility, environment variables and database connectivity before promoting a deployment.
- Never assume a successful build means that production runtime is healthy.

## Product scope

Nexora AI is intended to become a commercial SaaS platform for academies and fitness businesses.

Future business capabilities include:

- Authentication and account recovery.
- Users, roles and permissions.
- Multi-academy tenant isolation.
- Customer management.
- Departments and organizational management.
- Conversations and messaging.
- Communication channels.
- AI integrations.
- Billing and payment integrations.
- Audit logs, monitoring and operational security.

Do not describe planned capabilities as implemented until their code and tests exist.

## Change management

- Prefer small, reviewable changes.
- Preserve existing user data and working infrastructure.
- Review staged files before committing.
- Confirm that secrets and generated artifacts are not accidentally committed.
- Explain potentially destructive operations before executing them.
'@ | Set-Content -Encoding utf8 AGENTS.md
