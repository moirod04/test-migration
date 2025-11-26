import { DataModel } from 'security-api/db';
import { MD5 } from '@bgroup/helpers/md5';
import * as dotenv from 'dotenv';
import * as jwt from 'jsonwebtoken';
dotenv.config();

export interface IResetPasswordParams {
	token: string;
	password: string;
}

const TWENTY_FOUR_HOURS = 24;

export const resetPassword = async (params: IResetPasswordParams) => {
	try {
		if (!params) throw 'EMPTY_PARAMS';

		if (!params.token) throw 'MISSING_TOKEN_PARAMS';
		if (!params.password) throw 'MISSING_PASSWORD_PARAMS';

		const userInstance = await DataModel.models.Usuarios.findOne({
			where: {
				token: params.token,
			},
			plain: true,
		});

		if (!userInstance) throw 'TOKEN_INVALID';

		const decoded = jwt.verify(params.token, process.env.FORGOT_PASSWORD_TOKEN_SECRET);
		const currentTime = Date.now();
		const tokenTime = decoded.timestamp;
		const hoursDiff = (currentTime - tokenTime) / (1000 * 60 * 60);

		if (hoursDiff > TWENTY_FOUR_HOURS) throw 'TOKEN_EXPIRED';

		await DataModel.models.Usuarios.update(
			{
				password: MD5(params.password),
				token: null,
			},
			{
				where: { token: params.token },
			}
		);

		return { status: true };
	} catch (error) {
		return { status: false, error };
	}
};
