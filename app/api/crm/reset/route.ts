import {
  ActivityStatus as DbActivityStatus,
  ActivityType as DbActivityType,
  ContactStatus as DbContactStatus,
  CrmObject as DbCrmObject,
  LeadStatus as DbLeadStatus,
  OpportunityStage as DbOpportunityStage
} from "@prisma/client";
import { NextResponse } from "next/server";
import { requireCrmPermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { seedData } from "@/lib/seed";

export const runtime = "nodejs";

const activityTypeMap: Record<string, DbActivityType> = {
  Call: DbActivityType.CALL,
  Task: DbActivityType.TASK,
  Note: DbActivityType.NOTE,
  Email: DbActivityType.EMAIL
};

const activityStatusMap: Record<string, DbActivityStatus> = {
  Open: DbActivityStatus.OPEN,
  Completed: DbActivityStatus.COMPLETED
};

const crmObjectMap: Record<string, DbCrmObject> = {
  lead: DbCrmObject.LEAD,
  account: DbCrmObject.ACCOUNT,
  contact: DbCrmObject.CONTACT,
  opportunity: DbCrmObject.OPPORTUNITY
};

const leadStatusMap: Record<string, DbLeadStatus> = {
  New: DbLeadStatus.NEW,
  Working: DbLeadStatus.WORKING,
  Qualified: DbLeadStatus.QUALIFIED,
  Converted: DbLeadStatus.CONVERTED,
  Lost: DbLeadStatus.LOST
};

const contactStatusMap: Record<string, DbContactStatus> = {
  Active: DbContactStatus.ACTIVE,
  Inactive: DbContactStatus.INACTIVE
};

const opportunityStageMap: Record<string, DbOpportunityStage> = {
  Prospecting: DbOpportunityStage.PROSPECTING,
  Qualification: DbOpportunityStage.QUALIFICATION,
  Proposal: DbOpportunityStage.PROPOSAL,
  Negotiation: DbOpportunityStage.NEGOTIATION,
  "Closed Won": DbOpportunityStage.CLOSED_WON,
  "Closed Lost": DbOpportunityStage.CLOSED_LOST
};

function toDate(value: string) {
  return new Date(`${value}T00:00:00.000Z`);
}

export async function POST() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Database is not configured" }, { status: 503 });
  }

  const auth = await requireCrmPermission("delete");
  if (auth.response) return auth.response;

  await prisma.$transaction([
    prisma.activity.deleteMany(),
    prisma.opportunity.deleteMany(),
    prisma.contact.deleteMany(),
    prisma.lead.deleteMany(),
    prisma.account.deleteMany()
  ]);

  await prisma.account.createMany({
    data: seedData.accounts.map((a) => ({
      id: a.id,
      name: a.name,
      industry: a.industry ?? null,
      website: a.website ?? null,
      phone: a.phone ?? null,
      owner: a.owner,
      createdAt: toDate(a.createdAt),
      updatedAt: toDate(a.updatedAt)
    }))
  });

  await prisma.contact.createMany({
    data: seedData.contacts.map((c) => ({
      id: c.id,
      firstName: c.firstName,
      lastName: c.lastName,
      accountId: c.accountId ?? null,
      title: c.title ?? null,
      department: c.department ?? null,
      email: c.email ?? null,
      phone: c.phone ?? null,
      mobile: c.mobile ?? null,
      status: contactStatusMap[c.status],
      owner: c.owner,
      createdAt: toDate(c.createdAt),
      updatedAt: toDate(c.updatedAt)
    }))
  });

  await prisma.lead.createMany({
    data: seedData.leads.map((l) => ({
      id: l.id,
      firstName: l.firstName,
      lastName: l.lastName,
      company: l.company ?? null,
      title: l.title ?? null,
      email: l.email ?? null,
      phone: l.phone ?? null,
      source: l.source ?? null,
      status: leadStatusMap[l.status],
      owner: l.owner,
      createdAt: toDate(l.createdAt),
      updatedAt: toDate(l.updatedAt)
    }))
  });

  await prisma.opportunity.createMany({
    data: seedData.opportunities.map((o) => ({
      id: o.id,
      name: o.name,
      accountId: o.accountId,
      contactId: o.contactId ?? null,
      amount: o.amount ?? null,
      stage: opportunityStageMap[o.stage],
      closeDate: toDate(o.closeDate),
      owner: o.owner,
      createdAt: toDate(o.createdAt),
      updatedAt: toDate(o.updatedAt)
    }))
  });

  await prisma.activity.createMany({
    data: seedData.activities.map((a) => ({
      id: a.id,
      relatedType: crmObjectMap[a.relatedType],
      relatedId: a.relatedId,
      type: activityTypeMap[a.type],
      subject: a.subject,
      description: a.description ?? null,
      dueDate: toDate(a.dueDate),
      status: activityStatusMap[a.status],
      createdBy: a.createdBy,
      createdAt: toDate(a.createdAt)
    }))
  });

  return NextResponse.json({ ok: true });
}
