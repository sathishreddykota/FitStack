/**
 * Account deletion against a real Postgres (migrated + seeded).
 * Skipped unless TEST_DATABASE_URL is set (see integration.test.ts).
 */
import { describe, expect, it } from "vitest";

const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;

describe.skipIf(!url)("deleteUserData (real database)", async () => {
  const { prisma } = await import("@/lib/prisma");
  const { deleteUserData } = await import("./account");
  const tag = `del${Date.now()}`;

  async function makeUser(name: string) {
    const u = await prisma.user.create({ data: { clerkId: `${tag}-${name}`, email: `${tag}-${name}@test.local`, name } });
    const myFood = await prisma.food.create({
      data: {
        name: `${tag} ${name} custom food`,
        category: "GRAINS_CEREALS",
        caloriesPer100g: 100,
        proteinPer100g: 10,
        carbsPer100g: 10,
        fatPer100g: 2,
        isPublic: false,
        createdByUserId: u.id,
      },
    });
    const publicFood = await prisma.food.findFirstOrThrow({ where: { isPublic: true } });
    const meal = await prisma.meal.create({ data: { userId: u.id, date: new Date("2026-12-01"), mealType: "LUNCH" } });
    for (const f of [myFood, publicFood]) {
      await prisma.mealItem.create({
        data: { mealId: meal.id, foodId: f.id, quantityG: 100, calories: 100, proteinG: 10, carbsG: 10, fatG: 2 },
      });
    }
    const saved = await prisma.savedMeal.create({ data: { userId: u.id, name: "Usual" } });
    await prisma.savedMealItem.create({ data: { savedMealId: saved.id, foodId: myFood.id, quantityG: 50 } });
    await prisma.weightLog.create({ data: { userId: u.id, date: new Date("2026-12-01"), weightKg: 70 } });
    await prisma.waterLog.create({ data: { userId: u.id, date: new Date("2026-12-01"), amountMl: 250 } });
    const convo = await prisma.aIConversation.create({ data: { userId: u.id, title: "Hi" } });
    await prisma.aIMessage.create({ data: { conversationId: convo.id, role: "USER", content: "hello" } });
    return { user: u, myFood, publicFood };
  }

  it("removes the user, their logs and custom foods, and leaves other users alone", async () => {
    const a = await makeUser("a");
    const b = await makeUser("b");

    await deleteUserData(a.user.id);

    expect(await prisma.user.findUnique({ where: { id: a.user.id } })).toBeNull();
    expect(await prisma.food.findUnique({ where: { id: a.myFood.id } })).toBeNull();
    expect(await prisma.meal.count({ where: { userId: a.user.id } })).toBe(0);
    expect(await prisma.savedMeal.count({ where: { userId: a.user.id } })).toBe(0);
    expect(await prisma.weightLog.count({ where: { userId: a.user.id } })).toBe(0);
    expect(await prisma.waterLog.count({ where: { userId: a.user.id } })).toBe(0);
    expect(await prisma.aIConversation.count({ where: { userId: a.user.id } })).toBe(0);
    // Public foods stay.
    expect(await prisma.food.findUnique({ where: { id: a.publicFood.id } })).not.toBeNull();

    // The other user is untouched.
    expect(await prisma.user.findUnique({ where: { id: b.user.id } })).not.toBeNull();
    expect(await prisma.food.findUnique({ where: { id: b.myFood.id } })).not.toBeNull();
    expect(await prisma.meal.count({ where: { userId: b.user.id } })).toBe(1);

    await deleteUserData(b.user.id);
  });
});
