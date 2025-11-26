import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('7071'),
  
  // Database
  DB_HOST: z.string().min(1),
  DB_USER: z.string().min(1),
  DB_PASS: z.string().min(1),
  DB_DIALECT: z.string().default('mssql'),
  SECURITY_DB_NAME: z.string().min(1),
  DB_TIMEZONE: z.string().default('-05:00'),
  DB_INSTANCE: z.string().optional(),
  
  // JWT
  JWT_SECRET: z.string().min(1),
  JWT_EXPIRE_TIME: z.string().default('24h'),
  FORGOT_PASSWORD_TOKEN_SECRET: z.string().min(1),
  
  // External APIs
  WORKFLOW_SERVER_URL: z.string().url().optional(),
  API_EMAIL_URL: z.string().url().optional(),
  API_EMAIL_TOKEN: z.string().optional(),
  
  // Frontend
  CHANGE_PASSWORD_URL: z.string().url().optional(),
  
  // Cache
  NODE_CACHE_TIME: z.string().default('3600'),
  
  // CORS
  CORS_ORIGIN: z.string().default('http://localhost:3000')
});

export type EnvConfig = z.infer<typeof envSchema>;

let env: EnvConfig;

try {
  env = envSchema.parse(process.env);
} catch (error) {
  if (error instanceof z.ZodError) {
    console.error('❌ Invalid environment variables:');
    error.errors.forEach((err) => {
      console.error(`  - ${err.path.join('.')}: ${err.message}`);
    });
    process.exit(1);
  }
  throw error;
}

export { env };

