import apiPatch from "../utils/apiPatch.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import API_HEADER_CONSTANTS from "../../../../shared/constants/api/apiHeaderConstants.js";
import GROUP_CONSTANTS from "../../../../shared/constants/models/groupConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { GROUPS } = API_ROUTES;
const { HEADERS } = API_HEADER_CONSTANTS;
const { GROUP_FIELDS } = GROUP_CONSTANTS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const updateHasPersistedSettlements = (payload) => {
  const { [COMMON_FIELDS.GROUP_CODE]: groupCode, hasPersistedSettlements } =
    payload;

  const url = `/${GROUPS.BASE}/${GROUPS.SETTLEMENTS_CALCULATED}`;

  const body = {
    [GROUP_FIELDS.SETTLEMENTS_CALCULATED]: hasPersistedSettlements,
  };

  return apiPatch(url, body, {
    headers: {
      [HEADERS.GROUPCODE]: groupCode,
    },
  });
};

export default updateHasPersistedSettlements;
