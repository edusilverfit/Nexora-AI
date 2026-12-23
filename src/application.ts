import type { FastifyInstance } from 'fastify';

export interface DatabaseClient {
  $queryRaw: (
    query: TemplateStringsArray,
    ...values: unknown[]
  ) => Promise<unknown>;
  $disconnect: () => Promise<void>;
}

export interface AppOptions {
  prisma?: DatabaseClient | null;
  getPrisma?: () => Promise<DatabaseClient | null>;
  disconnect?: () => Promise<void>;
}

export async function registerRoutes(
  app: FastifyInstance,
  options: AppOptions = {},
): Promise<void> {
  const prisma = options.prisma ?? null;

  app.get('/', async (_request, reply) => {
    return reply.type('text/plain; charset=utf-8').send('Hello World!');
  });

  app.get('/health', async () => ({
    status: 'ok',
    service: 'nexora-ai-api',
  }));

  app.get('/health/db', async (_request, reply) => {
    try {
      const database = options.getPrisma
        ? await options.getPrisma()
        : prisma;

      if (!database) {
        return reply.code(503).send({
          status: 'unavailable',
          database: 'not_configured',
        });
      }

      await database.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        database: 'connected',
      };
    } catch (error) {
      app.log.error({ err: error }, 'Database health check failed');

      return reply.code(503).send({
        status: 'error',
        database: 'disconnected',
      });
    }
  });

  app.addHook('onClose', async () => {
    if (options.disconnect) {
      await options.disconnect();
      return;
    }

    await prisma?.$disconnect();
  });
}
