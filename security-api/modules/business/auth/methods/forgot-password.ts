import * as dotenv from "dotenv";
import * as jwt from "jsonwebtoken";
import { DataModel } from "security-api/db";
import { Api } from '@beyond-js/http-suite/api';

dotenv.config();

const api = new Api(process.env.API_EMAIL_URL);

export interface IForgotPasswordParams {
	username: string;
}

export const forgotPassword = async (params: IForgotPasswordParams) => {
	try {
		const userExists = await DataModel.models.Usuarios.findOne({ where: { username: params.username } });
		if (!userExists) throw "USER_DOESNT_EXISTS";
		const user = userExists.get({ plain: true });

		if (user.esactivedirectory) throw "ACTIVE_DIRECTORY_USER";

		const values = { timestamp: Date.now(), email: user.email };
		const token = jwt.sign(values, process.env.FORGOT_PASSWORD_TOKEN_SECRET);
		await DataModel.models.Usuarios.update({ token }, { where: { email: user.email } });
		api.bearer(process.env.API_EMAIL_TOKEN);
		await api.post('send-email', {
			to: user.email,
			subject: "Resetea tu contraseña",
			"module": "change_password",
			variables: {
				regards: "Estimado/a",
				info: "Recientemente solicitaste el restablecimiento de la contraseña de tu cuenta para aplicaciones de Santillana. Para completar el proceso haga click en el siguiente link:",
				textColor: "#000",
				go: "Restablecer ahora",
				urlGo: `${process.env.CHANGE_PASSWORD_URL}/${token}`,
				kindRegards: "Atentamente",
				company: "Mesa de ayuda de Santillana",
				additional:
					"Si no realizaste esta solicitud, es posible que otra persona haya ingresado tu usuario por equivocación y tu cuenta todavía esté segura.",
				name: `${user.nombre} ${user.apellido}`,
			},
		});


		return { status: true, data: { email: user.email } };
	} catch (error) {
		return { status: false, error };
	}
};

export const testMail = async () => {

};
