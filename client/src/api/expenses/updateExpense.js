import apiPatch from "../utils/apiPatch.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import API_HEADER_CONSTANTS from "../../../../shared/constants/api/apiHeaderConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { EXPENSES } = API_ROUTES;
const { HEADERS } = API_HEADER_CONSTANTS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const updateExpense = (payload) => {
  const {
    [COMMON_FIELDS.ID]: expenseId,
    [COMMON_FIELDS.GROUP_CODE]: groupCode,
    ...expenseData
  } = payload;

  const url = `/${EXPENSES.BASE}/${expenseId}`;

  return apiPatch(url, expenseData, {
    headers: {
      [HEADERS.GROUPCODE]: groupCode,
    },
  });
};

export default updateExpense;
