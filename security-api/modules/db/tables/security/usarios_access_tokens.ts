import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsariosAccessTokensAttributes {
	id?: number;
	idUsuario?: number;
	accessToken?: string;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type UsariosAccessTokensPk = 'id';
export type UsariosAccessTokensId = UsariosAccessTokens[UsariosAccessTokensPk];
export type UsariosAccessTokensOptionalAttributes =
	| 'id'
	| 'idUsuario'
	| 'accessToken'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated';
export type UsariosAccessTokensCreationAttributes = Optional<
	UsariosAccessTokensAttributes,
	UsariosAccessTokensOptionalAttributes
>;

export class UsariosAccessTokens
	extends Model<UsariosAccessTokensAttributes, UsariosAccessTokensCreationAttributes>
	implements UsariosAccessTokensAttributes
{
	declare id?: number;
	declare idUsuario?: number;
	declare accessToken?: string;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsariosAccessTokens {
		return UsariosAccessTokens.init(
			{
				id: {
					type: DataTypes.INTEGER,
					allowNull: true,
					primaryKey: true,
				},
				idUsuario: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'id_usuario',
				},
				accessToken: {
					type: DataTypes.STRING(400),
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
			},
			{
				sequelize,
				tableName: 'usarios_access_tokens',
				schema: 'dbo',
				timestamps: false,
			}
		);
	}
}
