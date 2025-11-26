import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Jerarquias, JerarquiasId } from './jerarquias';
import type { Usuarios, UsuariosId } from './usuarios';

export interface UsuariosJerarquiasAttributes {
	id: number;
	idUsuario: number;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
	idJerarquia?: number;
}

export type UsuariosJerarquiasPk = 'id';
export type UsuariosJerarquiasId = UsuariosJerarquias[UsuariosJerarquiasPk];
export type UsuariosJerarquiasOptionalAttributes =
	| 'id'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated'
	| 'idJerarquia';
export type UsuariosJerarquiasCreationAttributes = Optional<
	UsuariosJerarquiasAttributes,
	UsuariosJerarquiasOptionalAttributes
>;

export class UsuariosJerarquias
	extends Model<UsuariosJerarquiasAttributes, UsuariosJerarquiasCreationAttributes>
	implements UsuariosJerarquiasAttributes
{
	declare id: number;
	declare idUsuario: number;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;
	declare idJerarquia?: number;

	// UsuariosJerarquias belongsTo Jerarquias via idJerarquia
	idJerarquiaJerarquia!: Jerarquias;
	getIdJerarquiaJerarquia!: Sequelize.BelongsToGetAssociationMixin<Jerarquias>;
	setIdJerarquiaJerarquia!: Sequelize.BelongsToSetAssociationMixin<Jerarquias, JerarquiasId>;
	createIdJerarquiaJerarquia!: Sequelize.BelongsToCreateAssociationMixin<Jerarquias>;
	// UsuariosJerarquias belongsTo Usuarios via idUsuario
	idUsuarioUsuario!: Usuarios;
	getIdUsuarioUsuario!: Sequelize.BelongsToGetAssociationMixin<Usuarios>;
	setIdUsuarioUsuario!: Sequelize.BelongsToSetAssociationMixin<Usuarios, UsuariosId>;
	createIdUsuarioUsuario!: Sequelize.BelongsToCreateAssociationMixin<Usuarios>;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariosJerarquias {
		return UsuariosJerarquias.init(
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
				idJerarquia: {
					type: DataTypes.INTEGER,
					allowNull: true,
					references: {
						model: 'jerarquias',
						key: 'id',
					},
					field: 'id_jerarquia',
				},
			},
			{
				sequelize,
				tableName: 'usuarios_jerarquias',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_usuarios_jerarquias',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
