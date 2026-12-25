import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import emojiConstants from "../../constants/emojiConstants";
import NAV_LINKS from "../../constants/clientRouteLinks.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";
import SYSTEM from "../../../../shared/constants/system/systemConstants.js";

import useFetchGroupMemberData from "../../hooks/useFetchGroupMemberData";
import useApi from "../../hooks/api/useApi.jsx";
import { useGroupContext } from "../../context/GroupContext.jsx";
import { useGlobalError } from "../../context/ErrorContext.jsx";

import fetchGroupCurrency from "../../api/groups/fetchGroupCurrency.js";

import HelmetMetaTagsNetlify from "../../components/HelmetMetaTagsNetlify/HelmetMetaTagsNetlify";
import Spinner from "../../components/Spinner/Spinner";
import RouteButton from "../../components/InAppNavigation/RouteButton/RouteButton";
import DeleteResource from "../../components/DeleteResource/DeleteResource";
import InAppNavigationBar from "../../components/InAppNavigation/InAppNavigationBar/InAppNavigationBar";
import Emoji from "../../components/Emoji/Emoji.jsx";
import GroupMemberTotals from "../../components/GroupMemberDetails/GroupMemberTotals/UserTotals/GroupMemberTotals";
import GroupMemberName from "../../components/GroupMemberDetails/GroupMemberName/GroupMemberName";

import styles from "./GroupMemberDetailsPage.module.css";

const { COMMON_FIELDS } = COMMON_CONSTANTS;

const GroupMemberDetailsPage = () => {
  const { t } = useTranslation();
  const { showError } = useGlobalError();
  const { memberId } = useParams();
  const { activeGroupCode: groupCode } = useGroupContext();

  const { groupMemberData, isFetched: groupMemberDataIsFetched } =
    useFetchGroupMemberData(memberId);

  const {
    data: currencyData,
    isFetched: currencyInfoIsFetched,
    execute: executeFetchCurrency,
  } = useApi(fetchGroupCurrency);

  const groupCurrency = currencyData?.currency || null;

  useEffect(() => {
    if (groupCode && !currencyInfoIsFetched) {
      executeFetchCurrency({ [COMMON_FIELDS.GROUP_CODE]: groupCode }).catch(
        showError,
      );
    }
  }, [groupCode, currencyInfoIsFetched, executeFetchCurrency, showError]);

  // Set balance to 0 if it's less than or equal to BALANCE_THRESHOLD so balance is considered settled
  if (
    groupMemberData &&
    Math.abs(groupMemberData.balance) <= SYSTEM.BALANCE_THRESHOLD
  ) {
    groupMemberData.balance = 0;
  }

  const balanceClass =
    groupMemberData && groupMemberData.balance >= 0
      ? styles.positiveBalance
      : styles.negativeBalance;

  const isPageReady =
    groupMemberDataIsFetched && currencyInfoIsFetched && groupMemberData;

  return (
    <main>
      <HelmetMetaTagsNetlify title={t("groupmember-details-page-title")} />
      <InAppNavigationBar back={true} />

      {!isPageReady ? (
        <Spinner />
      ) : (
        <div className={styles.container}>
          <span className={styles.emoji}>
            <Emoji label='group member emoji' emoji={emojiConstants.member} />
          </span>

          <GroupMemberName memberId={memberId} />

          <h2>
            {t("groupmember-details-page-balance-header")}{" "}
            <span className={balanceClass}>
              {groupMemberData.balance.toFixed(2)}
              {groupCurrency}
            </span>
          </h2>

          <div className={styles.userBalances}>
            <GroupMemberTotals
              groupMemberData={groupMemberData}
              groupCurrency={groupCurrency}
            />
          </div>

          <div className={styles.transactionHistoryButton}>
            <RouteButton
              route={NAV_LINKS.MEMBERS.TRANSACTION_HISTORY(memberId)}
              buttonText={t(
                "groupmember-details-page-transactions-history-button-text",
              )}
              setPreviousRoute={true}
              margin='0px'
              endIcon={"history"}
            />
          </div>

          <div className={styles.deleteGroupMemberButton}>
            <DeleteResource resourceId={memberId} resourceType='members' />
          </div>
        </div>
      )}
    </main>
  );
};

export default GroupMemberDetailsPage;
