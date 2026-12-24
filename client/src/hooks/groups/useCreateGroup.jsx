import { useNavigate } from "react-router-dom";
import useApi from "../api/useApi";
import { useGroupContext } from "../../context/GroupContext";
import { useGlobalError } from "../../context/ErrorContext";
import createGroup from "../../api/groups/createGroup";
import NAV_LINKS from "../../constants/clientRouteLinks";
import GROUP_CONSTANTS from "../../../../shared/constants/models/groupConstants.js";
import COMMON_CONSTANTS from "../../../../shared/constants/models/commonConstants.js";
import storeGroupCodeInLocalStorage from "../../utils/localStorage/storeGroupCodeInLocalStorage";
import setActiveGroupCodeInLocalStorage from "../../utils/localStorage/setActiveGroupCodeInLocalStorage";
import setPreviousRouteInLocalStorage from "../../utils/localStorage/setPreviousRouteInLocalStorage";

const { MEMBERS } = NAV_LINKS;
const { GROUP_FIELDS } = GROUP_CONSTANTS;
const { COMMON_FIELDS } = COMMON_CONSTANTS;

const useCreateGroup = () => {
  const navigate = useNavigate();
  const { setActiveGroupCode } = useGroupContext();
  const { showError } = useGlobalError();
  const { execute, isLoading } = useApi(createGroup);

  const handleCreate = async (groupName, currentPathname) => {
    try {
      const response = await execute({
        [GROUP_FIELDS.NAME]: groupName,
      });

      if (!response) return;

      const groupCode = response.data?.group?.[COMMON_FIELDS.GROUP_CODE];

      if (!groupCode) {
        // TODO: Make this const
        throw new Error("MISSING_GROUP_CODE_FROM_SERVER");
      }

      storeGroupCodeInLocalStorage(groupCode);
      setActiveGroupCodeInLocalStorage(groupCode);
      setPreviousRouteInLocalStorage(currentPathname);
      setActiveGroupCode(groupCode);

      navigate(MEMBERS.CREATE(groupCode));
    } catch (error) {
      showError(error);
    }
  };

  return { handleCreate, isLoading };
};

export default useCreateGroup;
