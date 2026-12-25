import axios from "axios";
import CONFIG from "../config/index.js";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../shared/utils/debug/debugLog.js";
import getActiveGroupCodeFromLocalStorage from "../utils/localStorage/getActiveGroupCodeFromLocalStorage.js";
import API_HEADER_CONSTANTS from "../../../shared/constants/api/apiHeaderConstants.js";

const { INFO, LOG_ERROR } = LOG_LEVELS;
const { HEADERS, CONTENT_TYPES } = API_HEADER_CONSTANTS;
const { CONTENT_TYPE, GROUPCODE } = HEADERS;
const { JSON: JSON_CONTENT_TYPE } = CONTENT_TYPES;

const apiClient = axios.create({
  baseURL: CONFIG.API_URL,
  timeout: 30000,
  headers: {
    [CONTENT_TYPE]: JSON_CONTENT_TYPE,
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const groupCode = getActiveGroupCodeFromLocalStorage();
    const hasOwnGroupCode = config.headers.has(GROUPCODE);

    if (groupCode && !hasOwnGroupCode) {
      config.headers[GROUPCODE] = groupCode;
    }

    const hasPayload = Boolean(config.data);

    debugLog(
      `API Request: ${config.method.toUpperCase()} ${config.url}`,
      {
        payload: hasPayload ? config.data : null,
        headerAttached: config.headers.has(GROUPCODE),
      },
      INFO,
    );

    return config;
  },
  (error) => {
    debugLog("API Request Error", { message: error.message }, LOG_ERROR);
    return Promise.reject(error);
  },
);

// Consolidated Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    debugLog(
      `API Response: ${response.status} ${response.config.url}`,
      response.data ? { data: response.data } : null,
      INFO,
    );

    // response.data is the actual body returned by the server
    const body = response.data;

    /**
     * UNWRAP LOGIC:
     * If the backend body contains a 'data' property (our standard envelope),
     * return that inner data directly. Otherwise, return the body.
     */
    return body?.data !== undefined ? body.data : body;
  },
  (error) => {
    // Extract error code from backend envelope if it exists
    const errorCode = error.response?.data?.code || error.message;
    const url = error.config?.url;

    debugLog(
      `API Error: ${errorCode}`,
      { url, status: error.response?.status },
      LOG_ERROR,
    );

    return Promise.reject(error);
  },
);

export default apiClient;
