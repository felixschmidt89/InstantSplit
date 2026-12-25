import NAV_LINKS from "./clientRouteLinks.js";

describe("NAV_LINKS", () => {
  it("should link to the create members page without a group code", () => {
    expect(NAV_LINKS.MEMBERS.CREATE).toBe("/create-members");
  });

  it("should keep the format of invitation links that are already shared", () => {
    expect(NAV_LINKS.GROUP.JOIN_DE("Trip", "A")).toBe(
      "/join-instantsplit-group/Trip/A",
    );
    expect(NAV_LINKS.GROUP.JOIN_EN("Trip", "A")).toBe(
      "/join-en-instantsplit-group/Trip/A",
    );
  });

  it("should encode a group name with special characters", () => {
    expect(NAV_LINKS.GROUP.LEAVE("Rent/Food 50%?", "A")).toBe(
      "/leave-group/Rent%2FFood%2050%25%3F/A",
    );
  });
});
