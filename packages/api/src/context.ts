import type { CreateNextContextOptions } from "@trpc/server/adapters/next";
import { getAuth } from "@clerk/nextjs/server";
import { db } from "@acme/db";

export interface Context {
  userId: string | null;
  db: typeof db;
}

export async function createTRPCContext(opts: CreateNextContextOptions): Promise<Context> {
  const { userId } = getAuth(opts.req);

  return {
    userId,
    db,
  };
}