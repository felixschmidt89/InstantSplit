import apiClient from "../axiosInstance.js";
import LOG_LEVELS from "../../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../../shared/utils/debug/debugLog.js";

const { LOG_ERROR } = LOG_LEVELS;

const apiPatch = async (url, payload = {}, config = {}) => {
  try {
    const response = await apiClient.patch(url, payload, config);
    return response.data;
  } catch (error) {
    debugLog(
      `API Error: PATCH ${url}`,
      {
        message: error.message,
        status: error.response?.status,
        payload,
      },
      LOG_ERROR,
    );
    throw error;
  }
};

export default apiPatch;
