import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import emojiConstants from "../../constants/emojiConstants";

import HelmetMetaTagsNetlify from "../../components/HelmetMetaTagsNetlify/HelmetMetaTagsNetlify";
import Spinner from "../../components/Spinner/Spinner";
import InAppNavigationBar from "../../components/InAppNavigation/InAppNavigationBar/InAppNavigationBar";
import RenderPaymentDetails from "../../components/Payments/RenderPaymentDetails/RenderPaymentDetails";
import RenderResourceCreated from "../../components/RenderResourceCreated/RenderResourceCreated";
import Emoji from "../../components/Emoji/Emoji.jsx";
import RouteButton from "../../components/InAppNavigation/RouteButton/RouteButton";
import DeleteResource from "../../components/DeleteResource/DeleteResource";

import styles from "./PaymentDetailsPage.module.css";
import useFetchPaymentInfo from "../../hooks/useFetchPaymentInfo.jsx";
import useApi from "../../hooks/api/useApi.jsx";
import { useGlobalError } from "../../context/ErrorContext.jsx";
import { useGroupContext } from "../../context/GroupContext.jsx";
import fetchGroupCurrency from "../../api/groups/fetchGroupCurrency.js";
import NAV_LINKS from "../../constants/clientRouteLinks.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";

const { COMMON_FIELDS } = COMMON_CONSTANTS;

const PaymentDetailsPage = () => {
  const { t } = useTranslation();
  const { showError } = useGlobalError();
  const { paymentId } = useParams();
  const { activeGroupCode: groupCode } = useGroupContext();

  const { paymentInfo, isFetched: isPaymentLoaded } =
    useFetchPaymentInfo(paymentId);

  const {
    data: currencyData,
    isFetched: isCurrencyLoaded,
    execute: executeFetchCurrency,
  } = useApi(fetchGroupCurrency);

  const groupCurrency = currencyData?.currency || null;

  const isPageReady = isPaymentLoaded && isCurrencyLoaded;

  useEffect(() => {
    if (groupCode && !isCurrencyLoaded) {
      executeFetchCurrency({ [COMMON_FIELDS.GROUP_CODE]: groupCode }).catch(
        showError,
      );
    }
  }, [groupCode, isCurrencyLoaded, executeFetchCurrency, showError]);

  if (!isPageReady) {
    return <Spinner />;
  }

  return (
    <main>
      {/* TODO: dont use strings */}
      <HelmetMetaTagsNetlify title={t("payment-details-page-title")} />
      <InAppNavigationBar back={true} />
      <div className={styles.container}>
        <span className={styles.emoji}>
          <Emoji ariaLabel='payment emoji' emoji={emojiConstants.payment} />
        </span>
        <h1>
          {paymentInfo.amount.toFixed(2)} {groupCurrency}
        </h1>
        <div className={styles.detailsBox}>
          <RenderPaymentDetails
            groupCode={groupCode}
            paymentInfo={paymentInfo}
            groupCurrency={groupCurrency}
          />
          <RenderResourceCreated
            createdAt={paymentInfo.createdAt}
            updatedAt={paymentInfo.updatedAt}
          />
        </div>
        {/* TODO: dont use strings */}
        <RouteButton
          route={NAV_LINKS.PAYMENT.UPDATE(paymentId)}
          buttonText={t("payment-details-edit-payment-button-text")}
          setPreviousRoute={true}
          endIcon='edit'
        />
        <DeleteResource resourceId={paymentId} resourceType='payments' />
      </div>
    </main>
  );
};

export default PaymentDetailsPage;
