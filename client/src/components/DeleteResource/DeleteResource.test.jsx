import { act, fireEvent, render, screen } from "@testing-library/react";
import apiDelete from "../../api/utils/apiDelete.js";
import DeleteResource from "./DeleteResource.jsx";

jest.mock("../../api/utils/apiDelete.js", () => jest.fn());
jest.mock("react-router-dom", () => ({ useNavigate: () => jest.fn() }));
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});
jest.mock(
  "../ConfirmationModal/ConfirmationModal.jsx",
  () =>
    ({ onConfirm, onCancel, error }) => (
      <div>
        <button onClick={onConfirm}>confirm</button>
        <button onClick={onCancel}>cancel</button>
        <p>{error}</p>
      </div>
    ),
);

describe("DeleteResource", () => {
  it("should show a failure that arrives after the modal was cancelled", async () => {
    let failDelete;
    apiDelete.mockReturnValue(
      new Promise((resolve, reject) => {
        failDelete = reject;
      }),
    );
    render(<DeleteResource resourceId='e1' resourceType='expenses' />);

    fireEvent.click(screen.getByText("delete-resource-delete-copy"));
    fireEvent.click(screen.getByText("confirm"));
    fireEvent.click(screen.getByText("cancel"));
    expect(screen.queryByText("confirm")).toBeNull();

    await act(async () => failDelete(new Error("offline")));

    expect(screen.getByText("generic-error-message")).toBeTruthy();
  });
});
