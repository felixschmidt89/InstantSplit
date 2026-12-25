import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import debugLog from "../../../shared/utils/debug/debugLog.js";
import apiGet from "../api/utils/apiGet.js";
import API_ROUTES from "../../../shared/constants/api/apiRouteConstants.js";

const useFetchGroupMemberData = (memberId) => {
  const { t } = useTranslation();
  const [groupMemberData, setGroupMemberData] = useState(null);
  const [isFetched, setIsFetched] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGroupMemberData = async () => {
      try {
        const response = await apiGet(
          `/${API_ROUTES.MEMBERS.BASE}/${memberId}`,
        );
        const groupMemberData = response.member;
        debugLog("Group member data fetched:", groupMemberData);
        setGroupMemberData(groupMemberData);
        setIsFetched(true);
      } catch (error) {
        debugLog("Error fetching group member data:", error);
        setError(t("generic-error-message"));
      }
    };

    fetchGroupMemberData();
  }, [memberId, t]);

  return { groupMemberData, isFetched, error };
};

export default useFetchGroupMemberData;
