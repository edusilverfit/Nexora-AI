import 'dotenv/config';
import Fastify from 'fastify';
import type { DatabaseClient } from './application.js';
import { registerRoutes } from './application.js';

const connectionString = process.env.DATABASE_URL;

let prisma: DatabaseClient | null = null;
let prismaPromise: Promise<DatabaseClient | null> | null = null;

const getPrisma = async (): Promise<DatabaseClient | null> => {
  if (!connectionString) {
    return null;
  }

  if (!prismaPromise) {
    prismaPromise = (async () => {
      const [{ PrismaPg }, { PrismaClient }] = await Promise.all([
        import('@prisma/adapter-pg'),
        import('./generated/prisma/client.js'),
      ]);

      prisma = new PrismaClient({
        adapter: new PrismaPg({ connectionString }),
      }) as unknown as DatabaseClient;

      return prisma;
    })();
  }

  return prismaPromise;
};

const app = Fastify({
  logger: true,
  trustProxy: true,
});

await registerRoutes(app, {
  getPrisma,
  disconnect: async () => {
    await prisma?.$disconnect();
  },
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
