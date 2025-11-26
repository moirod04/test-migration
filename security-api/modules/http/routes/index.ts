import {Application, Request, Response} from "express";
import {Auth} from "./entities/auth";
import {Documentation} from "./entities/documentation";
import {Roles} from "./entities/roles";
import {Hierarchy} from "./entities/hierarchy";
export /*bundle*/ function routes(app: Application) {
	app.get("/", (req: Request, res: Response) => {
		res.send("Security Api");
	});
	Auth.setup(app);
	Documentation.setup(app);
	Roles.setup(app);
	Hierarchy.setup(app);
}
