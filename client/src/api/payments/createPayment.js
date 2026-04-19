import apiClient from "../axiosInstance";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants";
import PAYLOAD_KEYS from "../../../../shared/constants/api/payloadKeyConstants";

const { PAYMENTS } = API_ROUTES;
const { PAYMENT_KEYS, MEMBER_KEYS } = PAYLOAD_KEYS;

const createPayment = async ({ groupCode, maker, recipient, amount }) => {
  const payload = {
    [MEMBER_KEYS.GROUP_CODE]: groupCode,
    [PAYMENT_KEYS.MAKER]: maker,
    [PAYMENT_KEYS.RECIPIENT]: recipient,
    [PAYMENT_KEYS.AMOUNT]: amount,
  };

  const response = await apiClient.post(`/${PAYMENTS.BASE}`, payload);
  return response.data;
};

export default createPayment;
