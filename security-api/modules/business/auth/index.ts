import {forgotPassword, IForgotPasswordParams, testMail} from "./methods/forgot-password";
import {ILoginParams, Login} from "./methods/login";
import {IResetPasswordParams, resetPassword} from "./methods/reset-password";
import {IValidateToken, validateResetToken} from "./methods/validate-reset-token";
import {IUserInfo, userInfo} from "./methods/user-info";
import {IVerifyToken, verifyToken} from "./methods/verify-token";
import {getUserById} from "./methods/get-user-by-id";

export /*bundle*/ class AuthEngine {
	static login = (params: ILoginParams) => {
		return Login.execute(params);
	};

	static forgotPassword = (params: IForgotPasswordParams) => {
		return forgotPassword(params);
	};

	static resetPassword = (params: IResetPasswordParams) => {
		return resetPassword(params);
	};

	static validateResetToken = (params: IValidateToken) => {
		return validateResetToken(params);
	};

	static userInfo = (params: IUserInfo) => {
		return userInfo(params);
	};

	static verifyToken = (params: IVerifyToken) => {
		return verifyToken(params);
	};

	static userById = (params: {userId: number; activo: boolean}) => {
		return getUserById(params);
	};

	static testMail = (params: IForgotPasswordParams) => {
		return testMail();
	};
}
