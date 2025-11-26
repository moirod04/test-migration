import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface TmpUsuariosCambiosMailsAttributes {
	id: number;
	username: string;
	nombre?: string;
	apellido?: string;
	email?: string;
	domain?: string;
}

export type TmpUsuariosCambiosMailsPk = 'id';
export type TmpUsuariosCambiosMailsId = TmpUsuariosCambiosMails[TmpUsuariosCambiosMailsPk];
export type TmpUsuariosCambiosMailsOptionalAttributes = 'id' | 'nombre' | 'apellido' | 'email' | 'domain';
export type TmpUsuariosCambiosMailsCreationAttributes = Optional<
	TmpUsuariosCambiosMailsAttributes,
	TmpUsuariosCambiosMailsOptionalAttributes
>;

export class TmpUsuariosCambiosMails
	extends Model<TmpUsuariosCambiosMailsAttributes, TmpUsuariosCambiosMailsCreationAttributes>
	implements TmpUsuariosCambiosMailsAttributes
{
	declare id: number;
	declare username: string;
	declare nombre?: string;
	declare apellido?: string;
	declare email?: string;
	declare domain?: string;

	static initModel(sequelize: Sequelize.Sequelize): typeof TmpUsuariosCambiosMails {
		return TmpUsuariosCambiosMails.init(
			{
				id: {
					autoIncrement: true,
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
				username: {
					type: DataTypes.STRING(50),
					allowNull: false,
				},
				nombre: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
				apellido: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
				email: {
					type: DataTypes.STRING(100),
					allowNull: true,
				},
				domain: {
					type: DataTypes.STRING(50),
					allowNull: true,
				},
			},
			{
				sequelize,
				tableName: 'tmp_usuarios_cambios_mails',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_tmpusuario_porcambiodemail',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
