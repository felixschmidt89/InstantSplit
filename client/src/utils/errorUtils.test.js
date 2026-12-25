import { handleApiErrors } from "./errorUtils.jsx";

describe("handleApiErrors", () => {
  it("should show the message for the server's error code", () => {
    const setError = jest.fn();
    const displayErrorModal = jest.fn();
    const error = { response: { status: 409, data: { code: "ERROR_X" } } };

    handleApiErrors(
      error,
      setError,
      "members",
      displayErrorModal,
      (key) => key,
    );

    expect(setError).toHaveBeenCalledWith("members.ERROR_X");
    expect(displayErrorModal).toHaveBeenCalledWith("members.ERROR_X");
  });
});
