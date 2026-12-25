import { StatusCodes } from "http-status-codes";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../shared/utils/debug/debugLog.js";

const { LOG_ERROR } = LOG_LEVELS;

// TODO: Delete devLog and use debugLog instead throughout the codebase
export const devLog = (message = "devLog", data) => {
  if (process.env.NODE_ENV === "development") {
    if (data !== undefined) {
      if (data instanceof Error) {
        console.error(message, data);
      } else {
        console.log(message, data);
      }
    } else {
      console.log(message);
    }
  }
};

/**
 * Maps API errors to translation keys and displays them.
 * * @param {Object} error - The Axios error object
 * @param {Function} setError - State setter for the local form error
 * @param {string} scope - The translation scope (e.g., 'groups', 'members')
 * @param {Function} displayErrorModal - Function to trigger global error UI
 * @param {Function} t - i18next translation function
 */
export const handleApiErrors = (
  error,
  setError,
  scope,
  displayErrorModal,
  t,
) => {
  if (!error.response) {
    const genericMessage = t("generic-error-message");
    setError(genericMessage);
    displayErrorModal(genericMessage);
    return;
  }

  const { status, data } = error.response;

  const serverErrorCode = data?.code;

  let translationKey;

  if (serverErrorCode) {
    translationKey = t(`${scope}.${serverErrorCode}`, {
      defaultValue: t(serverErrorCode, {
        defaultValue: t("generic-error-message"),
      }),
    });
  } else {
    switch (status) {
      case StatusCodes.NOT_FOUND:
        translationKey = t("errors.not-found");
        break;
      case StatusCodes.TOO_MANY_REQUESTS:
        translationKey = t("errors.too-many-requests");
        break;
      default:
        translationKey = t("generic-error-message");
        break;
    }
  }

  debugLog(
    `API Error handled [${status}]: ${serverErrorCode || "No Code"}`,
    data,
    LOG_ERROR,
  );

  setError(translationKey);
  displayErrorModal(translationKey);
};
