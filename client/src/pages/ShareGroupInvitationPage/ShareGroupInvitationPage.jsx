// React and Third-Party Libraries
import React from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

// Hooks
import useFetchGroupData from "../../hooks/useFetchGroupData";

// Component
import HelmetMetaTagsNetlify from "../../components/HelmetMetaTagsNetlify/HelmetMetaTagsNetlify";
import InAppNavigationBar from "../../components/InAppNavigation/InAppNavigationBar/InAppNavigationBar";
import ShareGroupInvitation from "../../components/ShareGroupInvitation/ShareGroupInvitation/ShareGroupInvitation";

// Constants
import NAV_LINKS from "../../constants/clientRouteLinks.js";

// Styles
import styles from "./ShareGroupInvitationPage.module.css";

const { GROUP } = NAV_LINKS;

// BASE URL
const baseUrl = import.meta.env.VITE_REACT_APP_BASE_URL;

const ShareGroupInvitationPage = () => {
  const { t } = useTranslation();
  const { groupCode } = useParams();
  const { groupData, isFetched } = useFetchGroupData(groupCode);

  // Making sure that page is not rendered prior to successful data fetching while also not breaking the design
  if (!groupData?.group) {
    return <main></main>;
  }

  const { name: groupName } = groupData.group;
  const invitationLinkDE = `${baseUrl}${GROUP.JOIN_DE(groupName, groupCode)}`;
  const invitationLinkEN = `${baseUrl}${GROUP.JOIN_EN(groupName, groupCode)}`;

  return (
    <main>
      <HelmetMetaTagsNetlify
        title={t("share-group-invitation-page-title", {
          groupName,
        })}
      />
      <InAppNavigationBar back={true} />

      {isFetched && (
        <div className={styles.container}>
          <h1>{t("share-group-invitation-page-header")}</h1>
          <ShareGroupInvitation
            groupName={groupName}
            invitationLinkDE={invitationLinkDE}
            invitationLinkEN={invitationLinkEN}
          />
        </div>
      )}
    </main>
  );
};

export default ShareGroupInvitationPage;
