import apiPatch from "../utils/apiPatch.js";
import buildGroupConfig from "../buildGroupConfig.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import GROUP_CONSTANTS from "../../../../shared/constants/models/groupConstants.js";

const { GROUPS } = API_ROUTES;
const { GROUP_FIELDS } = GROUP_CONSTANTS;

const changeDataPurgeSetting = ({ groupCode, dataPurgeEnabled }) =>
  apiPatch(
    `/${GROUPS.BASE}/${GROUPS.DATA_PURGE}`,
    { [GROUP_FIELDS.DATA_PURGE_ENABLED]: dataPurgeEnabled },
    buildGroupConfig(groupCode),
  );

export default changeDataPurgeSetting;
