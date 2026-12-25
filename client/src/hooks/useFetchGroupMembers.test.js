import { useEffect } from "react";
import { act, render, renderHook, waitFor } from "@testing-library/react";
import fetchGroupMembers from "../api/members/fetchGroupMembers.js";
import SYSTEM from "../../../shared/constants/system/systemConstants.js";
import useFetchGroupMembers from "./useFetchGroupMembers.jsx";

jest.mock("../api/members/fetchGroupMembers.js", () => jest.fn());
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});

const { POLLING_INTERVAL_MS } = SYSTEM;
const ANNA = { _id: "1", name: "Anna" };
const BEN = { _id: "2", name: "Ben" };

describe("useFetchGroupMembers", () => {
  it("should load the new group's members right after a group switch", async () => {
    fetchGroupMembers.mockImplementation(async (groupCode) => ({
      members: groupCode === "A" ? [ANNA] : [BEN],
    }));
    const { result, rerender } = renderHook(
      ({ groupCode }) => useFetchGroupMembers(groupCode),
      { initialProps: { groupCode: "A" } },
    );
    await waitFor(() => expect(result.current.groupMembers).toEqual([ANNA]));

    rerender({ groupCode: "B" });

    expect(result.current.groupMembers).toEqual([]);
    await waitFor(() => expect(result.current.groupMembers).toEqual([BEN]));
  });

  it("should ignore a late answer for the previous group", async () => {
    let answerForGroupA;
    fetchGroupMembers.mockImplementation((groupCode) =>
      groupCode === "A"
        ? new Promise((resolve) => (answerForGroupA = resolve))
        : Promise.resolve({ members: [BEN] }),
    );
    const { result, rerender } = renderHook(
      ({ groupCode }) => useFetchGroupMembers(groupCode),
      { initialProps: { groupCode: "A" } },
    );

    rerender({ groupCode: "B" });
    await waitFor(() => expect(result.current.groupMembers).toEqual([BEN]));
    await act(async () => answerForGroupA({ members: [ANNA] }));

    expect(result.current.groupMembers).toEqual([BEN]);
  });

  it("should show the refreshed members when an older request is still running", async () => {
    let answerOlderRequest;
    fetchGroupMembers
      .mockImplementationOnce(
        () => new Promise((resolve) => (answerOlderRequest = resolve)),
      )
      .mockResolvedValue({ members: [ANNA, BEN] });
    const { result } = renderHook(() => useFetchGroupMembers("A"));

    await act(async () => result.current.refetch());
    await act(async () => answerOlderRequest({ members: [ANNA] }));

    expect(result.current.groupMembers).toEqual([ANNA, BEN]);
  });

  it("should send one request when a child refreshes the members on opening", async () => {
    fetchGroupMembers.mockReset();
    fetchGroupMembers.mockResolvedValue({ members: [ANNA] });
    const Page = ({ refetch }) => {
      useEffect(() => {
        refetch();
      }, [refetch]);
      return null;
    };
    const Provider = () => {
      const { groupMembers, refetch } = useFetchGroupMembers("A");
      return (
        <>
          <Page refetch={refetch} />
          {groupMembers.map(({ name }) => name)}
        </>
      );
    };

    const { findByText } = render(<Provider />);
    await findByText("Anna");

    expect(fetchGroupMembers).toHaveBeenCalledTimes(1);
  });

  it("should wait for the next poll after a failed request", async () => {
    jest.useFakeTimers();
    fetchGroupMembers.mockReset();
    fetchGroupMembers
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue({ members: [ANNA] });
    const { result } = renderHook(() => useFetchGroupMembers("A"));

    await act(async () => jest.advanceTimersByTime(POLLING_INTERVAL_MS - 1));
    expect(fetchGroupMembers).toHaveBeenCalledTimes(1);
    expect(result.current.error).toBe("generic-error-message");

    await act(async () => jest.advanceTimersByTime(1));
    expect(result.current.groupMembers).toEqual([ANNA]);
    expect(result.current.error).toBeNull();
    jest.useRealTimers();
  });
});
