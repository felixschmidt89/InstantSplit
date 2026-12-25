import { useEffect } from "react";
import { Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import TermsAndConditionsSection from "../../Home/TermsAndConditionsSection/TermsAndConditionsSection";
import buttonStyles from "../../../constants/stylesConstants";

import NAV_LINKS from "../../../constants/clientRouteLinks.js";

import isGroupCodeInLocalStorageStoredGroupCodes from "../../../utils/localStorage/isGroupCodeInLocalStorageStoredGroupCodes.js";
import setActiveGroupCodeInLocalStorage from "../../../utils/localStorage/setActiveGroupCodeInLocalStorage.js";
import storeGroupCodeInLocalStorage from "../../../utils/localStorage/storeGroupCodeInLocalStorage.js";
import { useGroupContext } from "../../../context/GroupContext";

import styles from "./AcceptGroupInvitation.module.css";

const { INSTANT_SPLIT } = NAV_LINKS.STATIC;

const AcceptGroupInvitation = ({ groupCode }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setActiveGroupCode } = useGroupContext();

  const onInvitationAccept = () => {
    storeGroupCodeInLocalStorage(groupCode);
    setActiveGroupCodeInLocalStorage(groupCode);
    setActiveGroupCode(groupCode);

    navigate(INSTANT_SPLIT);
  };

  useEffect(() => {
    const isAlreadyGroupMember = Boolean(
      isGroupCodeInLocalStorageStoredGroupCodes(groupCode),
    );

    if (isAlreadyGroupMember) {
      setActiveGroupCodeInLocalStorage(groupCode);
      setActiveGroupCode(groupCode);
      navigate(INSTANT_SPLIT);
    }
  }, [groupCode, navigate, setActiveGroupCode]);

  return (
    <div className={styles.container}>
      <div className={styles.button}>
        <Button
          style={buttonStyles}
          onClick={onInvitationAccept}
          variant='outlined'>
          {t("join-group-button-text")}
        </Button>
      </div>

      <div className={styles.termsAndConditions}>
        <TermsAndConditionsSection />
      </div>
    </div>
  );
};

export default AcceptGroupInvitation;
