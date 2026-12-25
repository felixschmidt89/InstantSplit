import { act, renderHook } from "@testing-library/react";
import SYSTEM from "../../../shared/constants/system/systemConstants.js";
import usePolling from "./usePolling.jsx";

const { POLLING_INTERVAL_MS } = SYSTEM;

describe("usePolling", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("should wait for the polling interval before calling again", () => {
    const callback = jest.fn();

    renderHook(() => usePolling(callback));
    act(() => jest.advanceTimersByTime(POLLING_INTERVAL_MS - 1));
    expect(callback).toHaveBeenCalledTimes(1);

    act(() => jest.advanceTimersByTime(1));
    expect(callback).toHaveBeenCalledTimes(2);
  });
});
