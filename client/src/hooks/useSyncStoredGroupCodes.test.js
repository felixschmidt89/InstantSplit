import { renderHook, waitFor } from "@testing-library/react";
import validateGroupCode from "../api/groups/validateGroupCode.js";
import deleteGroupCodeFromLocalStorage from "../utils/localStorage/deleteGroupCodeFromLocalStorage.js";
import getStoredGroupCodesFromLocalStorage from "../utils/localStorage/getStoredGroupCodesFromLocalStorage.js";
import useSyncStoredGroupCodes from "./useSyncStoredGroupCodes.jsx";

const mockSetStoredGroupCodes = jest.fn();

jest.mock("../api/groups/validateGroupCode.js", () => jest.fn());
jest.mock("../utils/localStorage/deleteGroupCodeFromLocalStorage.js", () =>
  jest.fn(),
);
jest.mock("../utils/localStorage/getStoredGroupCodesFromLocalStorage.js", () =>
  jest.fn(),
);
jest.mock("../context/GroupContext", () => ({
  useGroupContext: () => ({ setStoredGroupCodes: mockSetStoredGroupCodes }),
}));

describe("useSyncStoredGroupCodes", () => {
  it("should remove only the group the server doesn't know", async () => {
    getStoredGroupCodesFromLocalStorage.mockReturnValue([
      "EXISTING",
      "DELETED",
      "UNCHECKED",
    ]);
    validateGroupCode.mockImplementation(async ({ groupCode }) => {
      if (groupCode === "UNCHECKED") throw new Error("offline");
      return { exists: groupCode === "EXISTING" };
    });

    renderHook(() => useSyncStoredGroupCodes());

    await waitFor(() => expect(mockSetStoredGroupCodes).toHaveBeenCalled());
    expect(deleteGroupCodeFromLocalStorage.mock.calls).toEqual([["DELETED"]]);
  });
});
