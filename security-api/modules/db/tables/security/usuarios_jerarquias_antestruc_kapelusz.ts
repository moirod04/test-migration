import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsuariosJerarquiasAntestrucKapeluszAttributes {
	idUsuario: number;
	idJerarquia: number;
	id: number;
	idpadre?: number;
	nombrejerarquia: string;
	idniveljerarquia: number;
	idempresa?: number;
	username: string;
	nombreusuario?: string;
	apellido?: string;
}

export type UsuariosJerarquiasAntestrucKapeluszPk = 'id';
export type UsuariosJerarquiasAntestrucKapeluszId =
	UsuariosJerarquiasAntestrucKapelusz[UsuariosJerarquiasAntestrucKapeluszPk];
export type UsuariosJerarquiasAntestrucKapeluszOptionalAttributes =
	| 'idpadre'
	| 'idempresa'
	| 'nombreusuario'
	| 'apellido';
export type UsuariosJerarquiasAntestrucKapeluszCreationAttributes = Optional<
	UsuariosJerarquiasAntestrucKapeluszAttributes,
	UsuariosJerarquiasAntestrucKapeluszOptionalAttributes
>;

export class UsuariosJerarquiasAntestrucKapelusz
	extends Model<UsuariosJerarquiasAntestrucKapeluszAttributes, UsuariosJerarquiasAntestrucKapeluszCreationAttributes>
	implements UsuariosJerarquiasAntestrucKapeluszAttributes
{
	declare idUsuario: number;
	declare idJerarquia: number;
	declare id: number;
	declare idpadre?: number;
	declare nombrejerarquia: string;
	declare idniveljerarquia: number;
	declare idempresa?: number;
	declare username: string;
	declare nombreusuario?: string;
	declare apellido?: string;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariosJerarquiasAntestrucKapelusz {
		return UsuariosJerarquiasAntestrucKapelusz.init(
			{
				idUsuario: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_usuario',
				},
				idJerarquia: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_jerarquia',
				},
				id: {
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				idpadre: {
					type: DataTypes.INTEGER,
					allowNull: true,
				},
				nombrejerarquia: {
					type: DataTypes.STRING(50),
					allowNull: false,
				},
				idniveljerarquia: {
					type: DataTypes.INTEGER,
					allowNull: false,
				},
				idempresa: {
					type: DataTypes.INTEGER,
					allowNull: true,
				},
				username: {
					type: DataTypes.STRING(50),
					allowNull: false,
				},
				nombreusuario: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
				apellido: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
			},
			{
				sequelize,
				tableName: 'usuarios_jerarquias_antestruc_kapelusz',
				schema: 'dbo',
				timestamps: false,
			}
		);
	}
}
