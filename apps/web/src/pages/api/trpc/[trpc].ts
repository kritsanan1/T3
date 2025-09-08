import { createNextApiHandler } from "@trpc/server/adapters/next";
import { appRouter } from "@acme/api";
import { createTRPCContext } from "@acme/api/context";

export default createNextApiHandler({
  router: appRouter,
  createContext: createTRPCContext,
});