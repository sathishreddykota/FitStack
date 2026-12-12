import { z } from "zod";
import { ok, parseBody, route } from "@/server/http";
import { requireApiUser } from "@/server/auth";
import { deleteAccount } from "@/server/account";

const deleteSchema = z.object({ confirm: z.literal("DELETE") });

// DELETE /api/user — permanently delete the signed-in user's account and data.
// Body: { "confirm": "DELETE" } so it can't be triggered by accident.
export const DELETE = route("DELETE /api/user", async (req) => {
  const user = await requireApiUser();
  await parseBody(req, deleteSchema);
  await deleteAccount(user);
  return ok({ deleted: true });
});
