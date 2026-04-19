import apiClient from "../axiosInstance.js";
import LOG_LEVELS from "../../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../../shared/utils/debug/debugLog.js";

const { LOG_ERROR } = LOG_LEVELS;

const apiGet = async (url, params = {}, config = {}) => {
  try {
    const response = await apiClient.get(url, {
      params,
      ...config,
    });

    return response.data;
  } catch (error) {
    debugLog(
      `API Error: GET ${url}`,
      {
        message: error.message,
        status: error.response?.status,
        params,
      },
      LOG_ERROR,
    );
    throw error;
  }
};

export default apiGet;
