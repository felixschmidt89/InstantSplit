import { renderHook, waitFor } from "@testing-library/react";
import apiClient from "../api/axiosInstance.js";
import getStoredGroupCodesFromLocalStorage from "../utils/localStorage/getStoredGroupCodesFromLocalStorage.js";
import useGetStoredGroupsNames from "./useGetStoredGroupsNames.jsx";

jest.mock("../api/axiosInstance.js", () => ({ get: jest.fn() }));
jest.mock("../utils/localStorage/getStoredGroupCodesFromLocalStorage.js", () =>
  jest.fn(),
);
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});

describe("useGetStoredGroupsNames", () => {
  it("should return the stored groups without the active one", async () => {
    const trip = { groupCode: "A", name: "Trip" };
    const flat = { groupCode: "B", name: "Flat" };
    getStoredGroupCodesFromLocalStorage.mockReturnValue(["A", "B"]);
    apiClient.get.mockResolvedValue({ groups: [trip, flat] });

    const { result } = renderHook(() => useGetStoredGroupsNames("A"));

    await waitFor(() => expect(result.current.storedGroups).toEqual([flat]));
  });
});
