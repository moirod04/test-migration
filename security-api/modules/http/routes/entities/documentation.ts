import { Application } from 'express';
import { openApi } from 'security-api/openapi';
import * as swaggerUi from 'swagger-ui-express';

export class Documentation {
	static setup(app: Application) {
		app.use('/documentation', swaggerUi.serve, swaggerUi.setup(openApi));
	}
}
