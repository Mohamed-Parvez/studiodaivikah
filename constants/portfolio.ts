import type { FilterButton } from "@/types";

/** Portfolio project categories supported by the admin form and public filter bar. */
export const PORTFOLIO_PROJECT_TYPES: readonly string[] = [
  "architecture",
  "interior design",
  "visualization",
  "project management",
  "sustainability",
  "ongoing",
  "completed",
];

/** Public portfolio filter buttons derived cleanly with ALL prepended. */
export const PORTFOLIO_FILTER_BUTTONS: FilterButton[] = [
  { id: 1, label: "ALL" },
  ...PORTFOLIO_PROJECT_TYPES.map((type, idx) => ({
    id: idx + 2,
    label: type.toUpperCase(),
  })),
];
