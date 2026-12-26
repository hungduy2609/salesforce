"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { useRef, useState, type DragEvent } from "react";
import { opportunityStages } from "@/lib/seed";
import type { CrmData, OpportunityStage } from "@/lib/types";
import { ObjectHeader, accountName, currency, slug, translateValue } from "../workspace/helpers";
import type { Actions, CrmPermissions } from "../workspace/types";
import { ObjectRecordsView } from "./ObjectRecordsView";

export function OpportunitiesView({ recordId, kanban = false, data, actions, permissions }: { recordId?: string; kanban?: boolean; data: CrmData; actions: Actions; permissions: CrmPermissions }) {
  if (kanban) return <OpportunityKanban data={data} actions={actions} permissions={permissions} />;
  return <ObjectRecordsView object="opportunity" recordId={recordId} data={data} actions={actions} permissions={permissions} />;
}

function OpportunityKanban({ data, actions, permissions }: { data: CrmData; actions: Actions; permissions: CrmPermissions }) {
  const locale = useLocale() as Locale;
  const tKanban = useTranslations("kanban");
  const tHome = useTranslations("home");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  // Drag events can arrive before React re-renders, so handlers read the id from a ref.
  const draggingIdRef = useRef<string | null>(null);
  const [dropStage, setDropStage] = useState<OpportunityStage | null>(null);

  function endDrag() {
    draggingIdRef.current = null;
    setDraggingId(null);
    setDropStage(null);
  }

  function handleDragStart(event: DragEvent, id: string) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
    draggingIdRef.current = id;
    setDraggingId(id);
  }

  function handleDragOver(event: DragEvent, stage: OpportunityStage) {
    if (!draggingIdRef.current) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setDropStage(stage);
  }

  function handleDragLeave(event: DragEvent<HTMLElement>) {
    // Moving between cards inside the column also fires dragleave.
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropStage(null);
  }

  function handleDrop(event: DragEvent, stage: OpportunityStage) {
    const id = draggingIdRef.current;
    if (!id) return;
    event.preventDefault();
    actions.moveOpportunity(id, stage);
    // The card remounts in its new column, so its dragend may never reach React.
    endDrag();
  }

  return (
    <section className="page-stack" data-testid="page-opportunity-kanban">
      <ObjectHeader title={tKanban("title")} subtitle={tKanban("subtitle")}>
        {permissions.canWrite ? <button className="button primary" data-testid="btn-new-opportunity" onClick={() => actions.openCreate("opportunity")}>{tHome("newOpportunity")}</button> : null}
      </ObjectHeader>
      <div className="kanban-board" data-testid="kanban-opportunities">
        {opportunityStages.map((stage) => {
          const cards = data.opportunities.filter((opportunity) => opportunity.stage === stage);
          const total = cards.reduce((sum, opportunity) => sum + opportunity.amount, 0);
          return (
            <section
              className={`kanban-column${dropStage === stage ? " drop-target" : ""}`}
              key={stage}
              aria-label={translateValue(stage, locale)}
              data-testid={`kanban-column-${slug(stage)}`}
              onDragOver={(event) => handleDragOver(event, stage)}
              onDragLeave={handleDragLeave}
              onDrop={(event) => handleDrop(event, stage)}
            >
              <div className="kanban-column-header">
                <h2>{translateValue(stage, locale)}</h2>
                <span>{currency(total)}</span>
              </div>
              {cards.map((opportunity) => (
                <Link
                  className={`kanban-card${draggingId === opportunity.id ? " dragging" : ""}`}
                  href={`/app/opportunities/${opportunity.id}`}
                  key={opportunity.id}
                  data-testid="kanban-card-opportunity"
                  draggable={permissions.canWrite}
                  onDragStart={(event) => handleDragStart(event, opportunity.id)}
                  onDragEnd={endDrag}
                >
                  <strong>{opportunity.name}</strong>
                  <span>{currency(opportunity.amount)}</span>
                  <small>{accountName(opportunity.accountId, data)} / {opportunity.owner}</small>
                </Link>
              ))}
            </section>
          );
        })}
      </div>
    </section>
  );
}
