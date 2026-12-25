import { act, fireEvent, render, screen } from "@testing-library/react";
import apiClient from "../../../api/axiosInstance.js";
import ChangeDataPurgeSetting from "./ChangeDataPurgeSetting.jsx";

const mockShowError = jest.fn();

jest.mock("../../../api/axiosInstance.js", () => ({ patch: jest.fn() }));
jest.mock("../../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: mockShowError }),
}));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

describe("ChangeDataPurgeSetting", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    render(<ChangeDataPurgeSetting groupCode='A' dataPurgeEnabled />);
  });

  const toggle = () =>
    act(async () => fireEvent.click(screen.getByRole("checkbox")));

  it("should switch the data purge off", async () => {
    apiClient.patch.mockResolvedValue({ group: {} });

    await toggle();

    expect(apiClient.patch).toHaveBeenCalledWith(
      "/groups/data-purge",
      { dataPurgeEnabled: false },
      { headers: { "x-group-code": "A" } },
    );
    expect(screen.getByRole("checkbox").checked).toBe(false);
  });

  it("should ignore a second click while saving", async () => {
    apiClient.patch.mockReturnValue(new Promise(() => {}));

    await toggle();
    await toggle();

    expect(apiClient.patch).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("checkbox").checked).toBe(true);
  });

  it("should keep showing the stored setting when saving fails", async () => {
    apiClient.patch.mockRejectedValue(new Error("offline"));

    await toggle();

    expect(screen.getByRole("checkbox").checked).toBe(true);
    expect(mockShowError).toHaveBeenCalled();
  });
});
