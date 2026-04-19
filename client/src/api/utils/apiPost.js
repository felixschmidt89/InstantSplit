import apiClient from "../axiosInstance.js";
import LOG_LEVELS from "../../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../../shared/utils/debug/debugLog.js";

const { LOG_ERROR } = LOG_LEVELS;

const apiPost = async (url, payload = {}, config = {}) => {
  try {
    const response = await apiClient.post(url, payload, config);
    return response.data;
  } catch (error) {
    debugLog(
      `API Error: POST ${url}`,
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

export default apiPost;
