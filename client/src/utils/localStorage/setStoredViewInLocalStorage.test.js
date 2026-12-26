import LOCAL_STORAGE_KEYS from "../../constants/localStorageConstants.js";

import VIEWS from "../../constants/viewConstants.js";
import setLocalStorageKey from "./setLocalStorageKey.js";
import setStoredViewInLocalStorage from "./setStoredViewInLocalStorage.js";

jest.mock("./setLocalStorageKey.js");

describe("setStoredViewInLocalStorage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call setLocalStorageKey with the VIEW key and the modern HISTORY value", () => {
    setStoredViewInLocalStorage(VIEWS.HISTORY);

    expect(setLocalStorageKey).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.VIEW,
      VIEWS.HISTORY,
    );
  });

  it("should call setLocalStorageKey with the VIEW key and the modern BALANCES value", () => {
    setStoredViewInLocalStorage(VIEWS.BALANCES);

    expect(setLocalStorageKey).toHaveBeenCalledWith(
      LOCAL_STORAGE_KEYS.VIEW,
      VIEWS.BALANCES,
    );
  });

  it("should return the boolean status from the underlying storage utility", () => {
    setLocalStorageKey.mockReturnValue(true);
    expect(setStoredViewInLocalStorage(VIEWS.HISTORY)).toBe(true);

    setLocalStorageKey.mockReturnValue(false);
    expect(setStoredViewInLocalStorage(VIEWS.BALANCES)).toBe(false);
  });
});
