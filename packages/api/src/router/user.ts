import { createTRPCRouter, protectedProcedure } from "../trpc";

export const userRouter = createTRPCRouter({
  getProfile: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.db.user.findUnique({
      where: { clerkId: ctx.userId },
    });

    return user;
  }),

  syncProfile: protectedProcedure.mutation(async ({ ctx }) => {
    // This would typically sync user data from Clerk to your database
    // For now, we'll just ensure the user exists
    const user = await ctx.db.user.upsert({
      where: { clerkId: ctx.userId },
      update: {},
      create: {
        clerkId: ctx.userId,
        email: "", // You would get this from Clerk's user object
        name: "", // You would get this from Clerk's user object
      },
    });

    return user;
  }),
});