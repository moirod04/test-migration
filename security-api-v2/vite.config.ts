import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    outDir: 'dist',
    target: 'node18',
    lib: {
      entry: resolve(__dirname, 'src/server.ts'),
      formats: ['es'],
      fileName: 'server'
    },
    rollupOptions: {
      external: [
        'express',
        'jsonwebtoken',
        'sequelize',
        'tedious',
        'dotenv',
        'node-cache',
        'swagger-jsdoc',
        'swagger-ui-express',
        'bcrypt',
        'zod',
        'cors',
        'helmet',
        'express-rate-limit',
        'winston'
      ]
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@config': resolve(__dirname, './src/config'),
      '@controllers': resolve(__dirname, './src/controllers'),
      '@services': resolve(__dirname, './src/services'),
      '@repositories': resolve(__dirname, './src/repositories'),
      '@models': resolve(__dirname, './src/models'),
      '@middleware': resolve(__dirname, './src/middleware'),
      '@routes': resolve(__dirname, './src/routes'),
      '@types': resolve(__dirname, './src/types'),
      '@utils': resolve(__dirname, './src/utils'),
      '@validators': resolve(__dirname, './src/validators')
    }
  }
});

