import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface NivelesJerarquiasAttributes {
	id: number;
	descripcion: string;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type NivelesJerarquiasPk = 'id';
export type NivelesJerarquiasId = NivelesJerarquias[NivelesJerarquiasPk];
export type NivelesJerarquiasOptionalAttributes = 'creatorUserId' | 'modifierUserId' | 'timeCreated' | 'timeUpdated';
export type NivelesJerarquiasCreationAttributes = Optional<
	NivelesJerarquiasAttributes,
	NivelesJerarquiasOptionalAttributes
>;

export class NivelesJerarquias
	extends Model<NivelesJerarquiasAttributes, NivelesJerarquiasCreationAttributes>
	implements NivelesJerarquiasAttributes
{
	declare id: number;
	declare descripcion: string;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof NivelesJerarquias {
		return NivelesJerarquias.init(
			{
				id: {
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				descripcion: {
					type: DataTypes.STRING(50),
					allowNull: false,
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
				tableName: 'niveles_jerarquias',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_niveles_jerarquias',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
