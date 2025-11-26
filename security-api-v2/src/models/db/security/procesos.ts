import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Roles, RolesId } from './roles';

export interface ProcesosAttributes {
	id: number;
	nombre: string;
	descripcion: string;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
	oldId?: number;
	sgsProcessId?: number;
}

export type ProcesosPk = 'id';
export type ProcesosId = Procesos[ProcesosPk];
export type ProcesosOptionalAttributes =
	| 'id'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated'
	| 'oldId'
	| 'sgsProcessId';
export type ProcesosCreationAttributes = Optional<ProcesosAttributes, ProcesosOptionalAttributes>;

export class Procesos extends Model<ProcesosAttributes, ProcesosCreationAttributes> implements ProcesosAttributes {
	declare id: number;
	declare nombre: string;
	declare descripcion: string;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;
	declare oldId?: number;
	declare sgsProcessId?: number;

	// Procesos hasMany Roles via idAplicacion
	roles!: Roles[];
	getRoles!: Sequelize.HasManyGetAssociationsMixin<Roles>;
	setRoles!: Sequelize.HasManySetAssociationsMixin<Roles, RolesId>;
	addRole!: Sequelize.HasManyAddAssociationMixin<Roles, RolesId>;
	addRoles!: Sequelize.HasManyAddAssociationsMixin<Roles, RolesId>;
	createRole!: Sequelize.HasManyCreateAssociationMixin<Roles>;
	removeRole!: Sequelize.HasManyRemoveAssociationMixin<Roles, RolesId>;
	removeRoles!: Sequelize.HasManyRemoveAssociationsMixin<Roles, RolesId>;
	hasRole!: Sequelize.HasManyHasAssociationMixin<Roles, RolesId>;
	hasRoles!: Sequelize.HasManyHasAssociationsMixin<Roles, RolesId>;
	countRoles!: Sequelize.HasManyCountAssociationsMixin;

	static initModel(sequelize: Sequelize.Sequelize): typeof Procesos {
		return Procesos.init(
			{
				id: {
					autoIncrement: true,
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				nombre: {
					type: DataTypes.STRING(100),
					allowNull: false,
				},
				descripcion: {
					type: DataTypes.STRING(100),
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
				oldId: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'old_id',
				},
				sgsProcessId: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'sgs_process_id',
				},
			},
			{
				sequelize,
				tableName: 'procesos',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_aplicaciones',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
