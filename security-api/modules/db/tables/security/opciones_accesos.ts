import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface OpcionesAccesosAttributes {
	id: number;
	nombre: string;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type OpcionesAccesosPk = 'id';
export type OpcionesAccesosId = OpcionesAccesos[OpcionesAccesosPk];
export type OpcionesAccesosOptionalAttributes = 'creatorUserId' | 'modifierUserId' | 'timeCreated' | 'timeUpdated';
export type OpcionesAccesosCreationAttributes = Optional<OpcionesAccesosAttributes, OpcionesAccesosOptionalAttributes>;

export class OpcionesAccesos
	extends Model<OpcionesAccesosAttributes, OpcionesAccesosCreationAttributes>
	implements OpcionesAccesosAttributes
{
	declare id: number;
	declare nombre: string;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof OpcionesAccesos {
		return OpcionesAccesos.init(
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
				tableName: 'opciones_accesos',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_opciones_accesos',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
