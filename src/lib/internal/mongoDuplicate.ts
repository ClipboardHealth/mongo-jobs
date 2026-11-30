import { mongo } from "mongoose";

const MONGO_DUPLICATE_KEY_ERROR_CODE = 11_000;

export function isMongoDuplicateError(error: unknown): error is mongo.MongoServerError {
  return error instanceof mongo.MongoServerError && error.code === MONGO_DUPLICATE_KEY_ERROR_CODE;
}
