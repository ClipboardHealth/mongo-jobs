import { setTimeout } from "node:timers/promises";

import mongoose from "mongoose";

import { BackgroundJobs, type ConstructorOptions } from "../../src";
import { defaultConnectToMongo } from "./connectToMongo";
import { dropDatabase } from "./dropDatabase";
import { getTestWorkerUri } from "./getTestWorkerUri";

export interface TestContext {
  tearDown: () => Promise<void>;
  backgroundJobs: BackgroundJobs;
}

export async function createTestContext(
  backgroundJobsOptions: ConstructorOptions = {},
): Promise<TestContext> {
  const databaseUrlTemplate = "mongodb://localhost:27017/mongo-jobs-test-{{test_worker_id}}";
  const databaseUrl = getTestWorkerUri(databaseUrlTemplate);

  await dropDatabase(databaseUrl);
  await defaultConnectToMongo(databaseUrl);

  const backgroundJobs = new BackgroundJobs(backgroundJobsOptions);
  await backgroundJobs.jobModel.createIndexes();

  return {
    tearDown: async () => {
      try {
        await backgroundJobs.stop(200);
      } catch (error) {
        console.error("Error stopping background jobs:", error);
      }

      // Give pending MongoDB operations time to complete.
      await setTimeout(200);

      try {
        // disconnect should close all connections
        await mongoose.disconnect();
      } catch (error) {
        // Might already be disconnected
        console.error("Error disconnecting mongo db:", error);
      }
    },
    backgroundJobs,
  };
}
