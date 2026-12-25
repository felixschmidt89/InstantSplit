import { renderHook, waitFor } from "@testing-library/react";
import apiGet from "../api/utils/apiGet.js";
import useFetchPaymentInfo from "./useFetchPaymentInfo.jsx";

jest.mock("../api/utils/apiGet.js", () => jest.fn());
jest.mock("../context/GroupContext.jsx", () => ({
  useGroupContext: () => ({ activeGroupCode: "A" }),
}));
jest.mock("react-i18next", () => {
  const t = (key) => key;
  return { useTranslation: () => ({ t }) };
});

describe("useFetchPaymentInfo", () => {
  it("should load the payment of the active group", async () => {
    const payment = { _id: "p1", amount: 10 };
    apiGet.mockResolvedValue({ payment });

    const { result } = renderHook(() => useFetchPaymentInfo("p1"));

    await waitFor(() => expect(result.current.paymentInfo).toEqual(payment));
    expect(apiGet).toHaveBeenCalledWith(
      "/payments/p1",
      {},
      { headers: { "x-group-code": "A" } },
    );
  });
});
