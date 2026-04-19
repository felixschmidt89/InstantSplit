import { useEffect } from "react";
import fetchGroupCurrency from "../api/groups/fetchGroupCurrency.js";
import useGroupApi from "./api/useGroupApi.jsx";

const useFetchGroupCurrency = () => {
  const { data, isFetched, isLoading, error, execute } =
    useGroupApi(fetchGroupCurrency);

  const groupCurrency = data?.currency || null;

  useEffect(() => {
    if (!isFetched) {
      execute();
    }
  }, [isFetched, execute]);

  return {
    groupCurrency,
    isFetched,
    isLoading,
    error,
  };
};

export default useFetchGroupCurrency;
