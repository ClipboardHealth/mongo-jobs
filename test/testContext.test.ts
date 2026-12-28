import mongoose from "mongoose";

import { createTestContext } from "./support/testContext";

describe("test context teardown", () => {
  afterEach(async () => {
    vi.restoreAllMocks();
    // Keep a failed teardown assertion from leaking the connection into other tests.
    await mongoose.disconnect();
  });

  it("disconnects MongoDB even when stopping background jobs fails", async () => {
    const { backgroundJobs, tearDown } = await createTestContext();
    expect(mongoose.connection.readyState).toBe(mongoose.STATES.connected);

    const stop = vi.spyOn(backgroundJobs, "stop").mockRejectedValueOnce(new Error("stop failed"));
    vi.spyOn(console, "error").mockImplementation(() => {});

    await tearDown();

    expect(stop).toHaveBeenCalled();
    expect(mongoose.connection.readyState).toBe(mongoose.STATES.disconnected);
  });
});
