import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";

import fetchSettlements from "../../../api/settlements/fetchSettlements.js";
import fetchGroupCurrency from "../../../api/groups/fetchGroupCurrency.js";
import { useGroupContext } from "../../../context/GroupContext.jsx";
import useApi from "../../../hooks/api/useApi.jsx";
import RenderSettlementPaymentSuggestions from "../RenderSettlementPaymentSuggestions/RenderSettlementPaymentSuggestions.jsx";
import Spinner from "../../Spinner/Spinner.jsx";
import ExpensesSettled from "../ExpensesSettled/ExpensesSettled.jsx";
import ErrorDisplay from "../../ErrorDisplay/ErrorDisplay.jsx";
import COMMON_CONSTANTS from "../../../../../shared/constants/models/commonConstants.js";

import styles from "./SettleExpenses.module.css";

const { COMMON_FIELDS } = COMMON_CONSTANTS;

const SettleExpenses = () => {
  const { t } = useTranslation();
  const {
    activeGroupCode: groupCode,
    isFetched: areMembersFetched,
    error: membersError,
  } = useGroupContext();

  const {
    data: currencyData,
    error: currencyError,
    execute: executeFetchCurrency,
  } = useApi(fetchGroupCurrency);

  const {
    data: settlementsData,
    error: settlementsError,
    execute: executeFetchSettlements,
  } = useApi(fetchSettlements);

  const hasMembersError = Boolean(membersError && !areMembersFetched);
  const hasError = Boolean(
    currencyError || settlementsError || hasMembersError,
  );
  const isPageReady = Boolean(
    currencyData && settlementsData && areMembersFetched,
  );

  const loadSettlements = useCallback(() => {
    executeFetchSettlements({ [COMMON_FIELDS.GROUP_CODE]: groupCode }).catch(
      () => {},
    );
  }, [groupCode, executeFetchSettlements]);

  // Loads the currency and the settlements; a failure shows through the error state of useApi.
  useEffect(() => {
    if (!groupCode) return;

    executeFetchCurrency({ [COMMON_FIELDS.GROUP_CODE]: groupCode }).catch(
      () => {},
    );
    loadSettlements();
  }, [groupCode, executeFetchCurrency, loadSettlements]);

  if (hasError) {
    return <ErrorDisplay error={t("generic-error-message")} />;
  }

  if (!isPageReady) {
    return (
      <div className={styles.spinner}>
        <Spinner />
      </div>
    );
  }

  if (!settlementsData.settlements.length) {
    return <ExpensesSettled />;
  }

  return (
    <div className={styles.container}>
      <RenderSettlementPaymentSuggestions
        settlements={settlementsData.settlements}
        groupCurrency={currencyData.currency}
        onPaymentFail={loadSettlements}
      />
    </div>
  );
};

export default SettleExpenses;
