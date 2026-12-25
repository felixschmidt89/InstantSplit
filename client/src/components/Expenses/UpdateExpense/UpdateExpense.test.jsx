import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import updateExpense from "../../../api/expenses/updateExpense";
import UpdateExpense from "./UpdateExpense.jsx";

const mockShowError = jest.fn();
const mockMembers = [
  { _id: "1", name: "Anna" },
  { _id: "2", name: "Ben" },
];

jest.mock("../../../api/expenses/updateExpense", () => jest.fn());
jest.mock("../../../context/GroupContext", () => ({
  useGroupContext: () => ({ groupMembers: mockMembers }),
}));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: mockShowError }),
}));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe("UpdateExpense", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    render(
      <MemoryRouter>
        <UpdateExpense
          groupCode='A'
          expenseId='e1'
          expenseInfo={{
            description: "Pizza",
            amount: 30,
            payer: mockMembers[0],
            beneficiaries: mockMembers,
          }}
        />
      </MemoryRouter>,
    );
  });

  const save = () =>
    fireEvent.click(screen.getByText("update-expense-button-text"));

  it("should save the changed expense", () => {
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "2" } });
    save();

    expect(updateExpense).toHaveBeenCalledWith({
      _id: "e1",
      groupCode: "A",
      description: "Pizza",
      amount: 30,
      payer: "2",
      beneficiaries: ["1", "2"],
    });
  });

  it("should not save an expense without a payer", () => {
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "" } });
    save();

    expect(updateExpense).not.toHaveBeenCalled();
    expect(mockShowError).toHaveBeenCalledWith(
      "expenses-router-bad-request-error-missing-expense-payer",
    );
  });

  it("should not save an expense without beneficiaries", () => {
    fireEvent.click(screen.getByText("expense-beneficiaries-input-none"));
    save();

    expect(updateExpense).not.toHaveBeenCalled();
    expect(mockShowError).toHaveBeenCalledWith(
      "expenses-router-bad-request-error-at-least-1-expense-beneficiary-is-required",
    );
  });

  it("should not save an expense without an amount", () => {
    fireEvent.change(
      screen.getByPlaceholderText("expense-amount-input-placeholder"),
      { target: { value: "" } },
    );
    save();

    expect(updateExpense).not.toHaveBeenCalled();
    expect(mockShowError).toHaveBeenCalledWith(
      "expenses-router-unprocessable-error-expense-amount-missing",
    );
  });
});
