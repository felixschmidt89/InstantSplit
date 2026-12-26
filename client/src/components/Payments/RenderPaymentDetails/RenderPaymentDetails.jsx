// React and Third-Party Libraries
import { useTranslation } from "react-i18next";

// Styles
import styles from "./RenderPaymentDetails.module.css";

/**
 * Renders payment details including payment amount, maker, and recipient.
 *
 * @param {Object} props - The component props.
 * @param {Object} props.paymentInfo - Payment information.
 * @param {number} props.paymentInfo.amount - The amount of the payment.
 * @param {Object} props.paymentInfo.maker - The user who made the payment.
 * @param {Object} props.paymentInfo.recipient - The user who received the payment.

 * @returns {JSX.Element} React component. */
const RenderPaymentDetails = ({ paymentInfo }) => {
  const { t } = useTranslation();

  return (
    <div className={styles.detailsContainer}>
      <ul className={styles.paymentDetails}>
        <li className={styles.listItem}>
          <span className={styles.key}>
            {t("render-payment-details-paid-by")}:
          </span>
          <span className={styles.userName}>{paymentInfo.maker.name}</span>
        </li>
        <li className={styles.listItem}>
          <span className={styles.key}>
            {t("render-payment-details-paid-to")}:
          </span>
          <span className={styles.userName}>{paymentInfo.recipient.name}</span>
        </li>
      </ul>
    </div>
  );
};

export default RenderPaymentDetails;
