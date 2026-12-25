import { IoArrowForwardOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";

import { useGroupContext } from "../../../context/GroupContext.jsx";
import ConfirmSettlementPayment from "../ConfirmSettlementPayment/ConfirmSettlementPayment.jsx";
import RenderReactIcon from "../../RenderReactIcon/RenderReactIcon.jsx";

import styles from "./RenderSettlementPaymentSuggestions.module.css";

const RenderSettlementPaymentSuggestions = ({
  //TODO: Drop Render in Component names
  settlements,
  groupCurrency,
  onPaymentFail,
}) => {
  const { t } = useTranslation();
  const { getMemberName } = useGroupContext();

  return (
    <div className={styles.container}>
      <ul>
        {settlements.map(({ _id, debtor, creditor, amount }) => (
          <li key={_id} className={styles.paymentSuggestions}>
            <div className={styles.makerAndRecipient}>
              <span
                className={styles.paymentMaker}
                aria-label={`Payment maker name`}>
                {getMemberName(debtor)}{" "}
              </span>
              <span className={styles.paymentTo}>
                <RenderReactIcon
                  icon={IoArrowForwardOutline}
                  translateY={0.2}
                />
              </span>{" "}
              <span
                aria-label={`Payment recipient name`}
                className={styles.paymentRecipient}>
                {getMemberName(creditor)}
              </span>
              <div className={styles.amount}>
                <span className={styles.dueKey}>
                  {t("render-settlement-payment-suggestions-due")}:
                </span>
                <span
                  className={styles.settlementAmount}
                  aria-label={`Settlement payment amount`}>
                  {amount.toFixed(2)}
                </span>
                <span className={styles.currency}>{groupCurrency}</span>
              </div>
            </div>
            <div className={styles.confirm}>
              <ConfirmSettlementPayment
                settlementId={_id}
                debtor={debtor}
                creditor={creditor}
                amount={amount}
                groupCurrency={groupCurrency}
                onPaymentFail={onPaymentFail}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RenderSettlementPaymentSuggestions;
