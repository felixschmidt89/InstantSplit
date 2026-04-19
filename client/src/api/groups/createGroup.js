import apiClient from "../axiosInstance.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import PAYLOAD_KEYS from "../../../../shared/constants/api/payloadKeyConstants.js";

const { GROUPS } = API_ROUTES;
const { GROUP_KEYS } = PAYLOAD_KEYS;

// TODO: Schedule created but aborted groups during group creation
// TODO: Add temporary webpack analyzer script, ie package is not installed

const createGroup = async (groupName) => {
  const payload = {
    [GROUP_KEYS.NAME]: groupName,
  };

  const response = await apiClient.post(`/${GROUPS.BASE}`, payload);

  return response.data.data;
};

export default createGroup;
