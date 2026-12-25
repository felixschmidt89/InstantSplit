import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import paySettlement from "../../../api/settlements/paySettlement.js";
import { useGlobalError } from "../../../context/ErrorContext.jsx";
import { useGroupContext } from "../../../context/GroupContext.jsx";
import useApi from "../../../hooks/api/useApi.jsx";
import useConfirmationModalLogicAndActions from "../../../hooks/useConfirmationModalLogicAndActions.jsx";
import setStoredViewInLocalStorage from "../../../utils/localStorage/setStoredViewInLocalStorage.js";
import CLIENT_STATIC_ROUTES from "../../../constants/clientStaticRoutesConstants.js";
import emojiConstants from "../../../constants/emojiConstants.jsx";
import VIEWS from "../../../constants/viewConstants.js";
import ConfirmationModal from "../../ConfirmationModal/ConfirmationModal.jsx";
import Emoji from "../../Emoji/Emoji.jsx";
import COMMON_CONSTANTS from "../../../../../shared/constants/models/commonConstants.js";
import SETTLEMENT_CONSTANTS from "../../../../../shared/constants/models/settlementConstants.js";

import styles from "./ConfirmSettlementPayment.module.css";

const { INSTANT_SPLIT } = CLIENT_STATIC_ROUTES;
const { COMMON_FIELDS } = COMMON_CONSTANTS;
const { SETTLEMENT_FIELDS } = SETTLEMENT_CONSTANTS;

const ConfirmSettlementPayment = ({
  settlementId,
  debtor,
  creditor,
  amount,
  groupCurrency,
  onPaymentFail,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { showError } = useGlobalError();
  const { activeGroupCode, getMemberName } = useGroupContext();
  const { execute, isLoading } = useApi(paySettlement);

  const handleSettlementPaymentConfirmation = async () => {
    try {
      await execute({
        settlementId,
        [COMMON_FIELDS.GROUP_CODE]: activeGroupCode,
        [SETTLEMENT_FIELDS.DEBTOR]: debtor,
        [SETTLEMENT_FIELDS.CREDITOR]: creditor,
        [SETTLEMENT_FIELDS.AMOUNT]: amount,
      });

      setStoredViewInLocalStorage(VIEWS.BALANCES);
      navigate(INSTANT_SPLIT);
    } catch (error) {
      showError(error);
      onPaymentFail();
    }
  };

  const {
    isConfirmationVisible,
    handleConfirmation,
    handleShowConfirmation,
    handleHideConfirmation,
  } = useConfirmationModalLogicAndActions(handleSettlementPaymentConfirmation);

  return (
    <div className={styles.container}>
      <div
        className={styles.confirm}
        onClick={isLoading ? undefined : handleShowConfirmation}>
        <Emoji
          ariaLabel='payment emoji'
          emoji={emojiConstants.payment}
          shrinkOnSmallDevices
        />
        <span className={styles.confirmText}>
          {t("confirm-settlement-payment-button")}
        </span>
      </div>
      {isConfirmationVisible && (
        <ConfirmationModal
          message={t("confirm-settlement-payment-message", {
            paymentMakerName: getMemberName(debtor),
            paymentAmount: amount.toFixed(2),
            groupCurrency,
            paymentRecipientName: getMemberName(creditor),
          })}
          onConfirm={handleConfirmation}
          onCancel={handleHideConfirmation}
          isVisible
        />
      )}
    </div>
  );
};

export default ConfirmSettlementPayment;
