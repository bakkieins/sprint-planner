import React from "react";

const STATUS_MAP = {
  "backlog":              { label: "Backlog",          color: "var(--color-text-secondary)" },
  "in progress":          { label: "In progress",      color: "var(--color-text-info)" },
  "blocked":              { label: "Blocked",          color: "var(--color-text-danger)" },
  "deployed on prod":     { label: "On prod",          color: "var(--color-text-success)" },
  "ready for deployment": { label: "Ready to deploy",  color: "var(--color-text-warning)" },
  "done":                 { label: "Done",             color: "var(--color-text-success)" },
  "closed":               { label: "Closed",           color: "var(--color-text-secondary)" },
};

export default function StatusBadge({ status }) {
  const s = STATUS_MAP[(status || "").toLowerCase()] ?? {
    label: status || "–",
    color: "var(--color-text-secondary)",
  };
  return (
    <span style={{ color: s.color, fontSize: 11, fontWeight: 500, whiteSpace: "nowrap" }}>
      {s.label}
    </span>
  );
}
