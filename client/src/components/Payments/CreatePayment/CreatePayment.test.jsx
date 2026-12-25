import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import createPayment from "../../../api/payments/createPayment";
import CreatePayment from "./CreatePayment.jsx";

const mockShowError = jest.fn();
const mockMembers = [
  { _id: "1", name: "Anna" },
  { _id: "2", name: "Ben" },
];

jest.mock("../../../api/payments/createPayment", () => jest.fn());
jest.mock("../../../context/GroupContext", () => ({
  useGroupContext: () => ({ activeGroupCode: "A", groupMembers: mockMembers }),
}));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: mockShowError }),
}));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe("CreatePayment", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    render(
      <MemoryRouter>
        <CreatePayment />
      </MemoryRouter>,
    );
  });

  const save = async ({ makerId, recipientId }) => {
    const [makerSelect, recipientSelect] = screen.getAllByRole("combobox");
    fireEvent.change(
      screen.getByPlaceholderText("payment-amount-input-placeholder"),
      { target: { value: "10" } },
    );
    fireEvent.change(makerSelect, { target: { value: makerId } });
    fireEvent.change(recipientSelect, { target: { value: recipientId } });
    await act(async () =>
      fireEvent.click(screen.getByText("create-payment-button-text")),
    );
  };

  it("should save the payment with the members' ids", async () => {
    await save({ makerId: "2", recipientId: "1" });

    expect(createPayment).toHaveBeenCalledWith({
      groupCode: "A",
      maker: "2",
      recipient: "1",
      amount: "10",
    });
  });

  it("should not save a payment from a member to themselves", async () => {
    await save({ makerId: "1", recipientId: "1" });

    expect(createPayment).not.toHaveBeenCalled();
    expect(mockShowError).toHaveBeenCalledWith(
      "payments-router-conflict-error--payment-maker-and-recipient-can't-be-the-same-person",
    );
  });
});
