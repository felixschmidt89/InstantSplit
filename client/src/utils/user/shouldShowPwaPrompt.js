import SYSTEM from "../../../../shared/constants/system/systemConstants.js";
import getPwaCtaClosedFromLocalStorage from "../localStorage/getPwaCtaClosedFromLocalStorage.js";

const { PWA_PROMPT_RESHOW_THRESHOLD_MS } = SYSTEM;

export const shouldShowPwaPrompt = () => {
  const lastPwaPromptClosure = getPwaCtaClosedFromLocalStorage();

  if (!lastPwaPromptClosure) return true;

  const lastClosureTimestamp = Number(lastPwaPromptClosure);

  if (isNaN(lastClosureTimestamp)) return true;

  const timeElapsed = Date.now() - lastClosureTimestamp;

  return timeElapsed >= PWA_PROMPT_RESHOW_THRESHOLD_MS;
};
