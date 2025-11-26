import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsuariosJerarquiasSecundariaAttributes {
	id: number;
	idUsuario: number;
	idJerarquia: number;
}

export type UsuariosJerarquiasSecundariaPk = 'id';
export type UsuariosJerarquiasSecundariaId = UsuariosJerarquiasSecundaria[UsuariosJerarquiasSecundariaPk];
export type UsuariosJerarquiasSecundariaOptionalAttributes = 'id';
export type UsuariosJerarquiasSecundariaCreationAttributes = Optional<
	UsuariosJerarquiasSecundariaAttributes,
	UsuariosJerarquiasSecundariaOptionalAttributes
>;

export class UsuariosJerarquiasSecundaria
	extends Model<UsuariosJerarquiasSecundariaAttributes, UsuariosJerarquiasSecundariaCreationAttributes>
	implements UsuariosJerarquiasSecundariaAttributes
{
	declare id: number;
	declare idUsuario: number;
	declare idJerarquia: number;

	static initModel(sequelize: Sequelize.Sequelize): typeof UsuariosJerarquiasSecundaria {
		return UsuariosJerarquiasSecundaria.init(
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
			},
			{
				sequelize,
				tableName: 'usuarios_jerarquias_secundaria',
				schema: 'dbo',
				timestamps: false,
				indexes: [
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
