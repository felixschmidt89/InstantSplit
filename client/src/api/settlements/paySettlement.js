import apiDelete from "../utils/apiDelete.js";
import buildGroupConfig from "../buildGroupConfig.js";
import createPayment from "../payments/createPayment.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";
import PAYMENT_CONSTANTS from "../../../../shared/constants/models/paymentConstants.js";
import SETTLEMENT_CONSTANTS from "../../../../shared/constants/models/settlementConstants.js";

const { SETTLEMENTS } = API_ROUTES;
const { COMMON_FIELDS } = COMMON_CONSTANTS;
const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;
const { SETTLEMENT_FIELDS } = SETTLEMENT_CONSTANTS;

const paySettlement = async ({
  settlementId,
  [COMMON_FIELDS.GROUP_CODE]: groupCode,
  [SETTLEMENT_FIELDS.DEBTOR]: debtor,
  [SETTLEMENT_FIELDS.CREDITOR]: creditor,
  [SETTLEMENT_FIELDS.AMOUNT]: amount,
}) => {
  // Fails when the settlement is already gone, so two members can't pay it twice.
  await apiDelete(
    `/${SETTLEMENTS.BASE}/${settlementId}`,
    buildGroupConfig(groupCode),
  );

  return createPayment({
    [COMMON_FIELDS.GROUP_CODE]: groupCode,
    [PAYMENT_FIELDS.MAKER]: debtor,
    [PAYMENT_FIELDS.RECIPIENT]: creditor,
    [PAYMENT_FIELDS.AMOUNT]: amount,
  });
};

export default paySettlement;
