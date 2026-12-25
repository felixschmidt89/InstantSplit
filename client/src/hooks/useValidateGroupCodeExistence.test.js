import { renderHook, waitFor } from "@testing-library/react";
import validateGroupCode from "../api/groups/validateGroupCode";
import useValidateGroupExistence from "./useValidateGroupCodeExistence.jsx";

jest.mock("../api/groups/validateGroupCode", () => jest.fn());
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});

describe("useValidateGroupExistence", () => {
  it("should check the given group code", async () => {
    validateGroupCode.mockResolvedValue({ exists: false });

    const { result } = renderHook(() => useValidateGroupExistence("A"));

    await waitFor(() => expect(result.current.groupExists).toBe(false));
    expect(validateGroupCode).toHaveBeenCalledWith({ groupCode: "A" });
  });

  it("should leave open whether the group exists when the check fails", async () => {
    validateGroupCode.mockRejectedValue(new Error("offline"));

    const { result } = renderHook(() => useValidateGroupExistence("A"));

    await waitFor(() => expect(result.current.isValidated).toBe(true));
    expect(result.current.groupExists).toBeNull();
  });
});
