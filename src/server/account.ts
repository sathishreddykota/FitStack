import "server-only";
import { clerkClient } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

// ─────────────────────────────────────────────
// Account deletion (Google Play requires it in-app and on the web).
// Removes every row the user owns, then the Clerk sign-in account.
// ─────────────────────────────────────────────

/** Deletes all of the user's data from the database. Exported for tests. */
export async function deleteUserData(userId: string) {
  await prisma.$transaction(async (tx) => {
    // Their meals/saved meals point at their own custom foods (RESTRICT), so
    // remove those first, then the custom foods, then the user (the rest cascades).
    await tx.meal.deleteMany({ where: { userId } });
    await tx.savedMeal.deleteMany({ where: { userId } });
    await tx.food.deleteMany({
      where: {
        createdByUserId: userId,
        isPublic: false,
        mealItems: { none: {} },
        savedMealItems: { none: {} },
      },
    });
    await tx.user.delete({ where: { id: userId } });
  });
}

/** Deletes the user's data and their Clerk account. */
export async function deleteAccount(user: { id: string; clerkId: string }) {
  await deleteUserData(user.id);
  // If this fails the data is already gone; signing in again would start an
  // empty account, and retrying the delete finishes the job.
  await (await clerkClient()).users.deleteUser(user.clerkId);
}
