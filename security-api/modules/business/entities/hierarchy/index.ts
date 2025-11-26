import {DataModel} from "security-api/db";
import {actions} from "@bgroup/data-model/db";
class Hierarchy {
	#model;
	constructor() {
		this.#model = DataModel.models["EmpresasJerarquias"];
	}

	async list(params: any) {
		try {
			const response = await actions.list(this.#model, params, "/company-hierarchy/list");
			if (!response.status) throw response.error;

			return response;
		} catch (exc) {
			console.error("Error Company Hierarchy list: ", exc);
			return {status: false, error: exc};
		}
	}
}

export /*bundle*/ const HierarchyManager = new Hierarchy();
