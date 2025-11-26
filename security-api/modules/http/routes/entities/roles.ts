import { Application, Request, Response } from "express";
import { Response as ResponseAPI } from "@bgroup/helpers/response";
import { RolesManager } from "security-api/roles-manager";
import { UsersRolesManager } from "security-api/users-roles-manager";
import { AuthEngine } from "security-api/auth-engine";
import { cache } from "security-api/cache";
const { NODE_CACHE_TIME } = process.env;
export class Roles {
	static async getDerivationUsers(req: Request, res: Response) {
		try {
			const token = req.headers["authorization"] && req.headers["authorization"].split(" ")[1];
			if (!token) return res.status(401).json({ message: "TOKEN_NOT_PROVIDED" });

			const cacheData = await cache.get(`derivation_users_${req.params.processId}_${token}`);
			if (cacheData) {
				return res.status(200).json(cacheData);
			}

			let responseMyInfo;
			const cacheMyInfo = await cache.get(token);
			if (cacheMyInfo) responseMyInfo = cacheMyInfo;
			else {
				responseMyInfo = await AuthEngine.userInfo({ token });
				if (!responseMyInfo.status) throw responseMyInfo.error;
			}
			const response = await RolesManager.getDerivationUsers({
				userInfo: responseMyInfo.data,
				processId: req.params.processId,
			});
			if (!response.status) throw response.error;

			const resp = ResponseAPI.success({ data: response.data });
			cache.set(`derivation_users_${req.params.processId}_${token}`, resp, NODE_CACHE_TIME);
			return res.json(resp);
		} catch (exc) {
			const code = exc.code ?? 500;
			const error = ResponseAPI.error({ code, message: exc });
			return res.status(code).send(error);
		}
	}

	static async getUsersRoles(req: Request, res: Response) {
		try {
			const cacheData = await cache.get(req.url);
			if (cacheData) return res.status(200).json(cacheData);
			let { start, limit, ...query } = req.query;
			const response = await UsersRolesManager.list({
				start: start ?? "",
				limit,
				where: query,
			});
			if (!response.status) throw response.error;
			const resp = ResponseAPI.success({ data: response.data });
			cache.set(req.url, resp, NODE_CACHE_TIME);
			return res.status(200).json(resp);
		} catch (exc) {
			const code = exc?.code ?? 500;
			const error = ResponseAPI.error({ code, message: exc });
			return res.status(code).send(error);
		}
	}

	static async getRoles(req: Request, res: Response) {
		try {
			const cacheData = await cache.get(req.url);
			if (cacheData) return res.status(200).json(cacheData);
			let { start, limit, ...query } = req.query;
			const response = await RolesManager.list({
				start: start ?? "",
				limit,
				where: query,
			});
			if (!response.status) throw response.error;
			const resp = ResponseAPI.success({ data: response.data });
			cache.set(req.url, resp, NODE_CACHE_TIME);
			return res.status(200).json(resp);
		} catch (exc) {
			console.error("errp", exc);
			const code = exc?.code ?? 500;
			const error = ResponseAPI.error({ code, message: exc });
			return res.status(code).send(error);
		}
	}

	static setup(app: Application) {
		app.get("/derivation-users/:processId", Roles.getDerivationUsers);
		app.get("/users-roles", Roles.getUsersRoles);
		app.get("/roles", Roles.getRoles);
	}
}
