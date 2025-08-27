const SimpleStorage = artifacts.require("SimpleStorage");

contract("SimpleStorage", (accounts) => {
  it("should store 100", async () => {
    const storage = await SimpleStorage.deployed();
    await storage.set(100);
    const value = await storage.get();
    assert.equal(value, 100, "100 was not stored");
  });
});