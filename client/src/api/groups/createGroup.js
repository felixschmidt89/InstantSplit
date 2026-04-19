import apiClient from "../axiosInstance.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import PAYLOAD_KEYS from "../../../../shared/constants/api/payloadKeyConstants.js";

const { GROUPS } = API_ROUTES;
const { GROUP_KEYS } = PAYLOAD_KEYS;

const createGroup = async (name) => {
  const payload = {
    [GROUP_KEYS.NAME]: name,
  };

  return await apiClient.post(`/${GROUPS.BASE}`, payload);
};

export default createGroup;
