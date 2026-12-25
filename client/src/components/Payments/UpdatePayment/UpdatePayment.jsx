import { useState, useEffect } from "react";
import { Button } from "@mui/material";
import { IoArrowDownOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import styles from "./UpdatePayment.module.css";
import NAV_LINKS from "../../../constants/clientRouteLinks";
import { useGroupContext } from "../../../context/GroupContext";
import { useGlobalError } from "../../../context/ErrorContext.jsx";
import requestUpdateResource from "../../../api/common/requestUpdateResource.js";
import { devLog, handleApiErrors } from "../../../utils/errorUtils";
import PaymentAmountInput from "../PaymentAmountInput/PaymentAmountInput";
import PaymentMakerSelect from "../PaymentMakerSelect/PaymentMakerSelect";
import emojiConstants from "../../../constants/emojiConstants";
import Emoji from "../../Emoji/Emoji.jsx";
import RenderReactIcon from "../../RenderReactIcon/RenderReactIcon";
import PaymentRecipientSelect from "../PaymentRecipientSelect/PaymentRecipientSelect";
import STYLES from "../../../constants/stylesConstants";
import SYSTEM from "../../../../../shared/constants/system/systemConstants.js";
import API_ROUTES from "../../../../../shared/constants/api/apiRouteConstants.js";
import PAYMENT_CONSTANTS from "../../../../../shared/constants/models/paymentConstants.js";

const { INSTANT_SPLIT } = NAV_LINKS.STATIC;
const { PAYMENTS } = API_ROUTES;
const { PAYMENT_FIELDS } = PAYMENT_CONSTANTS;
const buttonStyles = STYLES;

const UpdatePayment = ({ paymentDetails, navigateTo = INSTANT_SPLIT }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { showError } = useGlobalError();
  const { groupMembers } = useGroupContext();

  const {
    _id: paymentId,
    amount: storedPaymentAmount,
    maker: { _id: storedPaymentMakerId },
    recipient: { _id: storedPaymentRecipientId },
  } = paymentDetails;

  const [paymentAmount, setPaymentAmount] = useState(storedPaymentAmount);
  const [paymentMakerId, setPaymentMakerId] = useState(storedPaymentMakerId);
  const [paymentRecipientId, setPaymentRecipientId] = useState(
    storedPaymentRecipientId,
  );
  const [formChanged, setFormChanged] = useState(false);
  const [error, setError] = useState(null);

  const isSubmitButtonVisible =
    formChanged &&
    paymentAmount >= SYSTEM.MINIMUM_VALID_TRANSACTION_AMOUNT &&
    paymentMakerId &&
    paymentRecipientId;

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (paymentMakerId === paymentRecipientId) {
      showError(
        t(
          "payments-router-conflict-error--payment-maker-and-recipient-can't-be-the-same-person",
        ),
      );
      return;
    }

    try {
      const response = await requestUpdateResource(PAYMENTS.BASE, paymentId, {
        [PAYMENT_FIELDS.AMOUNT]: paymentAmount,
        [PAYMENT_FIELDS.MAKER]: paymentMakerId,
        [PAYMENT_FIELDS.RECIPIENT]: paymentRecipientId,
      });

      devLog("Payment updated:", response);
      navigate(navigateTo);
    } catch (apiError) {
      if (apiError.response) {
        handleApiErrors(apiError, setError, "payments", showError, t);
      } else {
        const genericMessage = t("generic-error-message");
        setError(genericMessage);
        devLog("Error updating payment:", apiError);
        showError(genericMessage);
      }
    }
  };

  useEffect(() => {
    const hasChanged =
      paymentAmount !== storedPaymentAmount ||
      paymentMakerId !== storedPaymentMakerId ||
      paymentRecipientId !== storedPaymentRecipientId;

    setFormChanged(hasChanged);
  }, [
    paymentAmount,
    paymentMakerId,
    paymentRecipientId,
    storedPaymentAmount,
    storedPaymentMakerId,
    storedPaymentRecipientId,
  ]);

  return (
    <form onSubmit={handleFormSubmit} className={styles.form}>
      <PaymentAmountInput
        paymentAmount={paymentAmount}
        onAmountChange={setPaymentAmount}
        isUpdate
      />

      <PaymentMakerSelect
        paymentMakerName={paymentMakerId}
        onPaymentMakerChange={setPaymentMakerId}
        groupMembers={groupMembers}
        isUpdate
      />

      <div className={styles.emojis}>
        <Emoji ariaLabel='payment emoji' emoji={emojiConstants.payment} />
        <RenderReactIcon
          icon={IoArrowDownOutline}
          size={1.6}
          scale={1.4}
          translateX={0.1}
          translateY={0.25}
        />
      </div>

      <PaymentRecipientSelect
        paymentRecipientName={paymentRecipientId}
        onRecipientChange={setPaymentRecipientId}
        groupMembers={groupMembers}
        isUpdate
      />

      <div className={styles.buttonContainer}>
        {isSubmitButtonVisible && (
          <Button style={buttonStyles} variant='contained' type='submit'>
            {t("update-payment-button-text")}
          </Button>
        )}
      </div>
    </form>
  );
};

export default UpdatePayment;
