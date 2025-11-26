import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface RecursosAttributes {
	id: number;
	idAplicacion: number;
	nombre: string;
	descripcion: string;
	independientedeestado: boolean;
	activo: boolean;
	tipo?: string;
	imagenpath?: string;
	opcionespermitidas: number;
	opcionespredeterminadas: number;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type RecursosPk = 'id';
export type RecursosId = Recursos[RecursosPk];
export type RecursosOptionalAttributes =
	| 'id'
	| 'tipo'
	| 'imagenpath'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated';
export type RecursosCreationAttributes = Optional<RecursosAttributes, RecursosOptionalAttributes>;

export class Recursos extends Model<RecursosAttributes, RecursosCreationAttributes> implements RecursosAttributes {
	declare id: number;
	declare idAplicacion: number;
	declare nombre: string;
	declare descripcion: string;
	declare independientedeestado: boolean;
	declare activo: boolean;
	declare tipo?: string;
	declare imagenpath?: string;
	declare opcionespermitidas: number;
	declare opcionespredeterminadas: number;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof Recursos {
		return Recursos.init(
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
					type: DataTypes.STRING(150),
					allowNull: false,
				},
				descripcion: {
					type: DataTypes.STRING(150),
					allowNull: false,
				},
				independientedeestado: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
				},
				activo: {
					type: DataTypes.BOOLEAN,
					allowNull: false,
				},
				tipo: {
					type: DataTypes.STRING(50),
					allowNull: true,
				},
				imagenpath: {
					type: DataTypes.STRING(50),
					allowNull: true,
				},
				opcionespermitidas: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
				opcionespredeterminadas: {
					type: DataTypes.INTEGER,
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
				tableName: 'recursos',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_recursos',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
