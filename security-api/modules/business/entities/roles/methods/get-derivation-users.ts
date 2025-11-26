import { DataModel } from 'security-api/db';
import { config } from 'dotenv';
import { Api } from '@beyond-js/http-suite/api';
config();

export const getDerivationUsers = async params => {
  const api = new Api(process.env.WORKFLOW_SERVER_URL);
  try {
    if (!params.processId) throw 'MISSING_PROCESS_ID_PARAM';
    const processId = parseInt(params.processId);
    const role = params.userInfo.processApplicant.find(record => record.processId === processId && record.rol === 'Solicitante');
    if (!role) throw 'INVALID_ROL';
    const usersRol = await DataModel.models.UsuariosRoles.findAll({ where: { idRol: role.roleId }, raw: true });

    const costCenters = await api.get(`costs-centers?idUnSgs=[${params.userInfo.businessUnits[0].id}]&limit=10000`);
    const costCentersIds = costCenters.data.entries.map(item => item.id);

    const hierarchyCostsCenters = await api.get(`hierarchy-costs-centers?idCentroCosto=[${costCentersIds}]&limit=10000`);

    const ids = hierarchyCostsCenters.data.entries.map(item => item.idJerarquia);

    const usersHierarchy = await DataModel.models.UsuariosJerarquias.findAll({
      where: { idJerarquia: ids },
      raw: true,
    });

    const usersFilter = usersRol.filter(record => {
      return usersHierarchy.find(item => item.idUsuario === record.idUsuario && item.idUsuario !== params.userInfo.userId);
    });

    const usersIds = usersFilter.map(record => record.idUsuario);

    const users = await DataModel.models.Usuarios.findAll({
      where: { id: usersIds, activo: 1 },
      raw: true,
      attributes: ['username', 'nombre', 'apellido', 'id'],
    });

    return { status: true, data: { entries: users } };
  } catch (error) {
    return { status: false, error };
  }
};
