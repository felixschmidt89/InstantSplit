import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useGroupContext } from "../../../../context/GroupContext.jsx";
import Emoji from "../../../Emoji/Emoji.jsx";
import LOG_LEVELS from "../../../../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../../../../shared/utils/debug/debugLog.js";
import emojiConstants from "../../../../constants/emojiConstants.jsx";

import NAV_LINKS from "../../../../constants/clientRouteLinks.js";

import styles from "./GroupExpense.module.css";

const { INFO } = LOG_LEVELS;

const GroupExpense = ({ item, groupCurrency }) => {
  const { t } = useTranslation();

  const { getMemberName, groupMembers } = useGroupContext();

  const payerIdentifier = item.payer?._id || item.payer;
  const payerName = getMemberName(payerIdentifier);

  const doesEveryMemberBenefit =
    groupMembers && item.beneficiaries.length === groupMembers.length;

  debugLog(
    "Rendering expense item",
    { itemId: item.itemId, payer: payerName },
    INFO,
  );

  return (
    <Link
      to={NAV_LINKS.EXPENSE.DETAILS(item.itemId)}
      className={styles.expense}>
      <div className={styles.leftColumn}>
        <span className={styles.expenseEmoji}>
          <Emoji ariaLabel='expense emoji' emoji={emojiConstants.expense} />
        </span>

        {doesEveryMemberBenefit && (
          <span className={styles.forAll}>
            {t("render-group-expense-for-all-badge")}
          </span>
        )}

        <span className={styles.expenseInfo}>
          {item.description}
          {": "}
          <span className={styles.payer}> {payerName}</span>
        </span>
      </div>

      <div className={styles.rightColumn}>
        <div className={styles.expenseAmount}>
          {item.amount.toFixed(2)}
          {groupCurrency}
        </div>
      </div>
    </Link>
  );
};

export default GroupExpense;
