import { DataModel } from 'security-api/db';
import { getUserById } from './get-user-by-id';
export interface IUserInfo {
	token?: string;
	userId?: number;
}

export const userInfo = async (params: IUserInfo) => {
	try {
		const isTokenValid = await DataModel.models.UsuariosAccessTokens.findAll({
			where: {
				access_token: params.token,
			},
			raw: true,
		});
		const userId = isTokenValid[0].idUsuario;
		if (!isTokenValid?.length) throw 'TOKEN_NOT_VALID';

		const { data } = await getUserById({ userId, activo: true })

		return { status: true, data };
	} catch (error) {
		return { status: false, error };
	}
};
