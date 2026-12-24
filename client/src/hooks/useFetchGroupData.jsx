import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import fetchGroupData from "../api/groups/fetchGroupData.js";
import { useGlobalError } from "../context/ErrorContext.jsx";
import debugLog from "../../../shared/utils/debug/debugLog.js";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";
import useApi from "./api/useApi.jsx";
import COMMON_CONSTANTS from "../../../shared/constants/models/commonConstants.js";

const { INFO, LOG_ERROR } = LOG_LEVELS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

// TODO: Delete, useApi instead
const useFetchGroupData = (groupCode) => {
  const { t } = useTranslation();
  const { showError } = useGlobalError();

  const { data, isFetched, isLoading, error, execute } = useApi(fetchGroupData);

  useEffect(() => {
    if (groupCode && !isFetched) {
      execute({ [COMMON_FIELDS.GROUP_CODE]: groupCode })
        .then((result) => {
          if (!result) {
            debugLog("No group found for groupCode:", { groupCode }, INFO);
          } else {
            debugLog("Group data fetched:", { result }, INFO);
          }
        })
        .catch((requestError) => {
          debugLog(
            "Error fetching group data:",
            { error: requestError.message, groupCode },
            LOG_ERROR,
          );

          showError(t("generic-error-message"));
        });
    }
  }, [groupCode, isFetched, execute, showError, t]);

  return {
    groupData: data,
    isFetched,
    isLoading,
    error: error ? t("generic-error-message") : null,
  };
};

export default useFetchGroupData;
