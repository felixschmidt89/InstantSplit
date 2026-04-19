import LOG_LEVELS from "../../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../../shared/utils/debug/debugLog.js";

const { LOG_ERROR } = LOG_LEVELS;

// TODO: Improve
const renderApiError = (error, showGlobalModal) => {
  if (!error.response) {
    showGlobalModal("NETWORK_OR_SERVER_OFFLINE");
    return;
  }

  const { status, data } = error.response;

  const domain = data?.domain || "SYSTEM";
  const code = data?.code || `UNKNOWN_ERROR_${status}`;

  const displayMessage = `${domain.toUpperCase()}.${code}`;

  showGlobalModal(displayMessage);

  debugLog(`UI Rendered Error [${status}]: ${displayMessage}`, data, LOG_ERROR);
};

export default renderApiError;
