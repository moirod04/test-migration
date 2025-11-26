import * as swaggerJSDoc from 'swagger-jsdoc';
import { OAS3Definition, OAS3Options } from 'swagger-jsdoc';

const swaggerDefinition: OAS3Definition = {
  openapi: '3.0.3',
  info: {
    title: 'Security API Documentation',
    description: 'Documentacion de Security de SGS',
    version: '1.0.0',
  },
  servers: [
    {
      url: 'http://localhost:7071',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      user: {
        type: 'object',
        required: ['id', 'email'],
        properties: {
          id: {
            type: 'string',
          },
          email: {
            type: 'string',
          },
          name: {
            type: 'string',
          },
        },
      },
    },
  },
};

const swaggerOptions: OAS3Options = {
  swaggerDefinition,
  apis: ['./modules/docs/*.yaml', './modules/docs/*/*.yaml'],
};

export /*bundle*/ const openApi = swaggerJSDoc(swaggerOptions);
