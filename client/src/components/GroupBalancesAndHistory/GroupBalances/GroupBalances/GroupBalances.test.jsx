import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import GroupBalances from "./GroupBalances.jsx";

jest.mock("../../../../context/GroupContext.jsx", () => ({
  useGroupContext: () => ({
    groupMembers: [
      { _id: "1", name: "Anna", balance: 0 },
      { _id: "2", name: "Ben", balance: 0 },
    ],
  }),
}));
jest.mock("../../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: jest.fn() }),
}));

describe("GroupBalances", () => {
  it("should show every member with a zero balance", () => {
    render(
      <MemoryRouter>
        <GroupBalances groupCurrency='€' />
      </MemoryRouter>,
    );

    expect(screen.getByText("Anna")).toBeTruthy();
    expect(screen.getByText("Ben")).toBeTruthy();
    expect(screen.getAllByText("0.00 €")).toHaveLength(2);
  });
});
