import apiPost from "../utils/apiPost.js";
import API_ROUTES from "../../../../shared/constants/api/apiRouteConstants.js";
import PAYLOAD_KEYS from "../../../../shared/constants/api/payloadKeyConstants.js";
import GROUP_CONSTANTS from "../../../../shared/constants/models/groupConstants.js";

const { GROUPS } = API_ROUTES;
const { GROUP_KEYS } = PAYLOAD_KEYS;
const { GROUP_FIELDS } = GROUP_CONSTANTS;

const createGroup = (payload) => {
  const { [GROUP_FIELDS.NAME]: name } = payload;

  const requestBody = {
    [GROUP_KEYS.NAME]: name,
  };

  return apiPost(`/${GROUPS.BASE}`, requestBody);
};

export default createGroup;
