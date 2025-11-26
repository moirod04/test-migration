import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Usuarios, UsuariosId } from './usuarios';

export interface UsuariosAccessTokensAttributes {
	idUsuario?: number;
	accessToken?: string;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
	id?: number;
}

export type UsuariosAccessTokensPk = 'id';
export type UsuariosAccessTokensId = UsuariosAccessTokens[UsuariosAccessTokensPk];
export type UsuariosAccessTokensOptionalAttributes =
	| 'idUsuario'
	| 'accessToken'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated'
	| 'id';
export type UsuariosAccessTokensCreationAttributes = Optional<
	UsuariosAccessTokensAttributes,
	UsuariosAccessTokensOptionalAttributes
>;

export class UsuariosAccessTokens
	extends Model<UsuariosAccessTokensAttributes, UsuariosAccessTokensCreationAttributes>
	implements UsuariosAccessTokensAttributes
{
	declare idUsuario?: number;
	declare accessToken?: string;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;
	declare id?: number;

	// UsuariosAccessTokens belongsTo Usuarios via idUsuario
	idUsuarioUsuario!: Usuarios;
	getIdUsuarioUsuario!: Sequelize.BelongsToGetAssociationMixin<Usuarios>;
	setIdUsuarioUsuario!: Sequelize.BelongsToSetAssociationMixin<Usuarios, UsuariosId>;
	createIdUsuarioUsuario!: Sequelize.BelongsToCreateAssociationMixin<Usuarios>;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariosAccessTokens {
		return UsuariosAccessTokens.init(
			{
				idUsuario: {
					type: DataTypes.INTEGER,
					allowNull: true,
					references: {
						model: 'usuarios',
						key: 'id',
					},
					field: 'id_usuario',
				},
				accessToken: {
					type: DataTypes.TEXT,
					allowNull: true,
					field: 'access_token',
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
					field: 'time_created',
				},
				timeUpdated: {
					type: DataTypes.DATE,
					allowNull: true,
					field: 'time_updated',
				},
				id: {
					type: DataTypes.INTEGER,
					allowNull: true,
					primaryKey: true,
				},
			},
			{
				sequelize,
				tableName: 'usuarios_access_tokens',
				schema: 'dbo',
				timestamps: false,
			}
		);
	}
}
