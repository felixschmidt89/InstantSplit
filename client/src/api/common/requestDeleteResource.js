import apiClient from "../axiosInstance.js";
import buildGroupConfig from "../buildGroupConfig.js";

const requestDeleteResource = async (endpointPath, groupCode = null) => {
  await apiClient.delete(endpointPath, buildGroupConfig(groupCode));

  return true;
};

export default requestDeleteResource;
