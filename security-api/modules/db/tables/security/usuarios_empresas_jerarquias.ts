import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsuariosEmpresasJerarquiasAttributes {
	id?: number;
	idUsuario?: number;
	idEmpresaJerarquia?: number;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type UsuariosEmpresasJerarquiasPk = 'id';
export type UsuariosEmpresasJerarquiasId = UsuariosEmpresasJerarquias[UsuariosEmpresasJerarquiasPk];
export type UsuariosEmpresasJerarquiasOptionalAttributes =
	| 'id'
	| 'idUsuario'
	| 'idEmpresaJerarquia'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated';
export type UsuariosEmpresasJerarquiasCreationAttributes = Optional<
	UsuariosEmpresasJerarquiasAttributes,
	UsuariosEmpresasJerarquiasOptionalAttributes
>;

export class UsuariosEmpresasJerarquias
	extends Model<UsuariosEmpresasJerarquiasAttributes, UsuariosEmpresasJerarquiasCreationAttributes>
	implements UsuariosEmpresasJerarquiasAttributes
{
	declare id?: number;
	declare idUsuario?: number;
	declare idEmpresaJerarquia?: number;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariosEmpresasJerarquias {
		return UsuariosEmpresasJerarquias.init(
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
				idEmpresaJerarquia: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'id_empresa_jerarquia',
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
				tableName: 'usuarios_empresas_jerarquias',
				schema: 'dbo',
				timestamps: false,
			}
		);
	}
}
