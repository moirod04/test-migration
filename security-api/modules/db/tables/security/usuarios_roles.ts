import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Roles, RolesId } from './roles';
import type { Usuarios, UsuariosId } from './usuarios';

export interface UsuariosRolesAttributes {
	id: number;
	idUsuario: number;
	idRol: number;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
	idEmpresaJerarquia?: number;
	idProceso?: number;
	usaJerarquia?: number;
	oldUserId?: number;
	oldRolId?: number;
}

export type UsuariosRolesPk = 'id';
export type UsuariosRolesId = UsuariosRoles[UsuariosRolesPk];
export type UsuariosRolesOptionalAttributes =
	| 'id'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated'
	| 'idEmpresaJerarquia'
	| 'idProceso'
	| 'usaJerarquia'
	| 'oldUserId'
	| 'oldRolId';
export type UsuariosRolesCreationAttributes = Optional<UsuariosRolesAttributes, UsuariosRolesOptionalAttributes>;

export class UsuariosRoles
	extends Model<UsuariosRolesAttributes, UsuariosRolesCreationAttributes>
	implements UsuariosRolesAttributes
{
	declare id: number;
	declare idUsuario: number;
	declare idRol: number;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;
	declare idEmpresaJerarquia?: number;
	declare idProceso?: number;
	declare usaJerarquia?: number;
	declare oldUserId?: number;
	declare oldRolId?: number;

	// UsuariosRoles belongsTo Roles via idRol
	idRolRole!: Roles;
	getIdRolRole!: Sequelize.BelongsToGetAssociationMixin<Roles>;
	setIdRolRole!: Sequelize.BelongsToSetAssociationMixin<Roles, RolesId>;
	createIdRolRole!: Sequelize.BelongsToCreateAssociationMixin<Roles>;
	// UsuariosRoles belongsTo Usuarios via idUsuario
	idUsuarioUsuario!: Usuarios;
	getIdUsuarioUsuario!: Sequelize.BelongsToGetAssociationMixin<Usuarios>;
	setIdUsuarioUsuario!: Sequelize.BelongsToSetAssociationMixin<Usuarios, UsuariosId>;
	createIdUsuarioUsuario!: Sequelize.BelongsToCreateAssociationMixin<Usuarios>;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariosRoles {
		return UsuariosRoles.init(
			{
				id: {
					autoIncrement: true,
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				idUsuario: {
					type: DataTypes.INTEGER,
					allowNull: false,
					references: {
						model: 'usuarios',
						key: 'id',
					},
					field: 'id_usuario',
				},
				idRol: {
					type: DataTypes.INTEGER,
					allowNull: false,
					references: {
						model: 'roles',
						key: 'id',
					},
					field: 'id_rol',
				},
				creatorUserId: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'creator_user_id',
				},
				modifierUserId: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'modifier_user_id',
				},
				timeCreated: {
					type: DataTypes.DATE,
					allowNull: true,
					defaultValue: Sequelize.Sequelize.fn('getdate'),
					field: 'time_created',
				},
				timeUpdated: {
					type: DataTypes.DATE,
					allowNull: true,
					defaultValue: Sequelize.Sequelize.fn('getdate'),
					field: 'time_updated',
				},
				idEmpresaJerarquia: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'id_empresa_jerarquia',
				},
				idProceso: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'id_proceso',
				},
				usaJerarquia: {
					type: DataTypes.TINYINT,
					allowNull: true,
					field: 'usa_jerarquia',
				},
				oldUserId: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'old_user_id',
				},
				oldRolId: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'old_rol_id',
				},
			},
			{
				sequelize,
				tableName: 'usuarios_roles',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_usuarios_roles',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
