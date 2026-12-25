import { renderHook, waitFor } from "@testing-library/react";
import fetchExpense from "../api/expenses/fetchExpense";
import useFetchExpenseInfo from "./useFetchExpenseInfo.jsx";

jest.mock("../api/expenses/fetchExpense", () => jest.fn());
jest.mock("../context/GroupContext.jsx", () => ({
  useGroupContext: () => ({ activeGroupCode: "A" }),
}));
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});

describe("useFetchExpenseInfo", () => {
  it("should load the expense by its id and the active group", async () => {
    const pizza = { _id: "e1", description: "Pizza", amount: 30 };
    fetchExpense.mockImplementation(async ({ _id, groupCode }) => ({
      expense: _id === "e1" && groupCode === "A" ? pizza : undefined,
    }));

    const { result } = renderHook(() => useFetchExpenseInfo("e1"));

    await waitFor(() => expect(result.current.isFetched).toBe(true));
    expect(result.current.expenseInfo).toEqual(pizza);
  });
});
