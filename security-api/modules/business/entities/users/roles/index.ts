import { DataModel } from 'security-api/db';
import { actions } from '@bgroup/data-model/db';
class UsersRoles {
  #model;
  constructor() {
    this.#model = DataModel.models['UsuariosRoles'];
  }

  async list(params: any) {
    try {
      params.include = [{ model: DataModel.models['Usuarios'], as: 'idUsuarioUsuario', where: { activo: 1 } }];
      const response = await actions.list(this.#model, params, '/users-roles/list');
      if (!response.status) throw response.error;

      return response;
    } catch (exc) {
      console.error('Error Users Roles list: ', exc);
      return { status: false, error: exc };
    }
  }
}

export /*bundle*/ const UsersRolesManager = new UsersRoles();
