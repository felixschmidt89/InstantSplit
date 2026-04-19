import apiGet from "../utils/apiGet.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import API_HEADER_CONSTANTS from "../../../../shared/constants/api/apiHeaderConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { GROUPS } = API_ROUTES;
const { HEADERS } = API_HEADER_CONSTANTS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const validateGroupCode = (payload) => {
  const { [COMMON_FIELDS.GROUP_CODE]: groupCode } = payload;

  return apiGet(
    `/${GROUPS.BASE}/${GROUPS.CHECK_GROUP_CODE}`,
    {},
    {
      headers: {
        [HEADERS.GROUPCODE]: groupCode,
      },
    },
  );
};

export default validateGroupCode;
