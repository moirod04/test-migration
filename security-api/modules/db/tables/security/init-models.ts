import type { Sequelize } from "sequelize";
import { Changelog as _Changelog } from "./changelog";
import type { ChangelogAttributes, ChangelogCreationAttributes } from "./changelog";
import { EmpresasJerarquias as _EmpresasJerarquias } from "./empresas_jerarquias";
import type { EmpresasJerarquiasAttributes, EmpresasJerarquiasCreationAttributes } from "./empresas_jerarquias";
import { Estados as _Estados } from "./estados";
import type { EstadosAttributes, EstadosCreationAttributes } from "./estados";
import { Jerarquias as _Jerarquias } from "./jerarquias";
import type { JerarquiasAttributes, JerarquiasCreationAttributes } from "./jerarquias";
import { NivelesJerarquias as _NivelesJerarquias } from "./niveles_jerarquias";
import type { NivelesJerarquiasAttributes, NivelesJerarquiasCreationAttributes } from "./niveles_jerarquias";
import { OpcionesAccesos as _OpcionesAccesos } from "./opciones_accesos";
import type { OpcionesAccesosAttributes, OpcionesAccesosCreationAttributes } from "./opciones_accesos";
import { Procesos as _Procesos } from "./procesos";
import type { ProcesosAttributes, ProcesosCreationAttributes } from "./procesos";
import { Recursos as _Recursos } from "./recursos";
import type { RecursosAttributes, RecursosCreationAttributes } from "./recursos";
import { Roles as _Roles } from "./roles";
import type { RolesAttributes, RolesCreationAttributes } from "./roles";
import { RolesEstadosRecursosOpciones as _RolesEstadosRecursosOpciones } from "./roles_estados_recursos_opciones";
import type { RolesEstadosRecursosOpcionesAttributes, RolesEstadosRecursosOpcionesCreationAttributes } from "./roles_estados_recursos_opciones";
import { TmpUsuariosCambiosMails as _TmpUsuariosCambiosMails } from "./tmp_usuarios_cambios_mails";
import type { TmpUsuariosCambiosMailsAttributes, TmpUsuariosCambiosMailsCreationAttributes } from "./tmp_usuarios_cambios_mails";
import { Usuarios as _Usuarios } from "./usuarios";
import type { UsuariosAttributes, UsuariosCreationAttributes } from "./usuarios";
import { UsuariosAccessTokens as _UsuariosAccessTokens } from "./usuarios_access_tokens";
import type { UsuariosAccessTokensAttributes, UsuariosAccessTokensCreationAttributes } from "./usuarios_access_tokens";
import { UsuariosDesignados as _UsuariosDesignados } from "./usuarios_designados";
import type { UsuariosDesignadosAttributes, UsuariosDesignadosCreationAttributes } from "./usuarios_designados";
import { UsuariosEmpresasJerarquias as _UsuariosEmpresasJerarquias } from "./usuarios_empresas_jerarquias";
import type { UsuariosEmpresasJerarquiasAttributes, UsuariosEmpresasJerarquiasCreationAttributes } from "./usuarios_empresas_jerarquias";
import { UsuariosJerarquias as _UsuariosJerarquias } from "./usuarios_jerarquias";
import type { UsuariosJerarquiasAttributes, UsuariosJerarquiasCreationAttributes } from "./usuarios_jerarquias";
import { UsuariosJerarquiasAntestrucKapelusz as _UsuariosJerarquiasAntestrucKapelusz } from "./usuarios_jerarquias_antestruc_kapelusz";
import type { UsuariosJerarquiasAntestrucKapeluszAttributes, UsuariosJerarquiasAntestrucKapeluszCreationAttributes } from "./usuarios_jerarquias_antestruc_kapelusz";
import { UsuariosJerarquiasSecundaria as _UsuariosJerarquiasSecundaria } from "./usuarios_jerarquias_secundaria";
import type { UsuariosJerarquiasSecundariaAttributes, UsuariosJerarquiasSecundariaCreationAttributes } from "./usuarios_jerarquias_secundaria";
import { UsuariosRoles as _UsuariosRoles } from "./usuarios_roles";
import type { UsuariosRolesAttributes, UsuariosRolesCreationAttributes } from "./usuarios_roles";

export {
  _Changelog as Changelog,
  _EmpresasJerarquias as EmpresasJerarquias,
  _Estados as Estados,
  _Jerarquias as Jerarquias,
  _NivelesJerarquias as NivelesJerarquias,
  _OpcionesAccesos as OpcionesAccesos,
  _Procesos as Procesos,
  _Recursos as Recursos,
  _Roles as Roles,
  _RolesEstadosRecursosOpciones as RolesEstadosRecursosOpciones,
  _TmpUsuariosCambiosMails as TmpUsuariosCambiosMails,
  _Usuarios as Usuarios,
  _UsuariosAccessTokens as UsuariosAccessTokens,
  _UsuariosDesignados as UsuariosDesignados,
  _UsuariosEmpresasJerarquias as UsuariosEmpresasJerarquias,
  _UsuariosJerarquias as UsuariosJerarquias,
  _UsuariosJerarquiasAntestrucKapelusz as UsuariosJerarquiasAntestrucKapelusz,
  _UsuariosJerarquiasSecundaria as UsuariosJerarquiasSecundaria,
  _UsuariosRoles as UsuariosRoles,
};

