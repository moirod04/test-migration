import { initModels as securityInitModels } from './tables/security/init-models';
import * as dotenv from 'dotenv';
import { DataModel as DM } from '@bgroup/data-model/db';

dotenv.config();
interface IOptions {
  encrypt?: boolean;
  trustServerCertificate?: boolean;
  useUTC?: boolean;
  instanceName?: string;
}
const { DB_HOST, DB_USER, DB_PASS, DB_TIMEZONE, DB_DIALECT, SECURITY_DB_NAME, DB_INSTANCE } = process.env;

const options: IOptions = {
  encrypt: false,
  trustServerCertificate: true,
  useUTC: false,
};

if (DB_INSTANCE) options.instanceName = DB_INSTANCE;

const config = {
  name: SECURITY_DB_NAME,
  user: DB_USER,
  password: DB_PASS,
  host: DB_HOST,
  timeZone: DB_TIMEZONE,
  dialect: DB_DIALECT,
  dialectOptions: {
    options,
  },
  pool: {
    max: 20,
    min: 1,
    acquire: 30000,
    idle: 10000,
    evict: 1000, // limpiar conexiones viejas periódicamente
  },
  initModels: securityInitModels,
};

export /*bundle*/ const DataModel = DM.get(config);

// the following relations is bc the relations between two dbs are imposible, so we make that relaction mannually when the db script is executed

// Workflow script: sequelize-auto -h 35.186.186.37 -d workflow -u bg_root -x BalearesGroup.root -p 1433 --dialect mssql -o "./" --cm p --cp c -l ts
// Security script: sequelize-auto -h 35.186.186.37 -d seguridad -u bg_root -x BalearesGroup.root -p 1433 --dialect mssql -o "./" --cm p --cp c -l ts -t

// InstancesComments.belongsTo(Users, { as: "user", foreignKey: "userId" });
// InstancesHistorical.belongsTo(Users, { as: "user", foreignKey: "userId" });
// Instances.belongsTo(Users, { as: "creatorUser", foreignKey: "creatorUserId" });
