import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import createExpense from "../../../api/expenses/createExpense.js";
import CreateExpense from "./CreateExpense.jsx";

const mockMembers = [
  { _id: "1", name: "Anna" },
  { _id: "2", name: "Ben" },
];

jest.mock("../../../api/expenses/createExpense.js", () => jest.fn());
jest.mock("../../../context/GroupContext", () => ({
  useGroupContext: () => ({ groupMembers: mockMembers }),
}));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: jest.fn() }),
}));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe("CreateExpense", () => {
  it("should save the entered expense for all members", () => {
    render(
      <MemoryRouter>
        <CreateExpense groupCode='A' />
      </MemoryRouter>,
    );

    const [descriptionInput, amountInput] = screen.getAllByRole("textbox");
    fireEvent.change(descriptionInput, { target: { value: "Pizza" } });
    fireEvent.change(amountInput, { target: { value: "30" } });
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } });
    fireEvent.click(screen.getByText("create-expense-add-expense-button-text"));

    expect(createExpense).toHaveBeenCalledWith({
      groupCode: "A",
      description: "Pizza",
      amount: 30,
      payer: "1",
      beneficiaries: ["1", "2"],
    });
  });
});
