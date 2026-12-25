import { act, fireEvent, render, screen } from "@testing-library/react";
import ERROR_CODES from "../../../../shared/constants/system/errorConstants.js";
import apiClient from "../../api/axiosInstance.js";
import ChangeResourceName from "./ChangeResourceName.jsx";

const mockShowError = jest.fn();

jest.mock("../../api/axiosInstance.js", () => ({ patch: jest.fn() }));
jest.mock("../../context/ErrorContext.jsx", () => ({
  useGlobalError: () => ({ showError: mockShowError }),
}));
jest.mock("react-router-dom", () => ({ useNavigate: () => jest.fn() }));
jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key) => key }),
}));

const { MEMBER_ERRORS } = ERROR_CODES;

describe("ChangeResourceName", () => {
  const callback = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const rename = async (name) => {
    fireEvent.change(screen.getByRole("textbox"), { target: { value: name } });
    await act(async () => fireEvent.click(screen.getByRole("button")));
  };

  it("should rename a member by id", async () => {
    apiClient.patch.mockResolvedValue({ member: {} });
    render(
      <ChangeResourceName
        resourceType='member'
        resourceId='1'
        resourceName='Anna'
        enableRedirect={false}
        callback={callback}
      />,
    );

    await rename("Ann");

    expect(apiClient.patch).toHaveBeenCalledWith("/members/1", { name: "Ann" });
    expect(callback).toHaveBeenCalledWith("Ann");
  });

  it("should rename a group without an id", async () => {
    apiClient.patch.mockResolvedValue({ group: {} });
    render(
      <ChangeResourceName
        resourceType='group'
        resourceName='Trip'
        enableRedirect={false}
        callback={callback}
      />,
    );

    await rename("Flat");

    expect(apiClient.patch).toHaveBeenCalledWith("/groups", { name: "Flat" });
    expect(callback).toHaveBeenCalledWith("Flat");
  });

  it("should say that a member name is taken", async () => {
    apiClient.patch.mockRejectedValue({
      response: { data: { code: MEMBER_ERRORS.ALREADY_EXISTS } },
    });
    render(
      <ChangeResourceName
        resourceType='member'
        resourceId='1'
        resourceName='Anna'
        callback={callback}
      />,
    );

    await rename("Ben");

    expect(mockShowError).toHaveBeenCalledWith(
      "users-router-conflict-error-name-is-already-taken-in-this-group",
    );
    expect(callback).not.toHaveBeenCalled();
  });

  it("should show the generic error when saving fails otherwise", async () => {
    apiClient.patch.mockRejectedValue(new Error("offline"));
    render(<ChangeResourceName resourceType='group' resourceName='Trip' />);

    await rename("Flat");

    expect(mockShowError).toHaveBeenCalledWith("generic-error-message");
  });

  it("should not send a blank name", async () => {
    render(<ChangeResourceName resourceType='group' resourceName='Trip' />);

    await rename("  ");

    expect(apiClient.patch).not.toHaveBeenCalled();
  });
});
