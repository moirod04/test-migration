import { DataModel } from 'security-api/db';
import { verify } from 'jsonwebtoken';
import { Api } from '@beyond-js/http-suite/api';
import { userInfo } from './user-info';

export interface IVerifyToken {
	token: string;
}

export const verifyToken = async ({ token }: IVerifyToken) => {
	try {
		const api = new Api(process.env.WORKFLOW_SERVER_URL);
		const isTokenValid = await DataModel.models.UsuariosAccessTokens.findOne({
			where: {
				access_token: token,
			},
		});
		const decodedToken = verify(token, process.env.JWT_SECRET);
		if (!isTokenValid || !decodedToken) throw 'TOKEN_NOT_VALID';

		const foundUser = await DataModel.models.Usuarios.findOne({
			where: {
				id: isTokenValid.dataValues.idUsuario,
			},
		});
		if (!foundUser) throw 'USER_NOT_FOUND';

		const response = await userInfo({ token, userId: isTokenValid.dataValues.idUsuario });
		if (!response.status) throw response.error;

		return { status: true, data: { user: response.data } };
	} catch (error) {
		console.error('VERFIFY TOKEN ERROR: ', error);
		return { status: false, error };
	}
};
