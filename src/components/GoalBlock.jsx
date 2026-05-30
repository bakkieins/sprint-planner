import React, { useState } from "react";
import IssueTable from "./IssueTable.jsx";
import { totalStoryPoints } from "../jira.js";

export default function GoalBlock({ title, issues, domain, accent, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  const count = issues?.length ?? 0;
  const pts = totalStoryPoints(issues ?? []);

  return (
    <div style={{
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      marginBottom: 10,
    }}>
      <div
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px",
          borderLeft: `3px solid ${accent}`,
          cursor: "pointer",
          userSelect: "none",
          background: "var(--color-bg-secondary)",
        }}
      >
        <span style={{ fontWeight: 500, fontSize: 13, color: "var(--color-text-primary)" }}>{title}</span>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ color: "var(--color-text-secondary)", fontSize: 12 }}>
            {count} tickets · {pts} SP
          </span>
          <i className={`ti ti-chevron-${open ? "up" : "down"}`} aria-hidden="true"
            style={{ fontSize: 14, color: "var(--color-text-secondary)" }} />
        </div>
      </div>
      {open && (
        <div style={{ padding: "0 12px 10px", background: "var(--color-bg-primary)" }}>
          <IssueTable issues={issues} domain={domain} />
        </div>
      )}
    </div>
  );
}
