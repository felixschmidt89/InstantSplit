import API_HEADER_CONSTANTS from "../../../shared/constants/api/apiHeaderConstants.js";
import getActiveGroupCodeFromLocalStorage from "../utils/localStorage/getActiveGroupCodeFromLocalStorage.js";
import apiClient from "./axiosInstance.js";
import buildGroupConfig from "./buildGroupConfig.js";

jest.mock("../config/index.js", () => ({ API_URL: "" }));
jest.mock("../utils/localStorage/getActiveGroupCodeFromLocalStorage.js", () =>
  jest.fn(),
);

const { GROUPCODE } = API_HEADER_CONSTANTS.HEADERS;

describe("apiClient", () => {
  let sentGroupCode;

  beforeEach(() => {
    getActiveGroupCodeFromLocalStorage.mockReturnValue("ACTIVE");
    apiClient.defaults.adapter = async (config) => {
      sentGroupCode = config.headers.get(GROUPCODE);
      return { data: {}, status: 200, headers: {}, config };
    };
  });

  it("should send the group code the request names", async () => {
    await apiClient.get("/groups", buildGroupConfig("INVITED"));

    expect(sentGroupCode).toBe("INVITED");
  });

  it("should send the active group code when the request names none", async () => {
    await apiClient.get("/groups");

    expect(sentGroupCode).toBe("ACTIVE");
  });
});
