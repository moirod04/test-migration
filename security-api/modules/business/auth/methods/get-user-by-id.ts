import { DataModel } from 'security-api/db';
import { config } from 'dotenv';
import { Api } from '@beyond-js/http-suite/api';
config();

export async function getUserById({ userId, activo = true }: { userId: number; activo?: boolean }) {
  try {
    const api = new Api(process.env.WORKFLOW_SERVER_URL);
    const foundUser = await DataModel.models.Usuarios.findOne({
      where: {
        id: userId,
      },
    });
    if (!foundUser) throw 'USER_NOT_FOUND';
    const where: Record<string, any> = { id: userId };
    if (activo) where.activo = true;
    const userInfo = await DataModel.models.Usuarios.findAll({
      attributes: ['id', 'username', 'nombre', 'apellido', 'email', 'esactivedirectory'],
      where: { ...where },
      include: [
        {
          model: DataModel.models.UsuariosRoles,
          as: 'usuariosRoles',
          attributes: ['id_rol'],
          include: [
            {
              model: DataModel.models.Roles,
              as: 'idRolRole',
              attributes: ['nombre', 'id'],
            },
          ],
        },
        {
          model: DataModel.models.UsuariosJerarquias,
          as: 'usuariosJerarquia',
          attributes: ['id_jerarquia'],
          include: [
            {
              model: DataModel.models.Jerarquias,
              as: 'idJerarquiaJerarquia',
              attributes: ['nombre', 'id_nivel_jerarquia', 'id'],
            },
          ],
        },
      ],
    });

    if (!userInfo.length) return { status: false, error: { error: 'USER_NOT_FOUND' } };
    const user = userInfo[0];
    const queriesIds = new Map();
    const idsHierarchy = [];
    user.dataValues.usuariosJerarquia.forEach(item => {
      const id = item.dataValues.idJerarquiaJerarquia.dataValues.id;
      if (!queriesIds.has(id)) {
        queriesIds.set(id, true);
        idsHierarchy.push(id);
      }
    });
    const queryCompaniesHierarchy = await DataModel.models.EmpresasJerarquias.findAll({
      where: { idJerarquia: idsHierarchy },
      raw: true,
    });
    queriesIds.clear();
    const idsCompanies = [];
    queryCompaniesHierarchy.forEach(item => {
      const id = item.idEmpresa;
      if (!queriesIds.has(id)) {
        queriesIds.set(id, true);
        idsCompanies.push(id);
      }
    });

    const companies = await api.get(`companies/?idEmpresaSeguridad=[${idsCompanies}]`);
    queriesIds.clear();
    const companiesId = [];
    companies.data.entries.forEach(item => {
      const id = item.id;
      if (!queriesIds.has(id)) {
        queriesIds.set(id, true);
        companiesId.push(id);
      }
    });
    const hierarchyCostsCenters = await api.get(`hierarchy-costs-centers?idJerarquia=[${idsHierarchy}]`);
    queriesIds.clear();
    const costsCentersIds = [];
    hierarchyCostsCenters.data.entries.forEach(item => {
      const id = item.idCentroCosto;
      if (!queriesIds.has(id)) {
        queriesIds.set(id, true);
        costsCentersIds.push(id);
      }
    });

    const costCenters = await api.get(`costs-centers?id=[${costsCentersIds}]`);
    queriesIds.clear();
    const costCentersUNIds = [];
    costCenters.data.entries.forEach(item => {
      const id = item.idUnSgs;
      if (!queriesIds.has(id)) {
        queriesIds.set(id, true);
        costCentersUNIds.push(id);
      }
    });
    const businessUnits = await api.get(`business-units?activo=1&id=[${costCentersUNIds}]`);
    const businessUnitsCompany = await api.get(`business-units?idEmpresa=[${companiesId}]`);
    queriesIds.clear();
    const businessUnitsIds = [];
    businessUnits.data.entries.forEach(item => {
      const id = item.id;
      if (!queriesIds.has(id)) {
        queriesIds.set(id, true);
        businessUnitsIds.push(id);
      }
    });
    queriesIds.clear();
    const businessUnitsCompanyIds = [];
    businessUnitsCompany.data.entries.forEach(item => {
      const id = item.id;
      if (!queriesIds.has(id)) {
        queriesIds.set(id, true);
        businessUnitsCompanyIds.push(id);
      }
    });

    const stamps = await api.get(`stamps?activo=1&idUnSgs=[${businessUnitsIds}]`);
    const stampsCompany = await api.get(`stamps?activo=1&idUnSgs=[${businessUnitsCompanyIds}]`);
    const ProcessAvailable = await DataModel.models.Roles.findAll({
      attributes: ['id', 'id_aplicacion', 'nombre'],
      include: [
        {
          model: DataModel.models.UsuariosRoles,
          as: 'usuariosRoles',
          where: {
            id_usuario: userId,
          },
        },
        {
          model: DataModel.models.Procesos,
          as: 'idAplicacionProceso',
          attributes: ['descripcion', 'id', 'sgsProcessId'],
        },
      ],
    });

    const dataProcessAvailable = ProcessAvailable.map(item => {
      return {
        roleId: item.dataValues.id,
        rol: item.dataValues.nombre,
        processId: item.dataValues.idAplicacionProceso.dataValues.sgsProcessId,
        process: {
          description: item.dataValues.idAplicacionProceso.dataValues.descripcion,
        },
      };
    });

    const dataProcessApplicant = dataProcessAvailable.filter(item => item.rol === 'Solicitante');

    const hierarchy = user.dataValues.usuariosJerarquia.map(item => {
      item = item.dataValues;
      const hierarchyRecord = item.idJerarquiaJerarquia.dataValues;
      const father = queryCompaniesHierarchy.find(record => record.idJerarquia === hierarchyRecord.id)?.padre;
      const hierarchyCostCenter = hierarchyCostsCenters.data.entries.find(record => record.idJerarquia === hierarchyRecord.id);
      const costCenter = hierarchyCostCenter ? costCenters.data.entries.find(record => record.id === hierarchyCostCenter.idCentroCosto) : null;
      const companyHierarchy = queryCompaniesHierarchy.find(record => record.idJerarquia === hierarchyRecord.id);
      return {
        id: hierarchyRecord.id,
        name: hierarchyRecord.nombre,
        levelHierarchyId: hierarchyRecord.id_nivel_jerarquia,
        father,
        costCenter,
        idUnSgs: costCenter ? costCenter.idUnSgs : null,
        idEmpresa: companyHierarchy ? companyHierarchy.idEmpresa : null,
      };
    });

    const sorteredHierarchy = hierarchy.sort((a, b) => {
      const orderA = a.id !== undefined ? a.id : 0;
      const orderB = b.id !== undefined ? b.id : 0;

      return orderA - orderB;
    });

    const mainHierarchy = sorteredHierarchy.length ? sorteredHierarchy[0] : null;
    const company = companies.data.entries.length ? companies.data.entries[0] : null;

    const articles = businessUnits.data.entries;
    const level2Articles = articles.length ? articles[0].nivel2EstructuraArticulo : null;

    const data = {
      userId: user.dataValues.id,
      username: user.dataValues.username,
      name: user.dataValues.nombre,
      lastname: user.dataValues.apellido,
      email: user.dataValues.email,
      isactivedirectory: user.dataValues.esactivedirectory,
      roles: user.dataValues.usuariosRoles.map(item => {
        return {
          id: item.dataValues.idRolRole.dataValues.id,
          name: item.dataValues.idRolRole.dataValues.nombre,
        };
      }),
      hierarchy: sorteredHierarchy,
      mainHierarchy,
      processAvailable: dataProcessAvailable,
      processApplicant: dataProcessApplicant,
      companies: companies.data.entries,
      company,
      stamps: stamps.data.entries,
      stampsCompany: stampsCompany.data.entries,
      businessUnits: businessUnits.data.entries,
      businessUnitsCompany: businessUnitsCompany.data.entries,
      costCenters: costCenters.data.entries,
      businessUnitsIds: businessUnitsCompany.data.entries.map(item => item.id.toString()).join(','),
      level2ArticleStructure: level2Articles,
      companiesHierarchy: queryCompaniesHierarchy,
      businessUnit: businessUnits.data.entries[0],
      stamp: stamps.data.entries[0],
      businessUnitCompany: businessUnitsCompany.data.entries[0],
      companyHierarchy: queryCompaniesHierarchy[0],
    };
    return { data, status: true };
  } catch (error) {
    console.error('Error getUserById: ', error);
    return { status: false, error };
  }
}