export type {
  ChangelogAttributes,
  ChangelogCreationAttributes,
  EmpresasJerarquiasAttributes,
  EmpresasJerarquiasCreationAttributes,
  EstadosAttributes,
  EstadosCreationAttributes,
  JerarquiasAttributes,
  JerarquiasCreationAttributes,
  NivelesJerarquiasAttributes,
  NivelesJerarquiasCreationAttributes,
  OpcionesAccesosAttributes,
  OpcionesAccesosCreationAttributes,
  ProcesosAttributes,
  ProcesosCreationAttributes,
  RecursosAttributes,
  RecursosCreationAttributes,
  RolesAttributes,
  RolesCreationAttributes,
  RolesEstadosRecursosOpcionesAttributes,
  RolesEstadosRecursosOpcionesCreationAttributes,
  TmpUsuariosCambiosMailsAttributes,
  TmpUsuariosCambiosMailsCreationAttributes,
  UsuariosAttributes,
  UsuariosCreationAttributes,
  UsuariosAccessTokensAttributes,
  UsuariosAccessTokensCreationAttributes,
  UsuariosDesignadosAttributes,
  UsuariosDesignadosCreationAttributes,
  UsuariosEmpresasJerarquiasAttributes,
  UsuariosEmpresasJerarquiasCreationAttributes,
  UsuariosJerarquiasAttributes,
  UsuariosJerarquiasCreationAttributes,
  UsuariosJerarquiasAntestrucKapeluszAttributes,
  UsuariosJerarquiasAntestrucKapeluszCreationAttributes,
  UsuariosJerarquiasSecundariaAttributes,
  UsuariosJerarquiasSecundariaCreationAttributes,
  UsuariosRolesAttributes,
  UsuariosRolesCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const Changelog = _Changelog.initModel(sequelize);
  const EmpresasJerarquias = _EmpresasJerarquias.initModel(sequelize);
  const Estados = _Estados.initModel(sequelize);
  const Jerarquias = _Jerarquias.initModel(sequelize);
  const NivelesJerarquias = _NivelesJerarquias.initModel(sequelize);
  const OpcionesAccesos = _OpcionesAccesos.initModel(sequelize);
  const Procesos = _Procesos.initModel(sequelize);
  const Recursos = _Recursos.initModel(sequelize);
  const Roles = _Roles.initModel(sequelize);
  const RolesEstadosRecursosOpciones = _RolesEstadosRecursosOpciones.initModel(sequelize);
  const TmpUsuariosCambiosMails = _TmpUsuariosCambiosMails.initModel(sequelize);
  const Usuarios = _Usuarios.initModel(sequelize);
  const UsuariosAccessTokens = _UsuariosAccessTokens.initModel(sequelize);
  const UsuariosDesignados = _UsuariosDesignados.initModel(sequelize);
  const UsuariosEmpresasJerarquias = _UsuariosEmpresasJerarquias.initModel(sequelize);
  const UsuariosJerarquias = _UsuariosJerarquias.initModel(sequelize);
  const UsuariosJerarquiasAntestrucKapelusz = _UsuariosJerarquiasAntestrucKapelusz.initModel(sequelize);
  const UsuariosJerarquiasSecundaria = _UsuariosJerarquiasSecundaria.initModel(sequelize);
  const UsuariosRoles = _UsuariosRoles.initModel(sequelize);

  UsuariosJerarquias.belongsTo(Jerarquias, { as: "idJerarquiaJerarquia", foreignKey: "idJerarquia"});
  Jerarquias.hasMany(UsuariosJerarquias, { as: "usuariosJerarquia", foreignKey: "idJerarquia"});
  Roles.belongsTo(Procesos, { as: "idAplicacionProceso", foreignKey: "idAplicacion"});
  Procesos.hasMany(Roles, { as: "roles", foreignKey: "idAplicacion"});
  UsuariosRoles.belongsTo(Roles, { as: "idRolRole", foreignKey: "idRol"});
  Roles.hasMany(UsuariosRoles, { as: "usuariosRoles", foreignKey: "idRol"});
  UsuariosAccessTokens.belongsTo(Usuarios, { as: "idUsuarioUsuario", foreignKey: "idUsuario"});
  Usuarios.hasMany(UsuariosAccessTokens, { as: "usuariosAccessTokens", foreignKey: "idUsuario"});
  UsuariosJerarquias.belongsTo(Usuarios, { as: "idUsuarioUsuario", foreignKey: "idUsuario"});
  Usuarios.hasMany(UsuariosJerarquias, { as: "usuariosJerarquia", foreignKey: "idUsuario"});
  UsuariosRoles.belongsTo(Usuarios, { as: "idUsuarioUsuario", foreignKey: "idUsuario"});
  Usuarios.hasMany(UsuariosRoles, { as: "usuariosRoles", foreignKey: "idUsuario"});

  return {
    Changelog: Changelog,
    EmpresasJerarquias: EmpresasJerarquias,
    Estados: Estados,
    Jerarquias: Jerarquias,
    NivelesJerarquias: NivelesJerarquias,
    OpcionesAccesos: OpcionesAccesos,
    Procesos: Procesos,
    Recursos: Recursos,
    Roles: Roles,
    RolesEstadosRecursosOpciones: RolesEstadosRecursosOpciones,
    TmpUsuariosCambiosMails: TmpUsuariosCambiosMails,
    Usuarios: Usuarios,
    UsuariosAccessTokens: UsuariosAccessTokens,
    UsuariosDesignados: UsuariosDesignados,
    UsuariosEmpresasJerarquias: UsuariosEmpresasJerarquias,
    UsuariosJerarquias: UsuariosJerarquias,
    UsuariosJerarquiasAntestrucKapelusz: UsuariosJerarquiasAntestrucKapelusz,
    UsuariosJerarquiasSecundaria: UsuariosJerarquiasSecundaria,
    UsuariosRoles: UsuariosRoles,
  };
}
