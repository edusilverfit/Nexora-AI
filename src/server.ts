import 'dotenv/config';
import Fastify from 'fastify';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client.js';
import { registerRoutes } from './application.js';

const connectionString = process.env.DATABASE_URL;

const prisma = connectionString
  ? new PrismaClient({
      adapter: new PrismaPg({ connectionString }),
    })
  : null;

const app = Fastify({
  logger: true,
  trustProxy: true,
});

await registerRoutes(app, { prisma });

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
