import { DataModel } from 'security-api/db';
import { MD5 } from '@bgroup/helpers/md5';
import { jwt } from '@bgroup/helpers/jwt';

/**
 * Interface representing the parameters required for login.
 * @interface
 * @property {string} username - The email address of the user.
 * @property {string} password - The password of the user.
 */
export interface ILoginParams {
	username: string;
	password: string;
}

interface ILoginWithAD extends ILoginParams {
	domain: string;
}

/**
 * Asynchronously handles the login process.
 *
 * This function takes login parameters, encrypts the password, and attempts to find a user
 * in the database with the given credentials. If successful, it generates a JWT token,
 * creates a record of the user's access token, and returns the user's details and token.
 * If unsuccessful, it throws an error.
 *
 * @async
 * @param {ILoginParams} params - The login parameters containing the user's email and password.
 * @returns {Promise<{status: boolean, data?: {user: object, token: string}, error?: any}>}
 *          A promise that resolves to an object indicating the success status and, on success,
 *          contains the user data and token, or, on failure, contains an error.
 */

export class Login {
	static execute = async (params: ILoginParams) => {
		try {
			const encriptedPassword = MD5(params.password);
			const userRequest = await DataModel.models.Usuarios.findOne({
				attributes: { exclude: ['password', 'token'] },
				where: {
					username: params.username,
					activo: true
				},
				plain: true,
			});
			if (!userRequest) throw 'USER_DOESNT_EXISTS';

			const userInstance = userRequest.dataValues;

			if (userInstance.esactivedirectory) {
				const response = await Login.loginWithAD({ ...params, domain: userInstance.domain });
				if (!response.status) throw 'SOMETHING_WENT_WRONG';

				const token = this.generateAccessToken({ email: userInstance.email, id: userInstance.id });
				return { status: true, data: { user: userInstance, token } };
			}
			const isUserCorrect = await DataModel.models.Usuarios.findOne({
				where: {
					username: params.username,
					password: encriptedPassword,
				},
			});

			if (!userInstance || !isUserCorrect) throw 'USER_DOESNT_EXISTS';

			const token = await Login.generateAccessToken({ email: userInstance.email, id: userInstance.id });

			return { status: true, data: { user: userInstance, token } };
		} catch (error) {
			return { status: false, error };
		}
	};

	static loginWithAD = async (params: ILoginWithAD) => {
		// try {
		return { status: true };
		// was comented for a beyond service error
		// 	const { username, password, domain } = params;
		// 	const dn = `${domain}\\${username}`;

		// 	// Verificar la disponibilidad del servidor antes de intentar la conexión
		// 	return dns.lookup(process.env.AD_SERVER, err => {
		// 		if (err) {
		// 			console.error('No se puede resolver el nombre de host:', process.env.AD_SERVER);
		// 			return { status: false, error: err };
		// 		}

		// 		const ldapClient = ldap.createClient({
		// 			url: process.env.AD_SERVER,
		// 		});

		// 		return new Promise((resolve, reject) => {
		// 			ldapClient.bind(dn, password, err => {
		// 				if (err) {
		// 					console.error('Error en la autenticación LDAP:', err);
		// 					reject({ status: false, error: err });
		// 				} else {
		// 					ldapClient.unbind();
		// 					resolve({ status: true });
		// 				}
		// 			});
		// 		});
		// 	});
		// } catch (error) {
		// 	console.error('Se produjo un error:', error);
		// 	return { status: false, error };
		// }
	};

	static generateAccessToken = async (user: { email: string; id: string }) => {
		const payload = { email: user.email, id: user.id, generatedAt: Date.now() };
		const token = jwt.generate(payload, process.env.JWT_EXPIRE_TIME);
		await DataModel.models.UsuariosAccessTokens.create({
			idUsuario: user.id,
			accessToken: token,
		});
		return token;
	};
}
