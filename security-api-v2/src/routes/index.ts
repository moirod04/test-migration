import { Application } from 'express';
import { authRoutes } from './auth-routes';
// Import other routes as they are created
// import { rolesRoutes } from './roles-routes';
// import { hierarchyRoutes } from './hierarchy-routes';

/**
 * Setup all routes
 */
export const setupRoutes = (app: Application): void => {
  // Health check
  app.get('/', (req, res) => {
    res.json({
      status: true,
      message: 'Security API v2 is running',
      version: '2.0.0'
    });
  });

  // API routes
  app.use('/', authRoutes);
  // app.use('/roles', rolesRoutes);
  // app.use('/hierarchy', hierarchyRoutes);
};

