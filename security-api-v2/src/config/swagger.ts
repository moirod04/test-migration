import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env';

const swaggerDefinition = {
  openapi: '3.0.3',
  info: {
    title: 'Security API Documentation',
    description: 'Documentación de Security API SGS',
    version: '2.0.0',
    contact: {
      name: 'API Support',
      email: 'support@example.com'
    }
  },
  servers: [
    {
      url: `http://localhost:${env.PORT}`,
      description: 'Development server'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'User ID'
          },
          username: {
            type: 'string',
            description: 'Username'
          },
          nombre: {
            type: 'string',
            description: 'First name'
          },
          apellido: {
            type: 'string',
            description: 'Last name'
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'Email address'
          },
          esactivedirectory: {
            type: 'boolean',
            description: 'Is Active Directory user'
          }
        }
      },
      LoginRequest: {
        type: 'object',
        required: ['username', 'password'],
        properties: {
          username: {
            type: 'string',
            description: 'Username or email'
          },
          password: {
            type: 'string',
            format: 'password',
            description: 'User password'
          }
        }
      },
      LoginResponse: {
        type: 'object',
        properties: {
          status: {
            type: 'boolean'
          },
          data: {
            type: 'object',
            properties: {
              user: {
                $ref: '#/components/schemas/User'
              },
              token: {
                type: 'string',
                description: 'JWT access token'
              }
            }
          }
        }
      },
      ApiResponse: {
        type: 'object',
        properties: {
          status: {
            type: 'boolean'
          },
          data: {
            type: 'object'
          },
          error: {
            type: 'object',
            properties: {
              code: {
                type: 'integer'
              },
              message: {
                type: 'string'
              }
            }
          }
        }
      }
    }
  },
  tags: [
    {
      name: 'Authentication',
      description: 'Authentication endpoints'
    },
    {
      name: 'Roles',
      description: 'Roles management endpoints'
    },
    {
      name: 'Hierarchy',
      description: 'Hierarchy management endpoints'
    }
  ]
};

const swaggerOptions: swaggerJsdoc.Options = {
  definition: swaggerDefinition,
  apis: [
    './src/routes/*.ts',
    './src/controllers/*.ts',
    './src/docs/**/*.yaml'
  ]
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);

