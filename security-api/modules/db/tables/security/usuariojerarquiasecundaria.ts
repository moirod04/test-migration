import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsuariojerarquiasecundariaAttributes {
	id: number;
	idUsuario: number;
	idJerarquia: number;
	trial757?: string;
	trial376?: string;
	trial222?: string;
}

export type UsuariojerarquiasecundariaPk = 'id';
export type UsuariojerarquiasecundariaId = Usuariojerarquiasecundaria[UsuariojerarquiasecundariaPk];
export type UsuariojerarquiasecundariaOptionalAttributes = 'id' | 'trial757' | 'trial376' | 'trial222';
export type UsuariojerarquiasecundariaCreationAttributes = Optional<
	UsuariojerarquiasecundariaAttributes,
	UsuariojerarquiasecundariaOptionalAttributes
>;

export class Usuariojerarquiasecundaria
	extends Model<UsuariojerarquiasecundariaAttributes, UsuariojerarquiasecundariaCreationAttributes>
	implements UsuariojerarquiasecundariaAttributes
{
	declare id: number;
	declare idUsuario: number;
	declare idJerarquia: number;
	declare trial757?: string;
	declare trial376?: string;
	declare trial222?: string;

	static initModel(sequelize: Sequelize.Sequelize): typeof Usuariojerarquiasecundaria {
		return Usuariojerarquiasecundaria.init(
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
				idJerarquia: {
					type: DataTypes.INTEGER,
					allowNull: false,
					field: 'id_jerarquia',
				},
				trial757: {
					type: DataTypes.CHAR(1),
					allowNull: true,
				},
				trial376: {
					type: DataTypes.CHAR(1),
					allowNull: true,
					field: 'TRIAL376',
				},
				trial222: {
					type: DataTypes.CHAR(1),
					allowNull: true,
					field: 'TRIAL222',
				},
			},
			{
				sequelize,
				tableName: 'usuariojerarquiasecundaria',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'fk_usuariojerarquiasecundaria_jerarquia',
						fields: [{ name: 'id_jerarquia' }],
					},
					{
						name: 'fk_usuariojerarquiasecundaria_usuario',
						fields: [{ name: 'id_usuario' }],
					},
					{
						name: 'pk_usuariojerarquiasecundaria',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
