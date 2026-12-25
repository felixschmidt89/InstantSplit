import { useTranslation } from "react-i18next";

// Constants and Utils
import emojiConstants from "../../../constants/emojiConstants";

// Components
import DeleteResource from "../../DeleteResource/DeleteResource";
import Emoji from "../../Emoji/Emoji.jsx";
import RenderDataAttributeWithAriaLabel from "../../RenderDataAttributeWithAriaLabel/RenderDataAttributeWithAriaLabel";
import LinkToPage from "../../InAppNavigation/LinkToPage/LinkToPage";

import NAV_LINKS from "../../../constants/clientRouteLinks.js";

// Styles
import styles from "./RenderGroupMemberPayment.module.css";

const RenderGroupMemberPayment = ({
  item,
  onDeleteResource,
  groupCurrency,
}) => {
  const { t } = useTranslation();

  if (!item?.maker?.name || !item?.recipient?.name) {
    return null;
  }

  return (
    <div className={styles.payments}>
      {/* Left Column */}
      <div className={styles.leftColumn}>
        <span className={styles.paymentEmoji}>
          <Emoji ariaLabel={"payment emoji"} emoji={emojiConstants.payment} />
        </span>
        <ul>
          <li>
            <span className={styles.key}>
              {t("groupmember-transaction-history-payment-by-key")}:{" "}
            </span>
            <RenderDataAttributeWithAriaLabel
              attribute={item.maker.name}
              ariaLabel={"name of the payment maker"}
            />
          </li>
          <li>
            <span className={styles.key}>
              {t("groupmember-transaction-history-payment-to-key")}:{" "}
            </span>
            <RenderDataAttributeWithAriaLabel
              attribute={item.recipient.name}
              ariaLabel={"name of the payment recipient"}
            />
          </li>
          <li>
            <span className={styles.key}>
              {t("groupmember-transaction-history-created-key")}:{" "}
            </span>
            <RenderDataAttributeWithAriaLabel
              attribute={new Date(item.createdAt).toLocaleString()}
              ariaLabel={"payment creation date"}
            />
          </li>
          {item.createdAt !== item.updatedAt && (
            <li>
              <span className={styles.key}>
                {t("groupmember-transaction-history-changed-key")}:{" "}
              </span>
              <RenderDataAttributeWithAriaLabel
                attribute={new Date(item.updatedAt).toLocaleString()}
                ariaLabel={"payment last update date"}
              />
            </li>
          )}
        </ul>
      </div>

      {/* Right Column */}
      <ul className={styles.rightColumn}>
        <li className={styles.amountLine}>
          <div className={styles.paymentAmount}>
            <div>
              <RenderDataAttributeWithAriaLabel
                attribute={item.amount?.toFixed(2) || "0.00"}
                ariaLabel={"payment amount"}
              />
              <span>{groupCurrency}</span>
            </div>
          </div>
        </li>
        <li className={styles.actionLine}>
          <LinkToPage
            to={NAV_LINKS.PAYMENT.UPDATE(item._id)}
            setNestedPreviousRoute={true}
            color='var(--color-signal)'
            hoverColor='var(--color-signal-dark'>
            {t("groupmember-transaction-history-edit-link")}
          </LinkToPage>
        </li>
        <li className={styles.actionLine}>
          <DeleteResource
            resourceId={item._id}
            resourceType={"payments"}
            onDeleteResource={onDeleteResource}
            isButton={false}
            navigateOnDelete={false}
            showResourceType={false}
          />
        </li>
      </ul>
    </div>
  );
};

export default RenderGroupMemberPayment;
