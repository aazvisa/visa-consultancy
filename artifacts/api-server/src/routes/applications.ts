import { Router, type IRouter } from "express";
import { eq, desc, count, and, sql } from "drizzle-orm";
import { db, applicationsTable } from "@workspace/db";
import {
  SubmitApplicationBody,
  ListApplicationsQueryParams,
  GetApplicationParams,
  UpdateApplicationStatusParams,
  UpdateApplicationStatusBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

function generateApplicationNumber(): string {
  const now = new Date();
  const year = now.getFullYear().toString().slice(-2);
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const random = Math.floor(Math.random() * 9000) + 1000;
  return `AAZ${year}${month}${day}${random}`;
}

router.post("/applications", async (req, res): Promise<void> => {
  const parsed = SubmitApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const applicationNumber = generateApplicationNumber();

  const [application] = await db
    .insert(applicationsTable)
    .values({
      fullName: parsed.data.fullName,
      mobile: parsed.data.mobile,
      countryCode: parsed.data.countryCode ?? "+91",
      email: parsed.data.email,
      visaType: parsed.data.visaType,
      destination: parsed.data.destination,
      passportPhotoUrl: parsed.data.passportPhotoUrl ?? null,
      passportFrontUrl: parsed.data.passportFrontUrl ?? null,
      passportBackUrl: parsed.data.passportBackUrl ?? null,
      status: "pending",
      applicationNumber,
    })
    .returning();

  req.log.info({ applicationNumber }, "New visa application submitted");

  res.status(201).json({
    id: application.id,
    fullName: application.fullName,
    mobile: application.mobile,
    countryCode: application.countryCode,
    email: application.email,
    visaType: application.visaType,
    destination: application.destination,
    passportPhotoUrl: application.passportPhotoUrl,
    passportFrontUrl: application.passportFrontUrl,
    passportBackUrl: application.passportBackUrl,
    status: application.status,
    applicationNumber: application.applicationNumber,
    createdAt: application.createdAt.toISOString(),
    updatedAt: application.updatedAt.toISOString(),
  });
});

router.get("/applications", async (req, res): Promise<void> => {
  const queryParsed = ListApplicationsQueryParams.safeParse(req.query);
  const page = queryParsed.success ? (queryParsed.data.page ?? 1) : 1;
  const limit = queryParsed.success ? (queryParsed.data.limit ?? 20) : 20;
  const offset = (page - 1) * limit;

  const [{ value: total }] = await db.select({ value: count() }).from(applicationsTable);

  const applications = await db
    .select()
    .from(applicationsTable)
    .orderBy(desc(applicationsTable.createdAt))
    .limit(limit)
    .offset(offset);

  res.json({
    applications: applications.map((a) => ({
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
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
});

router.get("/applications/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "invalid_id", message: "Invalid application ID" });
    return;
  }

  const [application] = await db
    .select()
    .from(applicationsTable)
    .where(eq(applicationsTable.id, id));

  if (!application) {
    res.status(404).json({ error: "not_found", message: "Application not found" });
    return;
  }

  res.json({
    id: application.id,
    fullName: application.fullName,
    mobile: application.mobile,
    countryCode: application.countryCode,
    email: application.email,
    visaType: application.visaType,
    destination: application.destination,
    passportPhotoUrl: application.passportPhotoUrl,
    passportFrontUrl: application.passportFrontUrl,
    passportBackUrl: application.passportBackUrl,
    status: application.status,
    applicationNumber: application.applicationNumber,
    createdAt: application.createdAt.toISOString(),
    updatedAt: application.updatedAt.toISOString(),
  });
});

router.patch("/applications/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "invalid_id", message: "Invalid application ID" });
    return;
  }

  const parsed = UpdateApplicationStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "validation_error", message: parsed.error.message });
    return;
  }

  const [application] = await db
    .update(applicationsTable)
    .set({ status: parsed.data.status })
    .where(eq(applicationsTable.id, id))
    .returning();

  if (!application) {
    res.status(404).json({ error: "not_found", message: "Application not found" });
    return;
  }

  res.json({
    id: application.id,
    fullName: application.fullName,
    mobile: application.mobile,
    countryCode: application.countryCode,
    email: application.email,
    visaType: application.visaType,
    destination: application.destination,
    passportPhotoUrl: application.passportPhotoUrl,
    passportFrontUrl: application.passportFrontUrl,
    passportBackUrl: application.passportBackUrl,
    status: application.status,
    applicationNumber: application.applicationNumber,
    createdAt: application.createdAt.toISOString(),
    updatedAt: application.updatedAt.toISOString(),
  });
});

export default router;
