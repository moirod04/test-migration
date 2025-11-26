// Models are initialized in database.ts
// Import from the initialized models
import { sequelize } from '../config/database';
import { initModels } from './init-models';

// Initialize models
const models = initModels(sequelize);

// Export models for use in repositories and services
export const Usuarios = models.Usuarios;
export const Roles = models.Roles;
export const UsuariosRoles = models.UsuariosRoles;
export const UsuariosJerarquias = models.UsuariosJerarquias;
export const UsuariosAccessTokens = models.UsuariosAccessTokens;
export const Jerarquias = models.Jerarquias;
export const EmpresasJerarquias = models.EmpresasJerarquias;
export const Procesos = models.Procesos;
export const Changelog = models.Changelog;
export const Estados = models.Estados;
export const NivelesJerarquias = models.NivelesJerarquias;
export const OpcionesAccesos = models.OpcionesAccesos;
export const Recursos = models.Recursos;
export const RolesEstadosRecursosOpciones = models.RolesEstadosRecursosOpciones;
export const TmpUsuariosCambiosMails = models.TmpUsuariosCambiosMails;
export const UsuariosDesignados = models.UsuariosDesignados;
export const UsuariosEmpresasJerarquias = models.UsuariosEmpresasJerarquias;
export const UsuariosJerarquiasAntestrucKapelusz = models.UsuariosJerarquiasAntestrucKapelusz;
export const UsuariosJerarquiasSecundaria = models.UsuariosJerarquiasSecundaria;

// Export all models as a single object for backward compatibility
export const Models = models;

