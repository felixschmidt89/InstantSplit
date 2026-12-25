import { render, screen, waitFor } from "@testing-library/react";
import validateGroupCode from "../../api/groups/validateGroupCode";
import deleteGroupCodeFromLocalStorage from "../../utils/localStorage/deleteGroupCodeFromLocalStorage.js";
import InstantSplitPage from "./InstantSplitPage.jsx";

const mockNavigate = jest.fn();
const mockRefreshGroupMembers = jest.fn();

jest.mock("../../api/groups/validateGroupCode", () => jest.fn());
jest.mock("../../utils/localStorage/deleteGroupCodeFromLocalStorage.js", () =>
  jest.fn(),
);
jest.mock("../../utils/user", () => ({ shouldShowPwaPrompt: () => false }));
jest.mock("../../context/GroupContext", () => ({
  useGroupContext: () => ({
    activeGroupCode: "A",
    refreshGroupMembers: mockRefreshGroupMembers,
  }),
}));
jest.mock("../../hooks/useFetchGroupData", () => () => ({
  groupData: { group: { name: "Trip" } },
  isFetched: true,
}));
jest.mock("../../hooks/useGetClientDeviceAndPwaInfo", () => () => ({}));
jest.mock("react-use-pwa-install", () => ({ usePWAInstall: () => null }));
jest.mock("react-router-dom", () => ({ useNavigate: () => mockNavigate }));
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});
jest.mock(
  "../../components/HelmetMetaTagsNetlify/HelmetMetaTagsNetlify",
  () => () => null,
);
jest.mock(
  "../../components/DefaultAndUserSettingsBar/DefaultAndUserSettingsBar",
  () => () => null,
);
jest.mock(
  "../../components/GroupBalancesAndHistory/SwitchViewButtonsBar/SwitchViewButtonsBar",
  () => () => null,
);
jest.mock(
  "../../components/GroupBalancesAndHistory/GroupHistory/GroupHistory/GroupHistory",
  () => () => null,
);
jest.mock(
  "../../components/GroupBalancesAndHistory/GroupBalances/GroupBalances/GroupBalances.jsx",
  () => () => null,
);
jest.mock("../../components/ActiveGroupBar/ActiveGroupBar", () => () => null);
jest.mock("../../components/PwaCtaModal/PwaCtaModal/PwaCtaModal", () => () =>
  null,
);

describe("InstantSplitPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should show the group's name as heading", async () => {
    validateGroupCode.mockResolvedValue({ exists: true });

    render(<InstantSplitPage />);

    expect(await screen.findByRole("heading", { name: "Trip" })).toBeTruthy();
  });

  it("should remove a group that doesn't exist from the device", async () => {
    validateGroupCode.mockResolvedValue({ exists: false });

    render(<InstantSplitPage />);

    await waitFor(() =>
      expect(deleteGroupCodeFromLocalStorage).toHaveBeenCalledWith("A"),
    );
  });

  it("should keep the group when the check fails", async () => {
    const failedCheck = Promise.reject(new Error("offline"));
    validateGroupCode.mockReturnValue(failedCheck);

    render(<InstantSplitPage />);
    await waitFor(() => expect(validateGroupCode).toHaveBeenCalled());
    await waitFor(() => expect(failedCheck).rejects.toThrow());

    expect(deleteGroupCodeFromLocalStorage).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
