"use server";

import { auth } from "@/auth";
import { db } from "@/db";
import { testResults } from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const addResultSchema = z.object({
  testTypeId: z.string().uuid(),
  value: z.coerce.number().finite(),
  takenOn: z.string().min(1),
  notes: z.string().optional(),
});

export async function addResult(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  const parsed = addResultSchema.parse({
    testTypeId: formData.get("testTypeId"),
    value: formData.get("value"),
    takenOn: formData.get("takenOn"),
    notes: formData.get("notes") || undefined,
  });

  await db.insert(testResults).values({
    userId: session.user.id,
    testTypeId: parsed.testTypeId,
    value: parsed.value.toString(),
    takenOn: new Date(parsed.takenOn),
    notes: parsed.notes,
  });

  revalidatePath("/dashboard");
}

export async function deleteResult(resultId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  await db
    .delete(testResults)
    .where(
      and(eq(testResults.id, resultId), eq(testResults.userId, session.user.id)),
    );

  revalidatePath("/dashboard");
}
