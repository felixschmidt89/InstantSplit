import apiClient from "../axiosInstance.js";
import LOG_LEVELS from "../../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../../shared/utils/debug/debugLog.js";

const { LOG_ERROR } = LOG_LEVELS;

const apiDelete = async (url, config = {}) => {
  try {
    const response = await apiClient.delete(url, config);
    return response.data;
  } catch (error) {
    debugLog(
      `API Error: DELETE ${url}`,
      {
        message: error.message,
        status: error.response?.status,
      },
      LOG_ERROR,
    );
    throw error;
  }
};

export default apiDelete;
