import apiPatch from "../utils/apiPatch.js";
import buildGroupConfig from "../buildGroupConfig.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import GROUP_CONSTANTS from "../../../../shared/constants/models/groupConstants.js";

const { GROUPS } = API_ROUTES;
const { GROUP_FIELDS } = GROUP_CONSTANTS;

const changeGroupCurrency = ({ groupCode, currency }) =>
  apiPatch(
    `/${GROUPS.BASE}/${GROUPS.CURRENCY}`,
    { [GROUP_FIELDS.CURRENCY]: currency },
    buildGroupConfig(groupCode),
  );

export default changeGroupCurrency;
