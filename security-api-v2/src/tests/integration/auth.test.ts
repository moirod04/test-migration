import request from 'supertest';
import { createApp } from '../../server';
import { initializeDatabase } from '../../config/database';

describe('Auth API Integration Tests', () => {
  let app: ReturnType<typeof createApp>;

  beforeAll(async () => {
    // Initialize test database
    try {
      await initializeDatabase();
    } catch (error) {
      console.warn('Database initialization failed, using mocks');
    }
    app = createApp();
  });

  describe('POST /login', () => {
    it('should return 400 for missing credentials', async () => {
      const response = await request(app)
        .post('/login')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.status).toBe(false);
    });

    it('should return 404 for invalid user', async () => {
      const response = await request(app)
        .post('/login')
        .send({
          username: 'nonexistent',
          password: 'password123'
        });

      expect(response.status).toBe(404);
      expect(response.body.status).toBe(false);
    });
  });

  describe('POST /forgot-password', () => {
    it('should return 400 for missing username', async () => {
      const response = await request(app)
        .post('/forgot-password')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.status).toBe(false);
    });

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .post('/forgot-password')
        .send({
          username: 'nonexistent'
        });

      expect(response.status).toBe(404);
      expect(response.body.status).toBe(false);
    });
  });

  describe('POST /reset-password', () => {
    it('should return 400 for missing parameters', async () => {
      const response = await request(app)
        .post('/reset-password')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.status).toBe(false);
    });
  });

  describe('POST /check-reset-token', () => {
    it('should return 400 for missing token', async () => {
      const response = await request(app)
        .post('/check-reset-token')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.status).toBe(false);
    });
  });

  describe('GET /my-info', () => {
    it('should return 401 for missing token', async () => {
      const response = await request(app)
        .get('/my-info')
        .send();

      expect(response.status).toBe(401);
      expect(response.body.status).toBe(false);
    });

    it('should return 401 for invalid token', async () => {
      const response = await request(app)
        .get('/my-info')
        .set('Authorization', 'Bearer invalid-token')
        .send();

      expect(response.status).toBe(401);
      expect(response.body.status).toBe(false);
    });
  });

  describe('GET /access-token/check', () => {
    it('should return 401 for missing token', async () => {
      const response = await request(app)
        .get('/access-token/check')
        .send();

      expect(response.status).toBe(401);
      expect(response.body.status).toBe(false);
    });
  });

  describe('GET /', () => {
    it('should return health check', async () => {
      const response = await request(app)
        .get('/')
        .send();

      expect(response.status).toBe(200);
      expect(response.body.status).toBe(true);
      expect(response.body.message).toBe('Security API is running');
    });
  });
});

