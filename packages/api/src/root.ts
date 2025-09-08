import { createTRPCRouter } from "./trpc";
import { postRouter } from "./router/post";
import { userRouter } from "./router/user";

export const appRouter = createTRPCRouter({
  post: postRouter,
  user: userRouter,
});

export type AppRouter = typeof appRouter;