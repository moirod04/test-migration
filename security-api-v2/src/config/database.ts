import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import { initModels } from '../models/init-models';

dotenv.config();

interface IDatabaseOptions {
  encrypt?: boolean;
  trustServerCertificate?: boolean;
  useUTC?: boolean;
  instanceName?: string;
}

const {
  DB_HOST,
  DB_USER,
  DB_PASS,
  DB_TIMEZONE,
  DB_DIALECT,
  SECURITY_DB_NAME,
  DB_INSTANCE
} = process.env;

if (!DB_HOST || !DB_USER || !DB_PASS || !SECURITY_DB_NAME || !DB_DIALECT) {
  throw new Error('Missing required database environment variables');
}

const options: IDatabaseOptions = {
  encrypt: false,
  trustServerCertificate: true,
  useUTC: false
};

if (DB_INSTANCE) {
  options.instanceName = DB_INSTANCE;
}

export const databaseConfig = {
  name: SECURITY_DB_NAME,
  user: DB_USER,
  password: DB_PASS,
  host: DB_HOST,
  timeZone: DB_TIMEZONE || '-05:00',
  dialect: DB_DIALECT as 'mssql',
  dialectOptions: {
    options
  },
  pool: {
    max: parseInt(process.env.DB_POOL_MAX || '20', 10),
    min: parseInt(process.env.DB_POOL_MIN || '1', 10),
    acquire: parseInt(process.env.DB_POOL_ACQUIRE || '30000', 10),
    idle: parseInt(process.env.DB_POOL_IDLE || '10000', 10),
    evict: parseInt(process.env.DB_POOL_EVICT || '1000', 10)
  },
  logging: process.env.NODE_ENV === 'development' ? console.log : false
};

export const sequelize = new Sequelize(
  databaseConfig.name,
  databaseConfig.user,
  databaseConfig.password,
  {
    host: databaseConfig.host,
    dialect: databaseConfig.dialect,
    dialectOptions: databaseConfig.dialectOptions,
    pool: databaseConfig.pool,
    logging: databaseConfig.logging,
    timezone: databaseConfig.timeZone
  }
);

export const initializeDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully');
    
    initModels(sequelize);
    console.log('Database models initialized');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error;
  }
};

export { sequelize as db };

