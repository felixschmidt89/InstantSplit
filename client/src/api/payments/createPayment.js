import apiPost from "../utils/apiPost.js";
import buildGroupConfig from "../buildGroupConfig.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { PAYMENTS } = API_ROUTES;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const createPayment = (payload) => {
  const { [COMMON_FIELDS.GROUP_CODE]: groupCode, ...paymentData } = payload;

  const url = `/${PAYMENTS.BASE}`;

  return apiPost(url, paymentData, buildGroupConfig(groupCode));
};

export default createPayment;
