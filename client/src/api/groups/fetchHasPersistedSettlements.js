import apiGet from "../utils/apiGet.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import API_HEADER_CONSTANTS from "../../../../shared/constants/api/apiHeaderConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { GROUPS } = API_ROUTES;
const { HEADERS } = API_HEADER_CONSTANTS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const fetchHasPersistedSettlements = (payload) => {
  const { [COMMON_FIELDS.GROUP_CODE]: groupCode } = payload;

  const url = `/${GROUPS.BASE}/${GROUPS.SETTLEMENTS_CALCULATED}`;

  return apiGet(
    url,
    {},
    {
      headers: {
        [HEADERS.GROUPCODE]: groupCode,
      },
    },
  );
};

export default fetchHasPersistedSettlements;
