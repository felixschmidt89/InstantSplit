import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import requestUpdateResource from "../../../api/common/requestUpdateResource.js";
import UpdatePayment from "./UpdatePayment.jsx";

const mockShowError = jest.fn();
const mockMembers = [
  { _id: "1", name: "Anna" },
  { _id: "2", name: "Ben" },
  { _id: "3", name: "Cem" },
];

jest.mock("../../../api/common/requestUpdateResource.js", () => jest.fn());
jest.mock("../../../context/GroupContext", () => ({
  useGroupContext: () => ({ groupMembers: mockMembers }),
}));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: mockShowError }),
}));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe("UpdatePayment", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    render(
      <MemoryRouter>
        <UpdatePayment
          paymentDetails={{
            _id: "p1",
            amount: 10,
            maker: mockMembers[0],
            recipient: mockMembers[1],
          }}
        />
      </MemoryRouter>,
    );
  });

  const saveWithRecipient = async (recipientId) => {
    fireEvent.change(screen.getAllByRole("combobox")[1], {
      target: { value: recipientId },
    });
    await act(async () =>
      fireEvent.click(screen.getByText("update-payment-button-text")),
    );
  };

  it("should save the changed payment", async () => {
    await saveWithRecipient("3");

    expect(requestUpdateResource).toHaveBeenCalledWith("payments", "p1", {
      amount: 10,
      maker: "1",
      recipient: "3",
    });
  });

  it("should not save a payment from a member to themselves", async () => {
    await saveWithRecipient("1");

    expect(requestUpdateResource).not.toHaveBeenCalled();
    expect(mockShowError).toHaveBeenCalledWith(
      "payments-router-conflict-error--payment-maker-and-recipient-can't-be-the-same-person",
    );
  });
});
