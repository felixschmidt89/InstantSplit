import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IoArrowDownOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

import styles from "./CreatePayment.module.css";
import { useGroupContext } from "../../../context/GroupContext";
import { useGlobalError } from "../../../context/ErrorContext.jsx";
import NAV_LINKS from "../../../constants/clientRouteLinks";
import STYLES from "../../../constants/stylesConstants";
import emojiConstants from "../../../constants/emojiConstants";

import useApi from "../../../hooks/api/useApi";
import createPayment from "../../../api/payments/createPayment";

import PaymentAmountInput from "../PaymentAmountInput/PaymentAmountInput";
import PaymentMakerSelect from "../PaymentMakerSelect/PaymentMakerSelect";
import PaymentRecipientSelect from "../PaymentRecipientSelect/PaymentRecipientSelect";
import RenderReactIcon from "../../RenderReactIcon/RenderReactIcon";
import Emoji from "../../Emoji/Emoji.jsx";

const { INSTANT_SPLIT } = NAV_LINKS.STATIC;

const CreatePayment = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showError } = useGlobalError();
  const { activeGroupCode, groupMembers } = useGroupContext();

  const [amount, setAmount] = useState("");
  const [maker, setMaker] = useState("");
  const [recipient, setRecipient] = useState("");

  const { execute, isLoading } = useApi(createPayment);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (maker === recipient) {
      showError(
        t(
          "payments-router-conflict-error--payment-maker-and-recipient-can't-be-the-same-person",
        ),
      );
      return;
    }

    const payload = {
      groupCode: activeGroupCode,
      maker,
      recipient,
      amount,
    };

    try {
      await execute(payload);
      navigate(INSTANT_SPLIT);
    } catch (apiError) {
      showError(apiError);
    }
  };

  const isFormValid = amount && maker && recipient;

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      <PaymentAmountInput paymentAmount={amount} onAmountChange={setAmount} />

      <PaymentMakerSelect
        paymentMakerName={maker}
        onPaymentMakerChange={setMaker}
        groupMembers={groupMembers}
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
        paymentRecipientName={recipient}
        onRecipientChange={setRecipient}
        groupMembers={groupMembers}
      />

      <div className={styles.buttonContainer}>
        <Button
          style={STYLES}
          variant='contained'
          type='submit'
          disabled={isLoading || !isFormValid}>
          {isLoading ? t("common-loading") : t("create-payment-button-text")}
        </Button>
      </div>
    </form>
  );
};

export default CreatePayment;
