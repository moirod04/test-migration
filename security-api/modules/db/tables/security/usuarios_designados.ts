import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsuariosDesignadosAttributes {
	id: number;
	idUsuario: number;
	idUsuariodesignado: number;
	fechavencimiento: Date;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
}

export type UsuariosDesignadosPk = 'id';
export type UsuariosDesignadosId = UsuariosDesignados[UsuariosDesignadosPk];
export type UsuariosDesignadosOptionalAttributes =
	| 'id'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated';
export type UsuariosDesignadosCreationAttributes = Optional<
	UsuariosDesignadosAttributes,
	UsuariosDesignadosOptionalAttributes
>;

export class UsuariosDesignados
	extends Model<UsuariosDesignadosAttributes, UsuariosDesignadosCreationAttributes>
	implements UsuariosDesignadosAttributes
{
	declare id: number;
	declare idUsuario: number;
	declare idUsuariodesignado: number;
	declare fechavencimiento: Date;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariosDesignados {
		return UsuariosDesignados.init(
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
					field: 'id_usuario',
				},
				idUsuariodesignado: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_usuariodesignado',
				},
				fechavencimiento: {
					type: DataTypes.DATE,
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
				tableName: 'usuarios_designados',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_usuarios_designados',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
