import { Application, Request, Response } from 'express';
import { Response as ResponseAPI } from '@bgroup/helpers/response';
import { AuthEngine } from 'security-api/auth-engine';
import { cache } from 'security-api/cache';

export class Auth {
  static async login(req: Request, res: Response) {
    try {
      const response = await AuthEngine.login({ username: req.body.username, password: req.body.password });
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc?.code ?? 500;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static async forgotPassword(req: Request, res: Response) {
    try {
      const response = await AuthEngine.forgotPassword({ username: req.body.username });
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc?.code ?? 500;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static async resetPassword(req: Request, res: Response) {
    try {
      const response = await AuthEngine.resetPassword({ password: req.body.password, token: req.body.token });
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc?.code ?? 500;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static async validateResetToken(req: Request, res: Response) {
    try {
      const response = await AuthEngine.validateResetToken({
        token: req.body.token,
      });
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc?.code ?? 500;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static async userInfo(req: Request, res: Response) {
    try {
      const token = req.headers['authorization'] && req.headers['authorization'].split(' ')[1];
      if (!token) return res.status(401).json({ message: 'TOKEN_NOT_PROVIDED' });

      const cacheData = await cache.get(token);
      if (cacheData) {
        return res.status(200).json(cacheData);
      }
      const response = await AuthEngine.userInfo({ token });
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      cache.set(token, resp, 3600);
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc?.code ?? 500;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static async userById(req: Request, res: Response) {
    try {
      const userId = req.params.userId;
      const cacheData = await cache.get(userId);
      if (cacheData) {
        return res.status(200).json(cacheData);
      }
      const response = await AuthEngine.userById({ userId, activo: false });
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      cache.set(userId, resp, 86400);
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc?.code ?? 500;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static async verifyToken(req: Request, res: Response) {
    try {
      const token = req?.query?.token;
      if (!token) return res.status(401).json({ message: 'TOKEN_NOT_PROVIDED' });

      const response = await AuthEngine.verifyToken({
        token: token,
      });
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc.code ?? 403;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static async testMail(req: Request, res: Response) {
    try {
      const response = await AuthEngine.testMail();
      if (!response.status) throw response.error;

      const resp = ResponseAPI.success({ data: response.data });
      return res.status(200).json(resp);
    } catch (exc) {
      const code = exc?.code ?? 500;
      const error = ResponseAPI.error({ code, message: exc });
      return res.status(code).send(error);
    }
  }

  static setup(app: Application) {
    app.post('/login', Auth.login);
    app.post('/forgot-password', Auth.forgotPassword);
    app.post('/test-mail', Auth.testMail);
    app.post('/reset-password', Auth.resetPassword);
    app.post('/check-reset-token', Auth.validateResetToken);
    app.get('/my-info', Auth.userInfo);
    app.get('/my-info/:userId', Auth.userById);
    app.get('/access-token/check/', Auth.verifyToken);
  }
}
