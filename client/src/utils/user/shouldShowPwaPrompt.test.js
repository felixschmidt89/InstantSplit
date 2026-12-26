import SYSTEM from "../../../../shared/constants/system/systemConstants.js";
import {
  MOCK_DATA,
  MOCK_TIME,
} from "../../../../shared/constants/test/testConstants";
import getPwaCtaClosedFromLocalStorage from "../localStorage/getPwaCtaClosedFromLocalStorage.js";
import { shouldShowPwaPrompt } from "./shouldShowPwaPrompt";

jest.mock("../localStorage/getPwaCtaClosedFromLocalStorage.js");

const { PWA_PROMPT_RESHOW_THRESHOLD_MS } = SYSTEM;

describe("shouldShowPwaPrompt", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    jest.setSystemTime(MOCK_TIME.NOW);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("should return true if no closure record exists (fresh user)", () => {
    getPwaCtaClosedFromLocalStorage.mockReturnValue(null);

    expect(shouldShowPwaPrompt()).toBe(true);
  });

  it("should return true if the stored timestamp is corrupt", () => {
    getPwaCtaClosedFromLocalStorage.mockReturnValue(MOCK_DATA.STRING);

    expect(shouldShowPwaPrompt()).toBe(true);
  });

  it("should return false if the time elapsed is under the threshold", () => {
    getPwaCtaClosedFromLocalStorage.mockReturnValue(
      MOCK_TIME.ONE_HOUR_AGO.toString(),
    );

    expect(shouldShowPwaPrompt()).toBe(false);
  });

  it("should return true if the time elapsed meets the exact threshold", () => {
    const exactlyThresholdAgo = MOCK_TIME.NOW - PWA_PROMPT_RESHOW_THRESHOLD_MS;
    getPwaCtaClosedFromLocalStorage.mockReturnValue(
      exactlyThresholdAgo.toString(),
    );

    expect(shouldShowPwaPrompt()).toBe(true);
  });

  it("should return true if the time elapsed exceeds the threshold", () => {
    const wayPastThreshold = MOCK_TIME.NOW - PWA_PROMPT_RESHOW_THRESHOLD_MS * 2;
    getPwaCtaClosedFromLocalStorage.mockReturnValue(
      wayPastThreshold.toString(),
    );

    expect(shouldShowPwaPrompt()).toBe(true);
  });
});
