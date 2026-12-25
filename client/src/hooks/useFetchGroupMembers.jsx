import { useState, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";
import fetchGroupMembers from "../api/members/fetchGroupMembers.js";
import debugLog from "../../../shared/utils/debug/debugLog.js";
import usePolling from "./usePolling.jsx";

const { LOG_ERROR } = LOG_LEVELS;

const useFetchGroupMembers = (groupCode) => {
  const { t } = useTranslation();

  const [groupMembers, setGroupMembers] = useState([]);
  const [isFetched, setIsFetched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const runningRequestRef = useRef(null);
  const currentGroupCodeRef = useRef(groupCode);

  const getMembers = useCallback(
    async (isPolling = false) => {
      if (!groupCode || groupCode !== currentGroupCodeRef.current) return;
      if (isPolling && runningRequestRef.current) return;

      const request = {};
      runningRequestRef.current = request;

      try {
        const response = await fetchGroupMembers(groupCode);

        if (runningRequestRef.current !== request) return;

        // Renamed from response.users to response.members
        if (response?.members) {
          setGroupMembers(response.members);
          setIsFetched(true);
        }

        setError(null);
      } catch (err) {
        if (runningRequestRef.current !== request) return;

        debugLog(
          "Hook Error: useFetchGroupMembers",
          { error: err.message },
          LOG_ERROR,
        );

        if (!isPolling) {
          setError(t("generic-error-message"));
        }
      } finally {
        if (runningRequestRef.current === request) {
          setIsLoading(false);
          runningRequestRef.current = null;
        }
      }
    },
    [groupCode, t],
  );

  // Drops the previous group's members and its running request on a group switch.
  useEffect(() => {
    if (groupCode === currentGroupCodeRef.current) return;

    currentGroupCodeRef.current = groupCode;
    runningRequestRef.current = null;
    setGroupMembers([]);
    setIsFetched(false);
    setIsLoading(false);
    setError(null);
  }, [groupCode]);

  useEffect(() => {
    if (groupCode && !isFetched) {
      setIsLoading(true);
      if (!runningRequestRef.current) getMembers(false);
    }
  }, [groupCode, getMembers, isFetched]);

  usePolling(() => getMembers(true));

  return {
    groupMembers,
    isFetched,
    isLoading,
    error,
    refetch: getMembers,
  };
};

export default useFetchGroupMembers;
