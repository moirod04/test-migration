import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { UsuariosJerarquias, UsuariosJerarquiasId } from './usuarios_jerarquias';

export interface JerarquiasAttributes {
	id: number;
	nombre: string;
	idNivelJerarquia: number;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type JerarquiasPk = 'id';
export type JerarquiasId = Jerarquias[JerarquiasPk];
export type JerarquiasOptionalAttributes = 'creatorUserId' | 'modifierUserId' | 'timeCreated' | 'timeUpdated';
export type JerarquiasCreationAttributes = Optional<JerarquiasAttributes, JerarquiasOptionalAttributes>;

export class Jerarquias
	extends Model<JerarquiasAttributes, JerarquiasCreationAttributes>
	implements JerarquiasAttributes
{
	declare id: number;
	declare nombre: string;
	declare idNivelJerarquia: number;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	// Jerarquias hasMany UsuariosJerarquias via idJerarquia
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

	static initModel(sequelize: Sequelize.Sequelize): typeof Jerarquias {
		return Jerarquias.init(
			{
				id: {
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				nombre: {
					type: DataTypes.STRING(50),
					allowNull: false,
				},
				idNivelJerarquia: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_nivel_jerarquia',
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
			},
			{
				sequelize,
				tableName: 'jerarquias',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_jerarquias',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
