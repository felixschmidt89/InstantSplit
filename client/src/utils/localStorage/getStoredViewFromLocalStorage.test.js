import LOCAL_STORAGE_KEYS from "../../constants/localStorageConstants.js";

import VIEWS from "../../constants/viewConstants.js";
import getLocalStorageKey from "./getLocalStorageKey.js";
import getStoredViewFromLocalStorage from "./getStoredViewFromLocalStorage.js";

jest.mock("./getLocalStorageKey.js");

describe("getStoredViewFromLocalStorage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return the value from the primary 'VIEW' key", () => {
    getLocalStorageKey.mockImplementation((key) => {
      if (key === LOCAL_STORAGE_KEYS.VIEW) return VIEWS.HISTORY;
      return null;
    });

    const result = getStoredViewFromLocalStorage();

    expect(result).toBe(VIEWS.HISTORY);
    expect(getLocalStorageKey).toHaveBeenCalledWith(LOCAL_STORAGE_KEYS.VIEW);
  });
});
