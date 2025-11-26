import { Usuarios, UsuariosAccessTokens, UsuariosRoles, UsuariosJerarquias } from '../models';
import { Op } from 'sequelize';
import type { UsuariosAttributes, UsuariosCreationAttributes } from '../models/init-models';

/**
 * User repository for database operations
 */
export class UserRepository {
  /**
   * Find user by username
   */
  async findByUsername(username: string, includeInactive = false) {
    const where: Record<string, unknown> = { username };
    if (!includeInactive) {
      where.activo = true;
    }

    return Usuarios.findOne({
      where,
      attributes: { exclude: ['password', 'token'] }
    });
  }

  /**
   * Find user by ID
   */
  async findById(userId: number, includeInactive = false) {
    const where: Record<string, unknown> = { id: userId };
    if (!includeInactive) {
      where.activo = true;
    }

    return Usuarios.findOne({ where });
  }

  /**
   * Find user by username and password (for login)
   */
  async findByUsernameAndPassword(username: string, password: string) {
    return Usuarios.findOne({
      where: {
        username,
        password,
        activo: true
      }
    });
  }

  /**
   * Find user by email
   */
  async findByEmail(email: string) {
    return Usuarios.findOne({
      where: { email }
    });
  }

  /**
   * Find user by reset token
   */
  async findByResetToken(token: string) {
    return Usuarios.findOne({
      where: { token }
    });
  }

  /**
   * Update user password
   */
  async updatePassword(userId: number, password: string) {
    return Usuarios.update(
      { password },
      { where: { id: userId } }
    );
  }

  /**
   * Update user reset token
   */
  async updateResetToken(email: string, token: string | null) {
    return Usuarios.update(
      { token },
      { where: { email } }
    );
  }

  /**
   * Clear reset token after password reset
   */
  async clearResetToken(token: string) {
    return Usuarios.update(
      { password: Op.col('password'), token: null },
      { where: { token } }
    );
  }

  /**
   * Create access token record
   */
  async createAccessToken(userId: number, token: string) {
    return UsuariosAccessTokens.create({
      idUsuario: userId,
      accessToken: token
    });
  }

  /**
   * Find access token
   */
  async findAccessToken(token: string) {
    return UsuariosAccessTokens.findOne({
      where: { accessToken: token }
    });
  }

  /**
   * Find user with relations (roles, hierarchy)
   */
  async findByIdWithRelations(userId: number, includeInactive = false) {
    const { Roles: RolesModel, Jerarquias: JerarquiasModel } = await import('../models');
    
    const where: Record<string, unknown> = { id: userId };
    if (!includeInactive) {
      where.activo = true;
    }

    return Usuarios.findAll({
      attributes: ['id', 'username', 'nombre', 'apellido', 'email', 'esactivedirectory'],
      where,
      include: [
        {
          model: UsuariosRoles,
          as: 'usuariosRoles',
          attributes: ['id_rol'],
          include: [
            {
              model: RolesModel,
              as: 'idRolRole',
              attributes: ['nombre', 'id']
            }
          ]
        },
        {
          model: UsuariosJerarquias,
          as: 'usuariosJerarquia',
          attributes: ['id_jerarquia'],
          include: [
            {
              model: JerarquiasModel,
              as: 'idJerarquiaJerarquia',
              attributes: ['nombre', 'id_nivel_jerarquia', 'id']
            }
          ]
        }
      ]
    });
  }
}

