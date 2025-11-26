import { Application, Request, Response } from "express";
import { HierarchyManager } from "security-api/hierarchy-manager";
import { UsersHierarchyManager } from "security-api/users-hierarchy-manager";
import { Response as ResponseAPI } from "@bgroup/helpers/response";
import { cache } from "security-api/cache";
const { NODE_CACHE_TIME } = process.env;
export class Hierarchy {
	static async list(req: Request, res: Response) {
		try {
			const cacheData = await cache.get(req.url);
			if (cacheData) return res.status(200).json(cacheData);
			let { start, limit, ...query } = req.query;
			const response = await HierarchyManager.list({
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

	static async usersHierarchy(req: Request, res: Response) {
		try {
			const cacheData = await cache.get(req.url);
			if (cacheData) return res.status(200).json(cacheData);
			let { start, limit, ...query } = req.query;
			const response = await UsersHierarchyManager.list({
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

	static setup(app: Application) {
		app.get("/company-hierarchy", Hierarchy.list);
		app.get("/users-hierarchy", Hierarchy.usersHierarchy);
	}
}
