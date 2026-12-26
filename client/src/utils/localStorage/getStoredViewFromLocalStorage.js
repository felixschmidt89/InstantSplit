import LOCAL_STORAGE_KEYS from "../../constants/localStorageConstants.js";

import getLocalStorageKey from "./getLocalStorageKey.js";

const getStoredViewFromLocalStorage = () =>
  getLocalStorageKey(LOCAL_STORAGE_KEYS.VIEW);

export default getStoredViewFromLocalStorage;
