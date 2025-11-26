import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Procesos, ProcesosId } from './procesos';
import type { UsuariosRoles, UsuariosRolesId } from './usuarios_roles';

export interface RolesAttributes {
	id: number;
	nombre: string;
	activo: boolean;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
	idAplicacion?: number;
}

export type RolesPk = 'id';
export type RolesId = Roles[RolesPk];
export type RolesOptionalAttributes =
	| 'id'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated'
	| 'idAplicacion';
export type RolesCreationAttributes = Optional<RolesAttributes, RolesOptionalAttributes>;

export class Roles extends Model<RolesAttributes, RolesCreationAttributes> implements RolesAttributes {
	declare id: number;
	declare nombre: string;
	declare activo: boolean;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;
	declare idAplicacion?: number;

	// Roles belongsTo Procesos via idAplicacion
	idAplicacionProceso!: Procesos;
	getIdAplicacionProceso!: Sequelize.BelongsToGetAssociationMixin<Procesos>;
	setIdAplicacionProceso!: Sequelize.BelongsToSetAssociationMixin<Procesos, ProcesosId>;
	createIdAplicacionProceso!: Sequelize.BelongsToCreateAssociationMixin<Procesos>;
	// Roles hasMany UsuariosRoles via idRol
	usuariosRoles!: UsuariosRoles[];
	getUsuariosRoles!: Sequelize.HasManyGetAssociationsMixin<UsuariosRoles>;
	setUsuariosRoles!: Sequelize.HasManySetAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	addUsuariosRole!: Sequelize.HasManyAddAssociationMixin<UsuariosRoles, UsuariosRolesId>;
	addUsuariosRoles!: Sequelize.HasManyAddAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	createUsuariosRole!: Sequelize.HasManyCreateAssociationMixin<UsuariosRoles>;
	removeUsuariosRole!: Sequelize.HasManyRemoveAssociationMixin<UsuariosRoles, UsuariosRolesId>;
	removeUsuariosRoles!: Sequelize.HasManyRemoveAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	hasUsuariosRole!: Sequelize.HasManyHasAssociationMixin<UsuariosRoles, UsuariosRolesId>;
	hasUsuariosRoles!: Sequelize.HasManyHasAssociationsMixin<UsuariosRoles, UsuariosRolesId>;
	countUsuariosRoles!: Sequelize.HasManyCountAssociationsMixin;

	static initModel(sequelize: Sequelize.Sequelize): typeof Roles {
		return Roles.init(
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
				idAplicacion: {
					type: DataTypes.INTEGER,
					allowNull: true,
					references: {
						model: 'procesos',
						key: 'id',
					},
					field: 'id_aplicacion',
				},
			},
			{
				sequelize,
				tableName: 'roles',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_roles',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
