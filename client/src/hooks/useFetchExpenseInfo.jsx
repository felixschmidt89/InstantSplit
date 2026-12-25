import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useGroupContext } from "../context/GroupContext.jsx";

import COMMON_CONSTANTS from "../../../shared/constants/models/commonConstants.js";
import fetchExpense from "../api/expenses/fetchExpense";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";

import debugLog from "../../../shared/utils/debug/debugLog.js";

const { INFO, LOG_ERROR } = LOG_LEVELS;

const { COMMON_FIELDS } = COMMON_CONSTANTS;

// TODO: Use useApi instead
const useFetchExpenseInfo = (expenseId) => {
  const { t } = useTranslation();
  const { activeGroupCode: groupCode } = useGroupContext();
  const [expenseInfo, setExpenseInfo] = useState(null);
  const [isFetched, setIsFetched] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getExpense = async () => {
      try {
        const { expense } = await fetchExpense({
          [COMMON_FIELDS.ID]: expenseId,
          [COMMON_FIELDS.GROUP_CODE]: groupCode,
        });

        if (!expense) {
          debugLog("No expense found for expenseId:", { expenseId }, INFO);
          setIsFetched(true);
          return;
        }

        debugLog("Expense info fetched:", { expense }, INFO);
        setExpenseInfo(expense);
        setIsFetched(true);
      } catch (error) {
        debugLog(
          "Error fetching expense info:",
          { error: error.message, expenseId },
          LOG_ERROR,
        );
        setError(t("generic-error-message"));
        setIsFetched(true);
      }
    };

    if (expenseId) {
      getExpense();
    }
  }, [expenseId, groupCode, t]);

  return { expenseInfo, isFetched, error };
};

export default useFetchExpenseInfo;
