import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useGroupContext } from "../../context/GroupContext";
import { useGlobalError } from "../../context/ErrorContext.jsx";
import useApi from "../../hooks/api/useApi.jsx";
import useGroupMemberTransactions from "../../hooks/useGroupMemberTransactions";

import fetchGroupCurrency from "../../api/groups/fetchGroupCurrency.js";

import HelmetMetaTagsNetlify from "../../components/HelmetMetaTagsNetlify/HelmetMetaTagsNetlify";
import Spinner from "../../components/Spinner/Spinner";
import ErrorDisplay from "../../components/ErrorDisplay/ErrorDisplay";
import GroupMemberTransactionsHistory from "../../components/GroupMemberTransactionsHistory/GroupMemberTransactionsHistory/GroupMemberTransactionsHistory";
import InAppNavigationBar from "../../components/InAppNavigation/InAppNavigationBar/InAppNavigationBar";

import styles from "./GroupMemberTransactionHistoryPage.module.css";

const GroupMemberTransactionHistoryPage = () => {
  const { t } = useTranslation();
  const { showError } = useGlobalError();
  const { groupCode, userId } = useParams();

  const { groupMembers, isFetched: groupMembersIsFetched } = useGroupContext();

  const {
    data: currencyData,
    isFetched: currencyInfoIsFetched,
    execute: executeFetchCurrency,
  } = useApi(fetchGroupCurrency);

  const {
    transactions,
    isLoading: transactionsIsLoading,
    error: transactionsError,
    refetchTransactions,
  } = useGroupMemberTransactions(userId);

  const groupCurrency = currencyData?.currency || null;

  useEffect(() => {
    if (groupCode && !currencyInfoIsFetched) {
      executeFetchCurrency(groupCode).catch(showError);
    }
  }, [groupCode, currencyInfoIsFetched, executeFetchCurrency, showError]);

  const isPageLoading =
    transactionsIsLoading || !currencyInfoIsFetched || !groupMembersIsFetched;
  const hasTransactionsError = Boolean(transactionsError);

  return (
    <main>
      <HelmetMetaTagsNetlify
        title={t("groupmember-transaction-history-page-title")}
      />
      <InAppNavigationBar previousRoute={true} home={true} />

      {isPageLoading ? (
        <div className={styles.spinner}>
          <Spinner />
        </div>
      ) : (
        <div className={styles.container}>
          <h1>{t("groupmember-transaction-history-page-header")}</h1>

          <GroupMemberTransactionsHistory
            transactions={transactions}
            groupCode={groupCode}
            onDeleteResource={refetchTransactions}
            groupCurrency={groupCurrency}
            groupMembers={groupMembers}
          />

          {hasTransactionsError && <ErrorDisplay error={transactionsError} />}
        </div>
      )}
    </main>
  );
};

export default GroupMemberTransactionHistoryPage;
