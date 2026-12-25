import apiGet from "../utils/apiGet.js";
import buildGroupConfig from "../buildGroupConfig.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { SETTLEMENTS } = API_ROUTES;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const fetchSettlements = (payload) => {
  const { [COMMON_FIELDS.GROUP_CODE]: groupCode } = payload;

  return apiGet(
    `/${SETTLEMENTS.BASE}/${SETTLEMENTS.CALCULATE}`,
    {},
    buildGroupConfig(groupCode),
  );
};

export default fetchSettlements;
