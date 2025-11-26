import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface ChangelogAttributes {
	changeNumber: number;
	deltaSet: string;
	startDt: Date;
	completeDt?: Date;
	appliedBy: string;
	description: string;
}

export type ChangelogPk = 'changeNumber' | 'deltaSet';
export type ChangelogId = Changelog[ChangelogPk];
export type ChangelogOptionalAttributes = 'completeDt';
export type ChangelogCreationAttributes = Optional<ChangelogAttributes, ChangelogOptionalAttributes>;

export class Changelog extends Model<ChangelogAttributes, ChangelogCreationAttributes> implements ChangelogAttributes {
	declare changeNumber: number;
	declare deltaSet: string;
	declare startDt: Date;
	declare completeDt?: Date;
	declare appliedBy: string;
	declare description: string;

	static initModel(sequelize: Sequelize.Sequelize): typeof Changelog {
		return Changelog.init(
			{
				changeNumber: {
					type: DataTypes.INTEGER,
					allowNull: false,
					primaryKey: true,
					field: 'change_number',
				},
				deltaSet: {
					type: DataTypes.STRING(10),
					allowNull: false,
					primaryKey: true,
					field: 'delta_set',
				},
				startDt: {
					type: DataTypes.DATE,
					allowNull: false,
					field: 'start_dt',
				},
				completeDt: {
					type: DataTypes.DATE,
					allowNull: true,
					field: 'complete_dt',
				},
				appliedBy: {
					type: DataTypes.STRING(100),
					allowNull: false,
					field: 'applied_by',
				},
				description: {
					type: DataTypes.STRING(500),
					allowNull: false,
				},
			},
			{
				sequelize,
				tableName: 'changelog',
				schema: 'dbo',
				timestamps: false,
				indexes: [
					{
						name: 'pk_changelog',
						unique: true,
						fields: [{ name: 'change_number' }, { name: 'delta_set' }],
					},
				],
			}
		);
	}
}
