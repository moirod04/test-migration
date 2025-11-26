import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsuariojerarquiaAntestruckapeluszAttributes {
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
	trial754?: string;
	trial366?: string;
	trial202?: string;
}

export type UsuariojerarquiaAntestruckapeluszPk = 'id';
export type UsuariojerarquiaAntestruckapeluszId =
	UsuariojerarquiaAntestruckapelusz[UsuariojerarquiaAntestruckapeluszPk];
export type UsuariojerarquiaAntestruckapeluszOptionalAttributes =
	| 'idpadre'
	| 'idempresa'
	| 'nombreusuario'
	| 'apellido'
	| 'trial754'
	| 'trial366'
	| 'trial202';
export type UsuariojerarquiaAntestruckapeluszCreationAttributes = Optional<
	UsuariojerarquiaAntestruckapeluszAttributes,
	UsuariojerarquiaAntestruckapeluszOptionalAttributes
>;

export class UsuariojerarquiaAntestruckapelusz
	extends Model<UsuariojerarquiaAntestruckapeluszAttributes, UsuariojerarquiaAntestruckapeluszCreationAttributes>
	implements UsuariojerarquiaAntestruckapeluszAttributes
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
	declare trial754?: string;
	declare trial366?: string;
	declare trial202?: string;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariojerarquiaAntestruckapelusz {
		return UsuariojerarquiaAntestruckapelusz.init(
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
				trial754: {
					type: DataTypes.CHAR(1),
					allowNull: true,
				},
				trial366: {
					type: DataTypes.CHAR(1),
					allowNull: true,
					field: 'TRIAL366',
				},
				trial202: {
					type: DataTypes.CHAR(1),
					allowNull: true,
					field: 'TRIAL202',
				},
			},
			{
				sequelize,
				tableName: 'usuariojerarquia_antestruckapelusz',
				schema: 'dbo',
				timestamps: false,
			}
		);
	}
}
