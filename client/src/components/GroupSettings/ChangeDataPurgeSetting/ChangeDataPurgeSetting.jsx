import { useState } from "react";
import { FormControlLabel, Switch } from "@mui/material";
import { useTranslation } from "react-i18next";

import styles from "./ChangeDataPurgeSetting.module.css";
import { useGlobalError } from "../../../context/ErrorContext.jsx";
import changeDataPurgeSetting from "../../../api/groups/changeDataPurgeSetting.js";
import useApi from "../../../hooks/api/useApi.jsx";
import { devLog } from "../../../utils/errorUtils";
import SYSTEM from "../../../../../shared/constants/system/systemConstants.js";

const ChangeDataPurgeSetting = ({ groupCode, dataPurgeEnabled }) => {
  const { t } = useTranslation();
  const { showError } = useGlobalError();

  const { execute, isLoading } = useApi(changeDataPurgeSetting);

  const [error, setError] = useState(null);
  const [isActive, setIsActive] = useState(dataPurgeEnabled);

  const handleToggleClick = async () => {
    if (isLoading) return;

    try {
      const updatedIsActive = !isActive;

      await execute({
        groupCode,
        dataPurgeEnabled: updatedIsActive,
      });

      setIsActive(updatedIsActive);
    } catch (apiError) {
      const errorMessage = t("generic-error-message");
      setError(errorMessage);
      devLog("Error updating inactive group data purge setting:", apiError);
      showError(errorMessage);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.header}>{t("change-data-purge-setting-header")}</h2>

      <div className={styles.box}>
        <p className={styles.explanation}>
          {t("change-data-purge-setting-explanation", {
            days: SYSTEM.GROUP_INACTIVITY_THRESHOLD_DAYS,
          })}
        </p>

        <form onSubmit={handleToggleClick} className={styles.toggle}>
          <FormControlLabel
            value='bottom'
            control={
              <Switch
                checked={isActive}
                onChange={handleToggleClick}
                size='small'
              />
            }
          />
        </form>
      </div>
    </div>
  );
};

export default ChangeDataPurgeSetting;
