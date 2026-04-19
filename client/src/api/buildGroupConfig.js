import API_HEADER_CONSTANTS from "../../../shared/constants/api/apiHeaderConstants.js";

const { HEADERS } = API_HEADER_CONSTANTS;
const { GROUPCODE } = HEADERS;

const buildGroupConfig = (groupCode, additionalConfig = {}) => {
  if (!groupCode) return additionalConfig;

  return {
    ...additionalConfig,
    headers: {
      ...additionalConfig.headers,
      [GROUPCODE]: groupCode,
    },
  };
};

export default buildGroupConfig;
