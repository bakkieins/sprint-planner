import React from "react";
import { totalStoryPoints } from "../jira.js";

export default function SummaryBar({ sections }) {
  const all = sections.flatMap((s) => s.issues);
  const blocked = all.filter((i) => (i.fields?.status?.name || "").toLowerCase() === "blocked").length;
  const inProgress = all.filter((i) => (i.fields?.status?.name || "").toLowerCase() === "in progress").length;

  const stats = [
    { label: "Total tickets", val: all.length },
    { label: "Story points", val: totalStoryPoints(all) },
    { label: "In progress", val: inProgress },
    { label: "Blocked", val: blocked },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 20 }}>
      {stats.map(({ label, val }) => (
        <div key={label} style={{
          background: "var(--color-bg-secondary)",
          borderRadius: "var(--radius-md)",
          padding: "12px 14px",
        }}>
          <div style={{ color: "var(--color-text-secondary)", fontSize: 12, marginBottom: 4 }}>{label}</div>
          <div style={{ fontSize: 22, fontWeight: 500, color: "var(--color-text-primary)", fontFamily: "var(--font-mono)" }}>{val}</div>
        </div>
      ))}
    </div>
  );
}
