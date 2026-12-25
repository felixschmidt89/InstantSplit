import { useState, useCallback, useRef } from "react";

const useApi = (apiService) => {
  const [data, setData] = useState(null);
  const [isFetched, setIsFetched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const isRequestLocked = useRef(false);

  const execute = useCallback(
    async (payload) => {
      if (isRequestLocked.current) return;

      setError(null);
      setIsLoading(true);
      isRequestLocked.current = true;

      try {
        const result = await apiService(payload);
        setData(result);
        setIsFetched(true);
        setError(null);
        return result;
      } catch (requestError) {
        setError(requestError);
        setIsFetched(true);
        throw requestError;
      } finally {
        setIsLoading(false);
        isRequestLocked.current = false;
      }
    },
    [apiService],
  );

  return { data, isFetched, isLoading, error, execute, setData };
};

export default useApi;
