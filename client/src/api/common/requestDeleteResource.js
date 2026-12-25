import apiDelete from "../utils/apiDelete.js";

const requestDeleteResource = ({ resourceType, resourceId }) =>
  apiDelete(`/${resourceType}/${resourceId}`);

export default requestDeleteResource;
