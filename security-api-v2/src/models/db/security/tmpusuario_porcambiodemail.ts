import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface TmpusuarioPorcambiodemailAttributes {
	id: number;
	username: string;
	nombre?: string;
	apellido?: string;
	email?: string;
	domain?: string;
	trial751?: string;
	trial353?: string;
	trial186?: string;
}

export type TmpusuarioPorcambiodemailPk = 'id';
export type TmpusuarioPorcambiodemailId = TmpusuarioPorcambiodemail[TmpusuarioPorcambiodemailPk];
export type TmpusuarioPorcambiodemailOptionalAttributes =
	| 'id'
	| 'nombre'
	| 'apellido'
	| 'email'
	| 'domain'
	| 'trial751'
	| 'trial353'
	| 'trial186';
export type TmpusuarioPorcambiodemailCreationAttributes = Optional<
	TmpusuarioPorcambiodemailAttributes,
	TmpusuarioPorcambiodemailOptionalAttributes
>;

export class TmpusuarioPorcambiodemail
	extends Model<TmpusuarioPorcambiodemailAttributes, TmpusuarioPorcambiodemailCreationAttributes>
	implements TmpusuarioPorcambiodemailAttributes
{
	declare id: number;
	declare username: string;
	declare nombre?: string;
	declare apellido?: string;
	declare email?: string;
	declare domain?: string;
	declare trial751?: string;
	declare trial353?: string;
	declare trial186?: string;

	static initModel(sequelize: Sequelize.Sequelize): typeof TmpusuarioPorcambiodemail {
		return TmpusuarioPorcambiodemail.init(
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
				trial751: {
					type: DataTypes.CHAR(1),
					allowNull: true,
				},
				trial353: {
					type: DataTypes.CHAR(1),
					allowNull: true,
					field: 'TRIAL353',
				},
				trial186: {
					type: DataTypes.CHAR(1),
					allowNull: true,
					field: 'TRIAL186',
				},
			},
			{
				sequelize,
				tableName: 'tmpusuario_porcambiodemail',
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
