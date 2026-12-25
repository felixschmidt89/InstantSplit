import { act, fireEvent, render, screen } from "@testing-library/react";
import apiClient from "../../../api/axiosInstance.js";
import ChangeGroupName from "./ChangeGroupName.jsx";

jest.mock("../../../api/axiosInstance.js", () => ({ patch: jest.fn() }));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: jest.fn() }),
}));
jest.mock("react-router-dom", () => ({ useNavigate: () => jest.fn() }));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe("ChangeGroupName", () => {
  it("should show the group's name and the new one after saving", async () => {
    apiClient.patch.mockResolvedValue({ group: {} });
    render(<ChangeGroupName groupData={{ group: { name: "Trip" } }} />);
    expect(screen.getByText("Trip")).toBeTruthy();

    fireEvent.click(screen.getByRole("button"));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Flat" } });
    await act(async () => fireEvent.click(screen.getByRole("button")));

    expect(screen.getByText("Flat")).toBeTruthy();
  });
});
