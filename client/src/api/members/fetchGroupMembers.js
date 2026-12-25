import apiGet from "../utils/apiGet.js";
import buildGroupConfig from "../buildGroupConfig.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";

const { BASE } = API_ROUTES.MEMBERS;

const fetchGroupMembers = (groupCode) =>
  apiGet(`/${BASE}`, {}, buildGroupConfig(groupCode));

export default fetchGroupMembers;
