import {DataModel} from "security-api/db";
import {actions} from "@bgroup/data-model/db";
import {getDerivationUsers} from "./methods/get-derivation-users";
export /*bundle*/ class RolesManager {
	static list = async (params: any) => {
		try {
			const response = await actions.list(DataModel.models["Roles"], params, "/roles/list");
			if (!response.status) throw response.error;

			return response;
		} catch (exc) {
			console.error("Error Roles list: ", exc);
			return {status: false, error: exc};
		}
	};

	static getDerivationUsers = params => {
		return getDerivationUsers(params);
	};
}
