import type { Sequelize } from 'sequelize';
// Import models from local db directory
import { initModels as originalInitModels } from './db/security/init-models';

/**
 * Initialize database models
 * This function wraps the original initModels to maintain compatibility
 */
export function initModels(sequelize: Sequelize) {
  return originalInitModels(sequelize);
}

/**
 * Export model types for use throughout the application
 */
export type {
  UsuariosAttributes,
  UsuariosCreationAttributes
} from './db/security/usuarios';

export type {
  RolesAttributes,
  RolesCreationAttributes
} from './db/security/roles';

export type {
  UsuariosRolesAttributes,
  UsuariosRolesCreationAttributes
} from './db/security/usuarios_roles';

export type {
  UsuariosJerarquiasAttributes,
  UsuariosJerarquiasCreationAttributes
} from './db/security/usuarios_jerarquias';

export type {
  UsuariosAccessTokensAttributes,
  UsuariosAccessTokensCreationAttributes
} from './db/security/usuarios_access_tokens';

export type {
  JerarquiasAttributes,
  JerarquiasCreationAttributes
} from './db/security/jerarquias';

export type {
  EmpresasJerarquiasAttributes,
  EmpresasJerarquiasCreationAttributes
} from './db/security/empresas_jerarquias';

export type {
  ProcesosAttributes,
  ProcesosCreationAttributes
} from './db/security/procesos';
