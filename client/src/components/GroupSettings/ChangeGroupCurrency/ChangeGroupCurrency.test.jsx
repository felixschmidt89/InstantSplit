import { act, fireEvent, render, screen } from "@testing-library/react";
import apiClient from "../../../api/axiosInstance.js";
import ChangeGroupCurrency from "./ChangeGroupCurrency.jsx";

jest.mock("../../../api/axiosInstance.js", () => ({ patch: jest.fn() }));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: jest.fn() }),
}));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe("ChangeGroupCurrency", () => {
  it("should save the chosen currency", async () => {
    apiClient.patch.mockResolvedValue({ group: {} });
    render(<ChangeGroupCurrency groupCode='A' groupCurrency='€' />);

    fireEvent.click(screen.getByRole("button"));
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "$" } });
    await act(async () => fireEvent.click(screen.getByRole("button")));

    expect(apiClient.patch).toHaveBeenCalledWith(
      "/groups/currency",
      { currency: "$" },
      { headers: { "x-group-code": "A" } },
    );
    expect(screen.queryByRole("combobox")).toBeNull();
  });
});
