import NAV_LINKS from "./clientRouteLinks.js";

describe("NAV_LINKS", () => {
  it("should link to the create members page without a group code", () => {
    expect(NAV_LINKS.MEMBERS.CREATE).toBe("/create-members");
  });
});
