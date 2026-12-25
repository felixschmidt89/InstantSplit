import requestUpdateResource from "../api/common/requestUpdateResource.js";
import LOG_LEVELS from "../../../shared/constants/system/loggerConstants.js";
import debugLog from "../../../shared/utils/debug/debugLog.js";
import { useNavigate } from "react-router-dom";

const { INFO, ERROR } = LOG_LEVELS;

// TODO: Add resourceType to models and use it to validate resourceType in this hook
const useUpdateResource = (resourceType, resourceId, route, onSuccess) => {
  const navigate = useNavigate();
  const resourceTypeSingular = resourceType.slice(0, -1);

  const updateResource = async (payload) => {
    try {
      const response = await requestUpdateResource(
        resourceType,
        resourceId,
        payload,
      );

      debugLog(
        `Resource (${resourceType} ${resourceId}) updated.`,
        response,
        INFO,
      );

      if (onSuccess) {
        await onSuccess();
      }

      if (route) {
        navigate(route);
      }

      return response;
    } catch (updateError) {
      debugLog(
        `Error updating resource (${resourceType} ${resourceId}):`,
        updateError,
        ERROR,
      );
      throw updateError;
    }
  };

  return { updateResource, resourceTypeSingular };
};

export default useUpdateResource;
