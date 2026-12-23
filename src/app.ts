import Fastify from 'fastify';

const app = Fastify({
  logger: true,
  trustProxy: true,
});

app.get('/', async (_request, reply) => {
  return reply.type('text/plain; charset=utf-8').send('Hello World!');
});

app.get('/health', async () => ({
  status: 'ok',
  service: 'nexora-ai-api',
}));

const port = Number(process.env.PORT ?? 3000);

try {
  await app.listen({
    port,
    host: '0.0.0.0',
  });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
