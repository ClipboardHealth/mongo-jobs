import { mongo } from "mongoose";

import { isMongoDuplicateError } from "./mongoDuplicate";

describe("isMongoDuplicateError", () => {
  it("recognizes duplicate errors from the driver used by Mongoose models", () => {
    const error = new mongo.MongoServerError({ message: "duplicate key", code: 11000 });

    expect(isMongoDuplicateError(error)).toBe(true);
  });

  it("does not swallow other server errors or objects that only resemble duplicates", () => {
    expect(isMongoDuplicateError(new mongo.MongoServerError({ code: 13 }))).toBe(false);
    expect(isMongoDuplicateError({ code: 11000 })).toBe(false);
    expect(isMongoDuplicateError(undefined)).toBe(false);
  });
});
