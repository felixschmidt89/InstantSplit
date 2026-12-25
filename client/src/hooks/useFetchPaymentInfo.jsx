import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useGroupContext } from "../context/GroupContext.jsx";

import debugLog from "../../../shared/utils/debug/debugLog.js";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";
import COMMON_CONSTANTS from "../../../shared/constants/models/commonConstants.js";

import fetchPayment from "../api/payments/fetchPayment";

const { COMMON_FIELDS } = COMMON_CONSTANTS;

const useFetchPaymentInfo = (paymentId) => {
  const { t } = useTranslation();
  const { activeGroupCode: groupCode } = useGroupContext();
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [isFetched, setIsFetched] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPayment = async () => {
      try {
        const { payment } = await fetchPayment({
          [COMMON_FIELDS.ID]: paymentId,
          [COMMON_FIELDS.GROUP_CODE]: groupCode,
        });
        setPaymentInfo(payment);
        setIsFetched(true);
      } catch (err) {
        debugLog(
          "Error in hook fetching payment info",
          { error: err.message },
          LOG_LEVELS.LOG_ERROR,
        );
        setError(t("generic-error-message"));
      }
    };

    if (paymentId) {
      getPayment();
    }
  }, [paymentId, groupCode, t]);

  return { paymentInfo, isFetched, error };
};

export default useFetchPaymentInfo;
