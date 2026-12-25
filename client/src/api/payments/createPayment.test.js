import apiPost from "../utils/apiPost.js";
import createPayment from "./createPayment.js";

jest.mock("../utils/apiPost.js", () => jest.fn());

describe("createPayment", () => {
  it("should send the payment fields and return the server's answer", async () => {
    const answer = { payment: { _id: "p1" } };
    apiPost.mockResolvedValue(answer);

    const result = await createPayment({
      groupCode: "A",
      maker: "1",
      recipient: "2",
      amount: "10",
    });

    expect(result).toEqual(answer);
    expect(apiPost).toHaveBeenCalledWith(
      "/payments",
      { maker: "1", recipient: "2", amount: "10" },
      { headers: { "x-group-code": "A" } },
    );
  });
});
