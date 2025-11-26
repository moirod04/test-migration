import { DataModel } from 'security-api/db';
import * as dotenv from 'dotenv';
import * as jwt from 'jsonwebtoken';
dotenv.config();

export interface IValidateToken {
	token: string;
}

const TWENTY_FOUR_HOURS = 24;

export const validateResetToken = async (params: IValidateToken) => {
	try {
		const decoded = jwt.verify(params.token, process.env.FORGOT_PASSWORD_TOKEN_SECRET);
		const currentTime = Date.now();
		const tokenTime = decoded.timestamp;
		const hoursDiff = (currentTime - tokenTime) / (1000 * 60 * 60);

		if (hoursDiff > TWENTY_FOUR_HOURS) throw 'TOKEN_EXPIRED';

		const userInstance = await DataModel.models.Usuarios.findOne({
			where: {
				token: params.token,
			},
			plain: true,
		});

		if (!userInstance) throw 'TOKEN_EXPIRED';

		return { status: true };
	} catch (error) {
		return { status: false, error };
	}
};
