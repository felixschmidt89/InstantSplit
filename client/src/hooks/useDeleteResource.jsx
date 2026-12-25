import { useState, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import requestDeleteResource from "../api/common/requestDeleteResource.js";
import { devLog } from "../utils/errorUtils";
import ERROR_CODES from "../../../shared/constants/system/errorConstants.js";

const { MEMBER_ERRORS } = ERROR_CODES;

const useDeleteResource = (resourceType, resourceId, route, onSuccess) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const runningDeleteRef = useRef(null);

  const resourceTypeSingular = resourceType ? resourceType.slice(0, -1) : "";

  const sendDelete = useCallback(async () => {
    if (!resourceType || !resourceId) {
      devLog("useDeleteResource: Missing resourceType or resourceId");
      return;
    }

    try {
      await requestDeleteResource({ resourceType, resourceId });

      setError(null);
      devLog(`Resource (${resourceType} ${resourceId}) deleted successfully.`);

      if (onSuccess) {
        await onSuccess();
      }

      if (route) {
        navigate(route);
      }
    } catch (apiError) {
      // TODO: Centralize error handling and transformation logic in a utility function for consistency across the app
      if (apiError.response?.data?.code === MEMBER_ERRORS.HAS_TRANSACTIONS) {
        setError(
          t(
            "delete-resource-error-user-has-associated-transactions-please-remove-the-user-from-all-transactions",
          ),
        );
      } else {
        devLog(
          `Error deleting resource (${resourceType} ${resourceId}):`,
          apiError,
        );
        setError(t("generic-error-message"));
      }
      throw apiError;
    }
  }, [resourceType, resourceId, route, onSuccess, navigate, t]);

  // A second click gets the running delete's result, so a failure stays visible.
  const deleteResource = useCallback(() => {
    runningDeleteRef.current ??= sendDelete().finally(() => {
      runningDeleteRef.current = null;
    });
    return runningDeleteRef.current;
  }, [sendDelete]);

  const resetError = () => setError(null);

  return { deleteResource, resourceTypeSingular, error, resetError };
};

export default useDeleteResource;
