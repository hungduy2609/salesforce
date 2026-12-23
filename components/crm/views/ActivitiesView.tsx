"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/routing";
import type { CrmData } from "@/lib/types";
import {
  Badge,
  EmptyState,
  ObjectHeader,
  SelectCheckbox,
  activityRelatedHref,
  activitySearchText,
  capitalize,
  relatedLabel,
  sortActivities,
  translateValue
} from "../workspace/helpers";
import type { Actions, CrmPermissions, SortState } from "../workspace/types";
import { useRowSelection } from "../workspace/useRowSelection";

export function ActivitiesView({ data, actions, permissions }: { data: CrmData; actions: Actions; permissions: CrmPermissions }) {
  const locale = useLocale() as Locale;
  const tCommon = useTranslations("common");
  const tActivities = useTranslations("activities");
  const tCrm = useTranslations("crm");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState<SortState>({ key: "dueDate", direction: "desc" });
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const rows = useMemo(() => {
    const searched = data.activities.filter((activity) => activitySearchText(activity, data).includes(search.toLowerCase()));
    const filtered = filter === "all" ? searched : searched.filter((activity) => activity.status === filter || activity.type === filter || activity.relatedType === filter);
    return [...filtered].sort((a, b) => sortActivities(a, b, sort, data));
  }, [data, filter, search, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const visible = rows.slice((page - 1) * pageSize, page * pageSize);
  const allIds = useMemo(() => data.activities.map((activity) => activity.id), [data.activities]);
  const selection = useRowSelection(allIds, visible.map((activity) => activity.id));

  function deleteSelected() {
    const ids = selection.selectedIds;
    if (!ids.length) return;
    const label = ids.length === 1
      ? data.activities.find((activity) => activity.id === ids[0])?.subject ?? tActivities("title")
      : tCommon("bulkLabel", { count: ids.length, object: tActivities("title") });
    actions.openDeleteMany("activity", ids, label);
  }

  const filterOptions = ["Open", "Completed", "Call", "Task", "Note", "Email", "lead", "account", "contact", "opportunity"];

  function toggleSort(key: string) {
    setSort((current) => ({ key, direction: current.key === key && current.direction === "asc" ? "desc" : "asc" }));
  }

  return (
    <section className="page-stack" data-testid="page-activities">
      <ObjectHeader title={tActivities("title")} subtitle={tActivities("subtitle", { count: rows.length })}>
        {permissions.canWrite ? (
          <button className="button primary" data-testid="btn-new-activity" onClick={actions.openCreateActivity}>{tActivities("newActivity")}</button>
        ) : null}
      </ObjectHeader>

      <div className="list-card" data-testid="list-activities">
        <div className="list-toolbar" data-testid="toolbar-activities">
          <label>
            {tCommon("listView")}
            <select data-testid="select-activity-list-view" defaultValue="all">
              <option value="all">{tActivities("allActivities")}</option>
              <option value="mine">{tActivities("myActivities")}</option>
              <option value="open">{tActivities("openActivities")}</option>
            </select>
          </label>
          <label className="toolbar-search">
            {tCommon("searchThisList")}
            <input
              data-testid="input-activity-search"
              value={search}
              placeholder={tActivities("searchPlaceholder")}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </label>
          <label>
            {tCommon("filter")}
            <select
              data-testid="select-activity-status"
              value={filter}
              onChange={(event) => {
                setFilter(event.target.value);
                setPage(1);
              }}
            >
              <option value="all">{tCommon("all")}</option>
              {filterOptions.map((option) => <option key={option} value={option}>{translateValue(capitalize(option), locale)}</option>)}
            </select>
          </label>
          <button className="button ghost" data-testid="btn-refresh-activity" onClick={() => setPage(1)}>{tCommon("refresh")}</button>
        </div>

        {permissions.canDelete && selection.count > 0 ? (
          <div className="bulk-bar" data-testid="bulk-bar-activities">
            <span data-testid="bulk-count-activities">{tCommon("selectedCount", { count: selection.count })}</span>
            <button className="button ghost" data-testid="btn-clear-selection-activity" onClick={selection.clear}>{tCommon("clearSelection")}</button>
            <button className="button danger" data-testid="btn-delete-selected-activity" onClick={deleteSelected}>{tCommon("deleteSelected", { count: selection.count })}</button>
          </div>
        ) : null}

        <div className="table-wrap">
          <table data-testid="table-activities">
            <thead>
              <tr>
                <th>{permissions.canDelete ? <SelectCheckbox label={tCommon("selectAllActivities")} testId="checkbox-activity-select-all" {...selection.head} /> : <input aria-label={tCommon("selectAllActivities")} type="checkbox" disabled />}</th>
                {[ ["subject", "Subject"], ["type", "Type"], ["related", "Related To"], ["dueDate", "Due Date"], ["status", "Status"], ["createdBy", "Assigned To"] ].map(([key, label]) => (
                  <th key={key}><button onClick={() => toggleSort(key)}>{translateValue(label, locale)}{sort.key === key ? (sort.direction === "asc" ? " ↑" : " ↓") : ""}</button></th>
                ))}
                <th>{tCommon("actions")}</th>
              </tr>
            </thead>
            <tbody>
              {visible.length ? visible.map((activity) => (
                <tr key={activity.id} data-testid="row-activity" className={selection.isSelected(activity.id) ? "selected" : undefined}>
                  <td>{permissions.canDelete ? <SelectCheckbox label={tCommon("selectRecord", { record: activity.subject })} testId="checkbox-activity-row" checked={selection.isSelected(activity.id)} onToggle={() => selection.toggle(activity.id)} /> : <input aria-label={tCommon("selectRecord", { record: activity.subject })} type="checkbox" disabled />}</td>
                  <td data-testid="cell-activity-name"><strong>{activity.subject}</strong><small className="cell-note">{activity.description || tCommon("noDescription")}</small></td>
                  <td><Badge value={activity.type} /></td>
                  <td><Link href={activityRelatedHref(activity)}>{relatedLabel(activity, data)}</Link><small className="cell-note">{translateValue(activity.relatedType, locale)}</small></td>
                  <td>{activity.dueDate}</td>
                  <td><Badge value={activity.status} /></td>
                  <td>{activity.createdBy}</td>
                  <td>
                    <div className="row-actions" data-testid="row-actions-activity">
                      <Link className="mini-link" href={activityRelatedHref(activity)}>{tCrm("actions.viewRelated")}</Link>
                      {permissions.canWrite ? <button onClick={() => actions.openEditActivity(activity.id)}>{tCommon("edit")}</button> : null}
                      {permissions.canDelete ? <button onClick={() => actions.openDelete("activity", activity.id, activity.subject)}>{tCommon("delete")}</button> : null}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={8}><EmptyState object={tCrm("objects.activity")} onCreate={permissions.canWrite ? actions.openCreateActivity : undefined} /></td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination" data-testid="pagination-activities">
          <span>{tCommon("pageOf", { page, pageCount })}</span>
          <button className="button" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>{tCommon("previous")}</button>
          <button className="button" disabled={page === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>{tCommon("next")}</button>
        </div>
      </div>
    </section>
  );
}
