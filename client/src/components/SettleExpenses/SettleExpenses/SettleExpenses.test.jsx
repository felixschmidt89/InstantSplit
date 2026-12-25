import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import apiDelete from "../../../api/utils/apiDelete.js";
import apiGet from "../../../api/utils/apiGet.js";
import createPayment from "../../../api/payments/createPayment.js";
import SettleExpenses from "./SettleExpenses.jsx";

const mockMemberNames = { 1: "Anna", 2: "Ben" };
const mockShowError = jest.fn();
let mockMembersState;

jest.mock("../../../api/utils/apiDelete.js", () => jest.fn());
jest.mock("../../../api/utils/apiGet.js", () => jest.fn());
jest.mock("../../../api/payments/createPayment.js", () => jest.fn());
jest.mock("../../../context/GroupContext.jsx", () => ({
  useGroupContext: () => ({
    activeGroupCode: "A",
    ...mockMembersState,
    getMemberName: (id) => mockMemberNames[id],
  }),
}));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: mockShowError }),
}));
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});

const openPage = async (settlements) => {
  apiGet.mockImplementation(async (url) => {
    if (url === "/groups/currency") return { currency: "€" };
    if (url === "/settlements/calculate" && settlements) return { settlements };
    throw new Error("offline");
  });
  await act(async () =>
    render(
      <MemoryRouter>
        <SettleExpenses />
      </MemoryRouter>,
    ),
  );
};

const confirmFirstSettlement = async () => {
  fireEvent.click(screen.getByText("confirm-settlement-payment-button"));
  const [confirmIcon] = screen
    .getByText("confirm-settlement-payment-message")
    .parentElement.querySelectorAll("svg");
  await act(async () => fireEvent.click(confirmIcon));
};

describe("SettleExpenses", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockMembersState = { isFetched: true, error: null };
  });

  it("should save a confirmed settlement as a payment from debtor to creditor", async () => {
    await openPage([{ _id: "s1", debtor: "2", creditor: "1", amount: 12.5 }]);

    expect(screen.getByText("12.50")).toBeTruthy();
    await confirmFirstSettlement();

    expect(createPayment).toHaveBeenCalledWith({
      groupCode: "A",
      maker: "2",
      recipient: "1",
      amount: 12.5,
    });
  });

  it("should not save a payment for a settlement someone else already paid", async () => {
    await openPage([{ _id: "s1", debtor: "2", creditor: "1", amount: 12.5 }]);
    const error = new Error("not found");
    apiDelete.mockRejectedValueOnce(error);
    apiGet.mockResolvedValue({ settlements: [] });

    await confirmFirstSettlement();

    expect(createPayment).not.toHaveBeenCalled();
    expect(mockShowError).toHaveBeenCalledWith(error);
    expect(screen.getByText(/all-expenses-settled/)).toBeTruthy();
  });

  it("should not ask again while the payment is being saved", async () => {
    createPayment.mockReturnValueOnce(new Promise(() => {}));
    await openPage([{ _id: "s1", debtor: "2", creditor: "1", amount: 12.5 }]);

    await confirmFirstSettlement();
    fireEvent.click(screen.getByText("confirm-settlement-payment-button"));

    expect(screen.queryByText("confirm-settlement-payment-message")).toBeNull();
  });

  it("should show an error and stay when the payment fails", async () => {
    const error = new Error("offline");
    createPayment.mockRejectedValueOnce(error);
    await openPage([{ _id: "s1", debtor: "2", creditor: "1", amount: 12.5 }]);

    await confirmFirstSettlement();

    expect(mockShowError).toHaveBeenCalledWith(error);
    expect(screen.getByText("12.50")).toBeTruthy();
  });

  it("should call a group without settlements settled", async () => {
    await openPage([]);

    expect(screen.getByText(/all-expenses-settled/)).toBeTruthy();
  });

  it("should show an error when the members fail to load", async () => {
    mockMembersState = { isFetched: false, error: "offline" };
    await openPage([]);

    expect(screen.getByText("generic-error-message")).toBeTruthy();
  });

  it("should not call a group settled when the settlements fail to load", async () => {
    await openPage(null);

    expect(screen.getByText("generic-error-message")).toBeTruthy();
    expect(screen.queryByText(/all-expenses-settled/)).toBeNull();
  });
});
