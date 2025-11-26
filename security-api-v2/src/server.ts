import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { initializeDatabase } from './config/database';
import { env } from './config/env';
import { setupRoutes } from './routes';
import { errorHandler, notFoundHandler } from './middleware/error-handler';
import { swaggerSpec } from './config/swagger';
import { initJwt } from './utils/jwt';

/**
 * Create and configure Express application
 */
const createApp = (): Application => {
  const app = express();

  // Security middleware
  app.use(helmet());
  
  // CORS configuration
  app.use(cors({
    origin: env.CORS_ORIGIN.split(','),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-API-KEY']
  }));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
  });
  app.use('/api/', limiter);

  // Body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Initialize JWT
  initJwt(env.JWT_SECRET);

  // Swagger documentation
  app.use('/documentation', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // Routes
  setupRoutes(app);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

/**
 * Start server
 */
const startServer = async (): Promise<void> => {
  try {
    // Initialize database
    await initializeDatabase();

    // Create app
    const app = createApp();

    // Start server
    const port = parseInt(env.PORT, 10) || 7071;
    app.listen(port, () => {
      console.log(`🚀 Security API v2 Server started on port ${port}`);
      console.log(`📚 Documentation available at http://localhost:${port}/documentation`);
      console.log(`🌍 Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start server
startServer();

export { createApp, startServer };

