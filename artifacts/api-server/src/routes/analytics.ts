import { Router, type IRouter } from "express";
import { count } from "drizzle-orm";
import { db, visitorsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/analytics/visitor", async (req, res): Promise<void> => {
  const today = new Date().toISOString().split("T")[0];

  await db.insert(visitorsTable).values({ date: today });

  const [result] = await db.select({ value: count() }).from(visitorsTable);

  res.json({ totalVisitors: result.value });
});

export default router;
