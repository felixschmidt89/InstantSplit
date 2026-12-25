import apiPatch from "../utils/apiPatch.js";
import updateExpense from "./updateExpense.js";

jest.mock("../utils/apiPatch.js", () => jest.fn());

describe("updateExpense", () => {
  it("should send only the expense fields to the expense's address", () => {
    updateExpense({
      _id: "e1",
      groupCode: "A",
      description: "Pizza",
      amount: 30,
    });

    expect(apiPatch).toHaveBeenCalledWith(
      "/expenses/e1",
      { description: "Pizza", amount: 30 },
      { headers: { "x-group-code": "A" } },
    );
  });
});
