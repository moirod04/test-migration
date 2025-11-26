import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { UsuariosAccessTokens, UsuariosAccessTokensId } from './usuarios_access_tokens';
import type { UsuariosJerarquias, UsuariosJerarquiasId } from './usuarios_jerarquias';
import type { UsuariosRoles, UsuariosRolesId } from './usuarios_roles';

export interface UsuariosAttributes {
	id: number;
	username: string;
	activo: boolean;
	esactivedirectory: boolean;
	password?: string;
	nombre?: string;
	apellido?: string;
	email?: string;
	domain?: string;
	token?: string;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
	oldId?: number;
}

export type UsuariosPk = 'id';
export type UsuariosId = Usuarios[UsuariosPk];
export type UsuariosOptionalAttributes =
	| 'id'
	| 'password'
	| 'nombre'
	| 'apellido'
	| 'email'
	| 'domain'
	| 'token'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated'
	| 'oldId';
export type UsuariosCreationAttributes = Optional<UsuariosAttributes, UsuariosOptionalAttributes>;

export class Usuarios extends Model<UsuariosAttributes, UsuariosCreationAttributes> implements UsuariosAttributes {
	declare id: number;
	declare username: string;
	declare activo: boolean;
	declare esactivedirectory: boolean;
	declare password?: string;
	declare nombre?: string;
	declare apellido?: string;
	declare email?: string;
	declare domain?: string;
	declare token?: string;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;
	declare oldId?: number;

	// Usuarios hasMany UsuariosAccessTokens via idUsuario
	usuariosAccessTokens!: UsuariosAccessTokens[];
	getUsuariosAccessTokens!: Sequelize.HasManyGetAssociationsMixin<UsuariosAccessTokens>;
	setUsuariosAccessTokens!: Sequelize.HasManySetAssociationsMixin<UsuariosAccessTokens, UsuariosAccessTokensId>;
	addUsuariosAccessToken!: Sequelize.HasManyAddAssociationMixin<UsuariosAccessTokens, UsuariosAccessTokensId>;
	addUsuariosAccessTokens!: Sequelize.HasManyAddAssociationsMixin<UsuariosAccessTokens, UsuariosAccessTokensId>;
	createUsuariosAccessToken!: Sequelize.HasManyCreateAssociationMixin<UsuariosAccessTokens>;
	removeUsuariosAccessToken!: Sequelize.HasManyRemoveAssociationMixin<UsuariosAccessTokens, UsuariosAccessTokensId>;
	removeUsuariosAccessTokens!: Sequelize.HasManyRemoveAssociationsMixin<UsuariosAccessTokens, UsuariosAccessTokensId>;
	hasUsuariosAccessToken!: Sequelize.HasManyHasAssociationMixin<UsuariosAccessTokens, UsuariosAccessTokensId>;
	hasUsuariosAccessTokens!: Sequelize.HasManyHasAssociationsMixin<UsuariosAccessTokens, UsuariosAccessTokensId>;
	countUsuariosAccessTokens!: Sequelize.HasManyCountAssociationsMixin;
	// Usuarios hasMany UsuariosJerarquias via idUsuario
	usuariosJerarquia!: UsuariosJerarquias[];
	getUsuariosJerarquia!: Sequelize.HasManyGetAssociationsMixin<UsuariosJerarquias>;
	setUsuariosJerarquia!: Sequelize.HasManySetAssociationsMixin<UsuariosJerarquias, UsuariosJerarquiasId>;
	addUsuariosJerarquium!: Sequelize.HasManyAddAssociationMixin<UsuariosJerarquias, UsuariosJerarquiasId>;
	addUsuariosJerarquia!: Sequelize.HasManyAddAssociationsMixin<UsuariosJerarquias, UsuariosJerarquiasId>;
	createUsuariosJerarquium!: Sequelize.HasManyCreateAssociationMixin<UsuariosJerarquias>;
	removeUsuariosJerarquium!: Sequelize.HasManyRemoveAssociationMixin<UsuariosJerarquias, UsuariosJerarquiasId>;
	removeUsuariosJerarquia!: Sequelize.HasManyRemoveAssociationsMixin<UsuariosJerarquias, UsuariosJerarquiasId>;
	hasUsuariosJerarquium!: Sequelize.HasManyHasAssociationMixin<UsuariosJerarquias, UsuariosJerarquiasId>;
	hasUsuariosJerarquia!: Sequelize.HasManyHasAssociationsMixin<UsuariosJerarquias, UsuariosJerarquiasId>;
	countUsuariosJerarquia!: Sequelize.HasManyCountAssociationsMixin;
	// Usuarios hasMany UsuariosRoles via idUsuario
	usuariosRoles!: UsuariosRoles[];
	getUsuariosRoles!: Sequelize.HasManyGetAssociationsMixin<UsuariosRoles>;
	setUsuariosRoles!: Sequelize.HasManySetAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	addUsuariosRole!: Sequelize.HasManyAddAssociationMixin<UsuariosRoles, UsuariosRolesId>;
	addUsuariosRoles!: Sequelize.HasManyAddAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	createUsuariosRole!: Sequelize.HasManyCreateAssociationMixin<UsuariosRoles>;
	removeUsuariosRole!: Sequelize.HasManyRemoveAssociationMixin<UsuariosRoles, UsuariosRolesId>;
	removeUsuariosRoles!: Sequelize.HasManyRemoveAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	hasUsuariosRole!: Sequelize.HasManyHasAssociationMixin<UsuariosRoles, UsuariosRolesId>;
	hasUsuariosRoles!: Sequelize.HasManyHasAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	countUsuariosRoles!: Sequelize.HasManyCountAssociationsMixin;

	static initModel(sequelize: Sequelize.Sequelize): typeof Usuarios {
		return Usuarios.init(
			{
				id: {
					autoIncrement: true,
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				username: {
					type: DataTypes.STRING(50),
					allowNull: false,
				},
				activo: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
				},
				esactivedirectory: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
				},
				password: {
					type: DataTypes.STRING(50),
					allowNull: true,
				},
				nombre: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
				apellido: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
				email: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
				domain: {
					type: DataTypes.STRING(50),
					allowNull: true,
				},
				token: {
					type: DataTypes.STRING(255),
					allowNull: true,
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
				oldId: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'old_id',
				},
			},
			{
				sequelize,
				tableName: 'usuarios',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'PK_usuarios',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
