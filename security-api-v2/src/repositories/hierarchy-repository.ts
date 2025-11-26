import { EmpresasJerarquias, UsuariosJerarquias, Jerarquias } from '../models';

/**
 * Hierarchy repository for database operations
 */
export class HierarchyRepository {
  /**
   * List company hierarchies with pagination and filters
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

    return EmpresasJerarquias.findAndCountAll(queryOptions);
  }

  /**
   * Find hierarchies by IDs
   */
  async findByIds(hierarchyIds: number[]) {
    return EmpresasJerarquias.findAll({
      where: { idJerarquia: hierarchyIds },
      raw: true
    });
  }

  /**
   * Find user hierarchies by hierarchy IDs
   */
  async findUserHierarchiesByHierarchyIds(hierarchyIds: number[]) {
    return UsuariosJerarquias.findAll({
      where: { idJerarquia: hierarchyIds },
      raw: true
    });
  }

  /**
   * Find user hierarchies by user ID
   */
  async findUserHierarchiesByUserId(userId: number) {
    return UsuariosJerarquias.findAll({
      where: { idUsuario: userId },
      raw: true
    });
  }
}

