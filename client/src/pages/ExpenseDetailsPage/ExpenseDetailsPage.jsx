import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useGroupContext } from "../../context/GroupContext";
import { useGlobalError } from "../../context/ErrorContext.jsx";
import useFetchExpenseInfo from "../../hooks/useFetchExpenseInfo";
import useApi from "../../hooks/api/useApi.jsx";

import fetchGroupCurrency from "../../api/groups/fetchGroupCurrency.js";

import HelmetMetaTagsNetlify from "../../components/HelmetMetaTagsNetlify/HelmetMetaTagsNetlify";
import Spinner from "../../components/Spinner/Spinner";
import RouteButton from "../../components/InAppNavigation/RouteButton/RouteButton";
import RenderExpenseBeneficiaries from "../../components/Expenses/RenderExpenseBeneficiaries/RenderExpenseBeneficiaries";
import RenderExpenseDetails from "../../components/Expenses/RenderExpenseDetails/RenderExpenseDetails";
import RenderResourceCreated from "../../components/RenderResourceCreated/RenderResourceCreated";
import DeleteResource from "../../components/DeleteResource/DeleteResource";
import InAppNavigation from "../../components/InAppNavigation/InAppNavigationBar/InAppNavigationBar";
import Emoji from "../../components/Emoji/Emoji.jsx";

import NAV_LINKS from "../../constants/clientRouteLinks.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";
import emojiConstants from "../../constants/emojiConstants";
import LOG_LEVELS from "../../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../../shared/utils/debug/debugLog";

import styles from "./ExpenseDetailsPage.module.css";

const { INFO } = LOG_LEVELS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const ExpenseDetailsPage = () => {
  const { t } = useTranslation();
  const { showError } = useGlobalError();
  const { expenseId } = useParams();

  const {
    activeGroupCode: groupCode,
    groupMembers,
    isFetched: groupMembersIsFetched,
  } = useGroupContext();

  const {
    data: currencyData,
    isFetched: currencyInfoIsFetched,
    execute: executeFetchCurrency,
  } = useApi(fetchGroupCurrency);

  const { expenseInfo, isFetched: expenseInfoIsFetched } =
    useFetchExpenseInfo(expenseId);

  const groupCurrency = currencyData?.currency || null;

  useEffect(() => {
    if (groupCode && !currencyInfoIsFetched) {
      executeFetchCurrency({ [COMMON_FIELDS.GROUP_CODE]: groupCode }).catch(
        showError,
      );
    }
  }, [groupCode, currencyInfoIsFetched, executeFetchCurrency, showError]);

  debugLog("ExpenseInfo fetched", { expenseInfo }, INFO);
  debugLog("Group currency fetched:", { currencyInfoIsFetched }, INFO);
  debugLog("Group members fetched", { count: groupMembers?.length }, INFO);

  const isPageLoading =
    !expenseInfoIsFetched ||
    !currencyInfoIsFetched ||
    !groupMembersIsFetched ||
    !expenseInfo;

  const allGroupMembersBenefitFromExpense =
    groupMembers?.length === expenseInfo?.beneficiaries?.length;

  return (
    <main>
      <HelmetMetaTagsNetlify title={t("expense-details-page-title")} />
      <InAppNavigation back={true} />

      {isPageLoading ? (
        <Spinner />
      ) : (
        <div className={styles.container}>
          <div className={styles.emoji}>
            <Emoji ariaLabel={"expense emoji"} emoji={emojiConstants.expense} />
          </div>

          <h1>{expenseInfo.description}</h1>

          <div className={styles.detailsBox}>
            <RenderExpenseDetails
              expenseInfo={expenseInfo}
              groupCurrency={groupCurrency}
              expenseAmountPerBeneficiary={expenseInfo.amountPerBeneficiary}
              expenseBeneficiaries={expenseInfo.beneficiaries}
            />
            <RenderExpenseBeneficiaries
              expenseBeneficiaries={expenseInfo.beneficiaries}
              allGroupMembersBenefitFromExpense={
                allGroupMembersBenefitFromExpense
              }
            />
            <RenderResourceCreated
              createdAt={expenseInfo.createdAt}
              updatedAt={expenseInfo.updatedAt}
            />
          </div>

          <RouteButton
            route={NAV_LINKS.EXPENSE.UPDATE(expenseId)}
            buttonText={t("expense-details-edit-expense-button-text")}
            setPreviousRoute={true}
            endIcon={"edit"}
          />
          <DeleteResource resourceId={expenseId} resourceType='expenses' />
        </div>
      )}
    </main>
  );
};

export default ExpenseDetailsPage;
