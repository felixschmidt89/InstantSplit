// React and Third-Party Libraries
import { useTranslation } from "react-i18next";

// Components
import HelmetMetaTagsNetlify from "../../components/HelmetMetaTagsNetlify/HelmetMetaTagsNetlify";
import SettleExpenses from "../../components/SettleExpenses/SettleExpenses/SettleExpenses";
import InAppNavigationBar from "../../components/InAppNavigation/InAppNavigationBar/InAppNavigationBar";

import { useGroupContext } from "../../context/GroupContext.jsx";

// Styles
import styles from "./SettleExpensesPage.module.css";

function SettleExpensesPage() {
  const { t } = useTranslation();
  const { activeGroupCode } = useGroupContext();

  return (
    <main>
      <HelmetMetaTagsNetlify title={t("settle-expenses-page-title")} />
      <InAppNavigationBar back={true} />
      <div className={styles.container}>
        <h1>{t("settle-expenses-page-header")}</h1>
        <SettleExpenses key={activeGroupCode} />
      </div>
    </main>
  );
}

export default SettleExpensesPage;
