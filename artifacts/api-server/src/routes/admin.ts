import { Router, type IRouter } from "express";
import { eq, count, sql, desc } from "drizzle-orm";
import { db, applicationsTable, visitorsTable } from "@workspace/db";
import { AdminLoginBody } from "@workspace/api-zod";

const router: IRouter = Router();

const ADMIN_USERNAME = "Abhishek AAZ VISA";
const ADMIN_EMAIL = "info.aazvisa@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "AAZ@2024Admin";
const ADMIN_TOKEN = "aaz-admin-secret-token-2024";

router.post("/admin/login", async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const { username, email, password } = parsed.data;
  const usernameOk = username.trim().toLowerCase() === ADMIN_USERNAME.toLowerCase();
  const emailOk = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
  const passwordOk = password === ADMIN_PASSWORD;

  if (!usernameOk || !emailOk || !passwordOk) {
    res.status(401).json({ success: false, token: "", message: "Access denied. Owner only." });
    return;
  }

  req.log.info("Admin (owner) logged in");
  res.json({ success: true, token: ADMIN_TOKEN, message: "Welcome back, Abhishek!" });
});

router.get("/admin/stats", async (req, res): Promise<void> => {
  const [totalResult] = await db.select({ value: count() }).from(applicationsTable);
  const total = totalResult.value;

  const [pendingResult] = await db
    .select({ value: count() })
    .from(applicationsTable)
    .where(eq(applicationsTable.status, "pending"));

  const [approvedResult] = await db
    .select({ value: count() })
    .from(applicationsTable)
    .where(eq(applicationsTable.status, "approved"));

  const [rejectedResult] = await db
    .select({ value: count() })
    .from(applicationsTable)
    .where(eq(applicationsTable.status, "rejected"));

  const [totalVisitorsResult] = await db.select({ value: count() }).from(visitorsTable);
  const totalVisitors = totalVisitorsResult.value;

  const today = new Date().toISOString().split("T")[0];
  const [todayVisitorsResult] = await db
    .select({ value: count() })
    .from(visitorsTable)
    .where(eq(visitorsTable.date, today));
  const todayVisitors = todayVisitorsResult.value;

  const recentApplications = await db
    .select()
    .from(applicationsTable)
    .orderBy(desc(applicationsTable.createdAt))
    .limit(5);

  const approved = approvedResult.value;
  const successRate = total > 0 ? Math.round((approved / total) * 100) : 0;

  res.json({
    totalApplications: total,
    pendingApplications: pendingResult.value,
    approvedApplications: approved,
    rejectedApplications: rejectedResult.value,
    totalVisitors,
    todayVisitors,
    successRate,
    recentApplications: recentApplications.map((a) => ({
      id: a.id,
      fullName: a.fullName,
      mobile: a.mobile,
      countryCode: a.countryCode,
      email: a.email,
      visaType: a.visaType,
      destination: a.destination,
      passportPhotoUrl: a.passportPhotoUrl,
      passportFrontUrl: a.passportFrontUrl,
      passportBackUrl: a.passportBackUrl,
      status: a.status,
      applicationNumber: a.applicationNumber,
      createdAt: a.createdAt.toISOString(),
      updatedAt: a.updatedAt.toISOString(),
    })),
  });
});

export default router;
