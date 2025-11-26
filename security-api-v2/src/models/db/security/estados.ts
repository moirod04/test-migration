import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface EstadosAttributes {
	id: number;
	idAplicacion: number;
	nombre: string;
	descripcion: string;
	activo: boolean;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type EstadosPk = 'id';
export type EstadosId = Estados[EstadosPk];
export type EstadosOptionalAttributes = 'id' | 'creatorUserId' | 'modifierUserId' | 'timeCreated' | 'timeUpdated';
export type EstadosCreationAttributes = Optional<EstadosAttributes, EstadosOptionalAttributes>;

export class Estados extends Model<EstadosAttributes, EstadosCreationAttributes> implements EstadosAttributes {
	declare id: number;
	declare idAplicacion: number;
	declare nombre: string;
	declare descripcion: string;
	declare activo: boolean;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof Estados {
		return Estados.init(
			{
				id: {
					autoIncrement: true,
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				idAplicacion: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_aplicacion',
				},
				nombre: {
					type: DataTypes.STRING(100),
					allowNull: false,
				},
				descripcion: {
					type: DataTypes.STRING(100),
					allowNull: false,
				},
				activo: {
					type: DataTypes.BOOLEAN,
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
				tableName: 'estados',
				schema: 'dbo',
				hasTrigger: true,
				timestamps: false,
				indexes: [
					{
						name: 'pk_estados',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
