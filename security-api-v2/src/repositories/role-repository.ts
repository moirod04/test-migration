import { Roles, UsuariosRoles } from '../models';
import type { RolesAttributes } from '../models/init-models';

/**
 * Role repository for database operations
 */
export class RoleRepository {
  /**
   * List roles with pagination and filters
   */
  async list(params: {
    start?: number | string;
    limit?: number;
    where?: Record<string, unknown>;
  }) {
    const { start = 0, limit, where = {} } = params;
    const offset = typeof start === 'string' ? parseInt(start, 10) : start;

    const queryOptions: {
      where?: Record<string, unknown>;
      limit?: number;
      offset?: number;
    } = {};

    if (Object.keys(where).length > 0) {
      queryOptions.where = where;
    }

    if (limit) {
      queryOptions.limit = limit;
      queryOptions.offset = offset;
    }

    return Roles.findAndCountAll(queryOptions);
  }

  /**
   * Find role by ID
   */
  async findById(roleId: number) {
    return Roles.findByPk(roleId);
  }

  /**
   * Find users by role ID
   */
  async findUsersByRoleId(roleId: number) {
    return UsuariosRoles.findAll({
      where: { idRol: roleId },
      raw: true
    });
  }

  /**
   * Find roles by user ID with process information
   */
  async findRolesByUserId(userId: number) {
    const { Procesos: ProcesosModel } = await import('../models');
    
    return Roles.findAll({
      attributes: ['id', 'id_aplicacion', 'nombre'],
      include: [
        {
          model: UsuariosRoles,
          as: 'usuariosRoles',
          where: {
            idUsuario: userId
          }
        },
        {
          model: ProcesosModel,
          as: 'idAplicacionProceso',
          attributes: ['descripcion', 'id', 'sgsProcessId']
        }
      ]
    });
  }
}

