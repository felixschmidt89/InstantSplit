import { createContext, useContext, useState, useCallback } from "react";
import ErrorModal from "../components/ErrorModal/ErrorModal";
import debugLog from "../../../shared/utils/debug/debugLog.js";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";

const { LOG_ERROR } = LOG_LEVELS;
const ErrorContext = createContext();

export const ErrorProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const hideError = useCallback(() => {
    setIsOpen(false);
    setErrorMessage(null);
  }, []);

  /**
   * Smart showError:
   * It handles the distinction between a simple string and an API error object.
   */
  const showError = useCallback((error) => {
    let message;

    // 1. Check if it's an API error (has a response property)
    if (error?.response) {
      const { status, data } = error.response;
      message = data?.code || `UNKNOWN_ERROR_${status}`;
      debugLog(`API Error Caught: ${message}`, data, LOG_ERROR);
    }
    // 2. Check if it's a Network error (no response)
    else if (error?.request) {
      message = "NETWORK_OR_SERVER_OFFLINE";
      debugLog("Network Error", error, LOG_ERROR);
    }
    // 3. Otherwise, treat it as a standard string or generic error
    else {
      message = typeof error === "string" ? error : "GENERIC_ERROR";
    }

    setErrorMessage(message);
    setIsOpen(true);
  }, []);

  return (
    <ErrorContext.Provider value={{ showError }}>
      {children}
      <ErrorModal error={errorMessage} onClose={hideError} isOpen={isOpen} />
    </ErrorContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs to this provider
export const useGlobalError = () => {
  const context = useContext(ErrorContext);
  if (!context) {
    throw new Error("useGlobalError must be used within an ErrorProvider");
  }
  return context;
};
