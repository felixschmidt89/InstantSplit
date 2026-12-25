import apiGet from "../utils/apiGet.js";
import buildGroupConfig from "../buildGroupConfig.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { PAYMENTS } = API_ROUTES;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const fetchPayment = (payload) => {
  const {
    [COMMON_FIELDS.ID]: paymentId,
    [COMMON_FIELDS.GROUP_CODE]: groupCode,
  } = payload;

  const url = `/${PAYMENTS.BASE}/${paymentId}`;

  return apiGet(url, {}, buildGroupConfig(groupCode));
};

export default fetchPayment;
