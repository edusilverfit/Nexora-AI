import Fastify from 'fastify';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client.js';

const app = Fastify({
  logger: true,
  trustProxy: true,
});

const connectionString = process.env.DATABASE_URL;

const prisma = connectionString
  ? new PrismaClient({
      adapter: new PrismaPg({ connectionString }),
    })
  : null;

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

const port = Number(process.env.PORT ?? 3000);

try {
  await app.listen({
    port,
    host: '0.0.0.0',
  });
} catch (error) {
  app.log.error(error);
  await app.close();
  process.exit(1);
}
