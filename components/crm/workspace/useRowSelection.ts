"use client";

import { useMemo, useState } from "react";

/**
 * Tracks selected row ids for a list. Ids that no longer exist in `allIds`
 * (e.g. after a delete) are dropped automatically.
 */
export function useRowSelection(allIds: string[], pageIds: string[]) {
  const [rawSelected, setRawSelected] = useState<Set<string>>(() => new Set());

  const selected = useMemo(() => {
    const existing = new Set(allIds);
    return new Set([...rawSelected].filter((id) => existing.has(id)));
  }, [allIds, rawSelected]);

  const pageSelectedCount = pageIds.filter((id) => selected.has(id)).length;
  const allPageSelected = pageIds.length > 0 && pageSelectedCount === pageIds.length;

  function toggle(id: string) {
    setRawSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function togglePage() {
    setRawSelected((current) => {
      const next = new Set(current);
      if (allPageSelected) pageIds.forEach((id) => next.delete(id));
      else pageIds.forEach((id) => next.add(id));
      return next;
    });
  }

  return {
    selectedIds: [...selected],
    count: selected.size,
    isSelected: (id: string) => selected.has(id),
    toggle,
    head: {
      checked: allPageSelected,
      indeterminate: pageSelectedCount > 0 && !allPageSelected,
      disabled: pageIds.length === 0,
      onToggle: togglePage
    },
    clear: () => setRawSelected(new Set())
  };
}
