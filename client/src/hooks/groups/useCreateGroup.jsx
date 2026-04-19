import { useNavigate } from "react-router-dom";
import useApi from "../api/useApi";
import { useGroupContext } from "../../context/GroupContext";
import { useGlobalError } from "../../context/ErrorContext";
import createGroup from "../../api/groups/createGroup";
import NAV_LINKS from "../../constants/clientRouteLinks";
import storeGroupCodeInLocalStorage from "../../utils/localStorage/storeGroupCodeInLocalStorage";
import setActiveGroupCodeInLocalStorage from "../../utils/localStorage/setActiveGroupCodeInLocalStorage";
import setPreviousRouteInLocalStorage from "../../utils/localStorage/setPreviousRouteInLocalStorage";

const { MEMBERS } = NAV_LINKS;

const useCreateGroup = () => {
  const navigate = useNavigate();
  const { setActiveGroupCode } = useGroupContext();
  const { showError } = useGlobalError();

  const { trigger, isLoading } = useApi(createGroup);

  const handleCreate = async (groupName, currentPathname) => {
    try {
      const response = await trigger(groupName);

      const groupData = response?.data?.group;
      const groupCode = groupData?.groupCode;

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
