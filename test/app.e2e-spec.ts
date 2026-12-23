import Fastify from 'fastify';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { registerRoutes } from '../src/application.js';

describe('Fastify API', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('GET / should return Hello World!', async () => {
    const app = Fastify({ logger: false });
    await registerRoutes(app);

    try {
      const response = await app.inject({
        method: 'GET',
        url: '/',
      });

      expect(response.statusCode).toBe(200);
      expect(response.body).toBe('Hello World!');
    } finally {
      await app.close();
    }
  });

  it('GET /health should return healthy status', async () => {
    const app = Fastify({ logger: false });
    await registerRoutes(app);

    try {
      const response = await app.inject({
        method: 'GET',
        url: '/health',
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({
        status: 'ok',
        service: 'nexora-ai-api',
      });
    } finally {
      await app.close();
    }
  });

  it('GET /health/db should report an unconfigured database', async () => {
    const app = Fastify({ logger: false });
    await registerRoutes(app);

    try {
      const response = await app.inject({
        method: 'GET',
        url: '/health/db',
      });

      expect(response.statusCode).toBe(503);
      expect(response.json()).toEqual({
        status: 'unavailable',
        database: 'not_configured',
      });
    } finally {
      await app.close();
    }
  });

  it('GET /health/db should report a connected database', async () => {
    const queryRaw = vi.fn().mockResolvedValue(1);
    const disconnect = vi.fn().mockResolvedValue(undefined);

    const app = Fastify({ logger: false });
    await registerRoutes(app, {
      prisma: {
        $queryRaw: queryRaw as never,
        $disconnect: disconnect,
      },
    });

    try {
      const response = await app.inject({
        method: 'GET',
        url: '/health/db',
      });

      expect(response.statusCode).toBe(200);
      expect(response.json()).toEqual({
        status: 'ok',
        database: 'connected',
      });
      expect(queryRaw).toHaveBeenCalledOnce();
    } finally {
      await app.close();
    }

    expect(disconnect).toHaveBeenCalledOnce();
  });

  it('GET /health/db should handle a database connection failure', async () => {
    const queryRaw = vi.fn().mockRejectedValue(new Error('Connection failed'));
    const disconnect = vi.fn().mockResolvedValue(undefined);

    const app = Fastify({ logger: false });
    await registerRoutes(app, {
      prisma: {
        $queryRaw: queryRaw as never,
        $disconnect: disconnect,
      },
    });

    try {
      const response = await app.inject({
        method: 'GET',
        url: '/health/db',
      });

      expect(response.statusCode).toBe(503);
      expect(response.json()).toEqual({
        status: 'error',
        database: 'disconnected',
      });
    } finally {
      await app.close();
    }
  });
});
