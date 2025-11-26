import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface EmpresasJerarquiasAttributes {
	idEmpresa?: number;
	idJerarquia?: number;
	padre?: number;
	creatorUserId?: number;
	modifierUserId?: number;
	timeCreated?: Date;
	timeUpdated?: Date;
	id: number;
}

export type EmpresasJerarquiasPk = 'id';
export type EmpresasJerarquiasId = EmpresasJerarquias[EmpresasJerarquiasPk];
export type EmpresasJerarquiasOptionalAttributes =
	| 'idEmpresa'
	| 'idJerarquia'
	| 'padre'
	| 'creatorUserId'
	| 'modifierUserId'
	| 'timeCreated'
	| 'timeUpdated'
	| 'id';
export type EmpresasJerarquiasCreationAttributes = Optional<
	EmpresasJerarquiasAttributes,
	EmpresasJerarquiasOptionalAttributes
>;

export class EmpresasJerarquias
	extends Model<EmpresasJerarquiasAttributes, EmpresasJerarquiasCreationAttributes>
	implements EmpresasJerarquiasAttributes
{
	declare idEmpresa?: number;
	declare idJerarquia?: number;
	declare padre?: number;
	declare creatorUserId?: number;
	declare modifierUserId?: number;
	declare timeCreated?: Date;
	declare timeUpdated?: Date;
	declare id: number;

	static initModel(sequelize: Sequelize.Sequelize): typeof EmpresasJerarquias {
		return EmpresasJerarquias.init(
			{
				idEmpresa: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'id_empresa',
				},
				idJerarquia: {
					type: DataTypes.INTEGER,
					allowNull: true,
					field: 'id_jerarquia',
				},
				padre: {
					type: DataTypes.INTEGER,
					allowNull: true,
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
				id: {
					autoIncrement: true,
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
				},
			},
			{
				sequelize,
				tableName: 'empresas_jerarquias',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'PK__empresas__3213E83F4712FE3B',
						unique: true,
						fields: [{ name: 'id' }],
					},
				],
			}
		);
	}
}
