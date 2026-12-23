import Fastify from 'fastify';

export interface DatabaseClient {
  $queryRaw: (
    query: TemplateStringsArray,
    ...values: unknown[]
  ) => Promise<unknown>;
  $disconnect: () => Promise<void>;
}

interface AppOptions {
  prisma?: DatabaseClient | null;
}

export function buildApp(options: AppOptions = {}) {
  const app = Fastify({
    logger: true,
    trustProxy: true,
  });

  const prisma = options.prisma ?? null;

  app.get('/', async (_request, reply) => {
    return reply.type('text/plain; charset=utf-8').send('Hello World!');
  });

  app.get('/health', async () => ({
    status: 'ok',
    service: 'nexora-ai-api',
  }));

  app.get('/health/db', async (_request, reply) => {
    if (!prisma) {
      return reply.code(503).send({
        status: 'unavailable',
        database: 'not_configured',
      });
    }

    try {
      await prisma.$queryRaw`SELECT 1`;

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
    await prisma?.$disconnect();
  });

  return app;
}