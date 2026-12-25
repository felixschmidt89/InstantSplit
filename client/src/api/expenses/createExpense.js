import apiPost from "../utils/apiPost.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import API_HEADER_CONSTANTS from "../../../../shared/constants/api/apiHeaderConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { EXPENSES } = API_ROUTES;
const { HEADERS } = API_HEADER_CONSTANTS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const createExpense = (payload) => {
  const { [COMMON_FIELDS.GROUP_CODE]: groupCode, ...expenseData } = payload;

  const url = `/${EXPENSES.BASE}`;

  return apiPost(url, expenseData, {
    headers: {
      [HEADERS.GROUPCODE]: groupCode,
    },
  });
};

export default createExpense;
