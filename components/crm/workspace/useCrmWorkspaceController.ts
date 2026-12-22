"use client";

import { seedData } from "@/lib/seed";
import type { Activity, ActivityType, CrmData, CrmObject, Lead, Opportunity, OpportunityStage } from "@/lib/types";
import type { UserRole } from "@prisma/client";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCrmState } from "../CrmStateProvider";
import {
    applyLeadConversion,
    buildLocalLeadConversion,
    buildRecordChange,
    collectionKey,
    convertLeadInDatabase,
    deleteFromDatabase,
    findById,
    firstRelatedId,
    fullName,
    nextId,
    normalizeActivityType,
    normalizeCrmObject,
    saveActivityToDatabase,
    saveRecordToDatabase,
    today,
    translateValue,
    upsert
} from "./helpers";
import type { Locale } from "@/i18n/routing";
import type {
    ActivityModalState,
    ConvertLeadValues,
    ConvertModalState,
    CrmWorkspaceProps,
    DeleteState,
    ModalState,
    RecordMode
} from "./types";
import { objectMeta } from "./types";

export function useCrmWorkspaceController({
  view,
  recordId,
  initialData = seedData,
  databaseEnabled = false,
  permissions = { canWrite: true, canDelete: true, canTransferOwner: true },
  currentUser = { id: "Duy", name: "Duy", role: "SYSTEM_ADMINISTRATOR" as UserRole, roleLabel: "System Administrator" },
  ownerUsers = [{ id: "Duy", name: "Duy", roleLabel: "Demo User" }]
}: CrmWorkspaceProps) {
  const locale = useLocale() as Locale;
  const tCommon = useTranslations("common");
  const tToast = useTranslations("toast");
  const router = useRouter();
  const crmState = useCrmState();
  const [localData, setLocalData] = useState<CrmData>(() => structuredClone(initialData));
  const [modal, setModal] = useState<ModalState>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteState>(null);
  const [activityModal, setActivityModal] = useState<ActivityModalState>(null);
  const [convertModal, setConvertModal] = useState<ConvertModalState>(null);
  const [toast, setToast] = useState<string>("");
  const [busyMessage, setBusyMessage] = useState<string>("");
  const isBusy = Boolean(busyMessage);
  const data = crmState?.data ?? localData;
  const setData = crmState?.setData ?? setLocalData;
  const resolvedDatabaseEnabled = crmState?.databaseEnabled ?? databaseEnabled;
  const resolvedPermissions = crmState?.permissions ?? permissions;
  const resolvedCurrentUser = crmState?.currentUser ?? currentUser;
  const resolvedOwnerUsers = crmState?.ownerUsers ?? ownerUsers;

  const actions = {
    openCreate: (object: CrmObject) => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotCreateRecords"));
      setModal({ object, mode: "create" });
    },
    openEdit: (object: CrmObject, id: string) => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotEditRecords"));
      setModal({ object, mode: "edit", id });
    },
    openClone: (object: CrmObject, id: string) => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotCloneRecords"));
      setModal({ object, mode: "clone", id });
    },
    openDelete: (object: CrmObject | "activity", id: string, label: string) => {
      if (!resolvedPermissions.canDelete) return setToast(tToast("cannotDeleteData"));
      setDeleteTarget({ object, ids: [id], label });
    },
    openDeleteMany: (object: CrmObject | "activity", ids: string[], label: string) => {
      if (!resolvedPermissions.canDelete) return setToast(tToast("cannotDeleteData"));
      if (!ids.length) return;
      setDeleteTarget({ object, ids, label });
    },
    openActivity: (relatedType: CrmObject, relatedId: string, type: ActivityType) => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotCreateActivities"));
      setActivityModal({ mode: "create", relatedType, relatedId, type });
    },
    openCreateActivity: () => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotCreateActivities"));
      setActivityModal({ mode: "create" });
    },
    openEditActivity: (id: string) => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotEditActivities"));
      setActivityModal({ mode: "edit", id });
    },
    openConvertLead: (leadId: string) => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotConvertLeads"));
      setConvertModal({ leadId });
    },
    moveOpportunity: (id: string, stage: OpportunityStage) => {
      if (!resolvedPermissions.canWrite) return setToast(tToast("cannotEditRecords"));
      void moveOpportunity(id, stage);
    }
  };

  async function moveOpportunity(id: string, stage: OpportunityStage) {
    const previous = findById(data.opportunities, id);
    if (!previous || previous.stage === stage || isBusy) return;

    const replaceOpportunity = (record: Opportunity) =>
      setData((current) => ({ ...current, opportunities: upsert(current.opportunities, record, true) }));
    const moved: Opportunity = { ...previous, stage, updatedAt: today() };

    replaceOpportunity(moved);
    if (resolvedDatabaseEnabled) {
      setBusyMessage(tCommon("saving"));
      // No router.refresh() on success: a late refresh could overwrite the next card the user drags.
      const saved = await saveRecordToDatabase("opportunity", moved, () => undefined).finally(() => setBusyMessage(""));
      if (!saved) {
        replaceOpportunity(previous);
        setToast(tToast("opportunityMoveFailed", { name: previous.name }));
        return;
      }
    }
    setToast(tToast("opportunityMoved", { name: previous.name, stage: translateValue(stage, locale) }));
  }

  function saveRecord(object: CrmObject, mode: RecordMode, values: Record<string, string>, id?: string) {
    const now = today();
    const { nextData, record } = buildRecordChange(data, object, mode, values, now, id, resolvedCurrentUser);

    setData(nextData);
    setToast(tToast("recordSaved", { object: translateValue(object, locale), action: mode === "edit" ? tToast("updated") : tToast("created") }));
    setModal(null);

    if (resolvedDatabaseEnabled) {
      setBusyMessage(tCommon("saving"));
      void saveRecordToDatabase(object, record, setToast, () => router.refresh()).finally(() => setBusyMessage(""));
    }
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    const target = deleteTarget;
    const ids = new Set(target.ids);

    setData((current) => {
      if (target.object === "activity") {
        return { ...current, activities: current.activities.filter((activity) => !ids.has(activity.id)) };
      }
      const isDeletedRelation = (activity: Activity) => activity.relatedType === target.object && ids.has(activity.relatedId);
      if (target.object === "account") {
        return {
          ...current,
          accounts: current.accounts.filter((account) => !ids.has(account.id)),
          contacts: current.contacts.filter((contact) => !ids.has(contact.accountId)),
          opportunities: current.opportunities.filter((opportunity) => !ids.has(opportunity.accountId)),
          activities: current.activities.filter((activity) => !isDeletedRelation(activity))
        };
      }
      const key = collectionKey(target.object);
      return {
        ...current,
        [key]: current[key].filter((record) => !ids.has(record.id)),
        activities: current.activities.filter((activity) => !isDeletedRelation(activity))
      } as CrmData;
    });
    setToast(tToast("deleted", { label: target.label }));
    setDeleteTarget(null);

    if (resolvedDatabaseEnabled) {
      setBusyMessage(tCommon("deleting"));
      void deleteFromDatabase(target.object, target.ids, setToast, () => router.refresh()).finally(() => setBusyMessage(""));
    }
  }

  function saveActivity(values: Record<string, string>) {
    if (!activityModal) return;
    const existing = activityModal.id ? findById(data.activities, activityModal.id) : undefined;
    const relatedType = normalizeCrmObject(values.relatedType || activityModal.relatedType || "lead");
    const activity: Activity = {
      id: activityModal.mode === "edit" && activityModal.id ? activityModal.id : nextId("act", data.activities),
      relatedType,
      relatedId: values.relatedId || activityModal.relatedId || firstRelatedId(data, relatedType),
      type: normalizeActivityType(values.type || activityModal.type || "Task"),
      subject: values.subject.trim(),
      description: values.description.trim(),
      dueDate: values.dueDate || today(),
      status: values.status === "Completed" ? "Completed" : "Open",
      createdBy: values.createdBy.trim() || "Duy",
      createdAt: existing?.createdAt ?? today()
    };
    setData((current) => ({ ...current, activities: upsert(current.activities, activity, activityModal.mode === "edit") }));
    setToast(tToast("activitySaved", { action: activityModal.mode === "edit" ? tToast("updated") : tToast("added") }));
    setActivityModal(null);

    if (resolvedDatabaseEnabled) {
      setBusyMessage(tCommon("saving"));
      void saveActivityToDatabase(activity, setToast, () => router.refresh()).finally(() => setBusyMessage(""));
    }
  }

  async function convertLead(values: ConvertLeadValues) {
    const lead = findById(data.leads, values.leadId) as Lead | undefined;
    if (!lead) return;

    setConvertModal(null);

    if (resolvedDatabaseEnabled) {
      setBusyMessage(tCommon("converting"));
      const result = await convertLeadInDatabase(values, setToast).finally(() => setBusyMessage(""));
      if (!result) return;

      setData((current) => applyLeadConversion(current, result));
      setToast(tToast("converted", { name: fullName(result.contact) }));
      router.refresh();
      return;
    }

    const result = buildLocalLeadConversion(data, lead, values);
    setData((current) => applyLeadConversion(current, result));
    setToast(tToast("converted", { name: fullName(result.contact) }));
  }

  return {
    view,
    recordId,
    data,
    modal,
    deleteTarget,
    activityModal,
    convertModal,
    toast,
    busyMessage,
    isBusy,
    permissions: resolvedPermissions,
    currentUser: resolvedCurrentUser,
    ownerUsers: resolvedOwnerUsers,
    actions,
    saveRecord,
    confirmDelete,
    saveActivity,
    convertLead,
    closeRecordModal: () => setModal(null),
    closeActivityModal: () => setActivityModal(null),
    closeConvertModal: () => setConvertModal(null),
    closeDeleteDialog: () => setDeleteTarget(null)
  };
}

export type CrmWorkspaceController = ReturnType<typeof useCrmWorkspaceController>;
