import { act, renderHook } from "@testing-library/react";
import apiDelete from "../api/utils/apiDelete.js";
import API_ROUTES from "../../../shared/constants/api/apiRouteConstants.js";
import ERROR_CODES from "../../../shared/constants/system/errorConstants.js";
import useDeleteResource from "./useDeleteResource.jsx";

jest.mock("../api/utils/apiDelete.js", () => jest.fn());
jest.mock("react-router-dom", () => ({ useNavigate: () => jest.fn() }));
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});

const { EXPENSES, MEMBERS } = API_ROUTES;
const { MEMBER_ERRORS } = ERROR_CODES;

describe("useDeleteResource", () => {
  it("should delete the resource by its type and id", async () => {
    apiDelete.mockResolvedValue("");
    const handleSuccess = jest.fn();
    const { result } = renderHook(() =>
      useDeleteResource(EXPENSES.BASE, "e1", null, handleSuccess),
    );

    await act(async () => result.current.deleteResource());

    expect(apiDelete).toHaveBeenCalledWith(`/${EXPENSES.BASE}/e1`);
    expect(handleSuccess).toHaveBeenCalledTimes(1);
    expect(result.current.error).toBeNull();
  });

  it("should send one request when the delete is confirmed twice", async () => {
    apiDelete.mockReset();
    apiDelete.mockResolvedValue("");
    const { result } = renderHook(() => useDeleteResource(EXPENSES.BASE, "e1"));

    await act(async () => {
      result.current.deleteResource();
      result.current.deleteResource();
    });

    expect(apiDelete).toHaveBeenCalledTimes(1);
  });

  it("should fail both calls when a delete confirmed twice is refused", async () => {
    apiDelete.mockReset();
    apiDelete.mockRejectedValue(new Error("offline"));
    const { result } = renderHook(() => useDeleteResource(EXPENSES.BASE, "e1"));

    let results;
    await act(async () => {
      results = await Promise.allSettled([
        result.current.deleteResource(),
        result.current.deleteResource(),
      ]);
    });

    expect(results.map(({ status }) => status)).toEqual([
      "rejected",
      "rejected",
    ]);
    expect(result.current.error).toBe("generic-error-message");
  });

  it("should explain why a member with transactions stays", async () => {
    apiDelete.mockRejectedValue({
      response: { data: { code: MEMBER_ERRORS.HAS_TRANSACTIONS } },
    });
    const { result } = renderHook(() => useDeleteResource(MEMBERS.BASE, "m1"));

    await act(async () => result.current.deleteResource().catch(() => {}));

    expect(result.current.error).toMatch(/associated-transactions/);
  });
});
