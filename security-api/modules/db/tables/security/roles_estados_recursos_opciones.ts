import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface RolesEstadosRecursosOpcionesAttributes {
	id: number;
	idRol: number;
	idEstado: number;
	idRecurso: number;
	opciones?: number;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type RolesEstadosRecursosOpcionesPk = 'id';
export type RolesEstadosRecursosOpcionesId = RolesEstadosRecursosOpciones[RolesEstadosRecursosOpcionesPk];
export type RolesEstadosRecursosOpcionesOptionalAttributes =
	| 'id'
	| 'opciones'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated';
export type RolesEstadosRecursosOpcionesCreationAttributes = Optional<
	RolesEstadosRecursosOpcionesAttributes,
	RolesEstadosRecursosOpcionesOptionalAttributes
>;

export class RolesEstadosRecursosOpciones
	extends Model<RolesEstadosRecursosOpcionesAttributes, RolesEstadosRecursosOpcionesCreationAttributes>
	implements RolesEstadosRecursosOpcionesAttributes
{
	declare id: number;
	declare idRol: number;
	declare idEstado: number;
	declare idRecurso: number;
	declare opciones?: number;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof RolesEstadosRecursosOpciones {
		return RolesEstadosRecursosOpciones.init(
			{
				id: {
					autoIncrement: true,
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				idRol: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_rol',
				},
				idEstado: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_estado',
				},
				idRecurso: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_recurso',
				},
				opciones: {
					type: DataTypes.INTEGER,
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
				tableName: 'roles_estados_recursos_opciones',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_roles_estados_recursos_opciones',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
