import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client.js';
import { buildApp } from './app.js';

const connectionString = process.env.DATABASE_URL;

const prisma = connectionString
  ? new PrismaClient({
      adapter: new PrismaPg({ connectionString }),
    })
  : null;

const app = buildApp({ prisma });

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