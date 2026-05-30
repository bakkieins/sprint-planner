import React from "react";
import StatusBadge from "./StatusBadge.jsx";
import { storyPoints, totalStoryPoints } from "../jira.js";

export default function IssueTable({ issues, domain }) {
  if (!issues?.length) {
    return (
      <p style={{ color: "var(--color-text-secondary)", fontSize: 13, margin: "8px 0 4px", fontStyle: "italic" }}>
        No issues found
      </p>
    );
  }

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, tableLayout: "fixed" }}>
      <colgroup>
        <col style={{ width: "40%" }} />
        <col style={{ width: "16%" }} />
        <col style={{ width: "7%" }} />
        <col style={{ width: "22%" }} />
        <col style={{ width: "15%" }} />
      </colgroup>
      <thead>
        <tr style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
          {["Summary", "Status", "SP", "Assignee", "Key"].map((h) => (
            <th key={h} style={{ textAlign: "left", padding: "6px 8px", color: "var(--color-text-secondary)", fontWeight: 400, fontSize: 11 }}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {issues.map((issue) => (
          <tr key={issue.id} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
            <td style={{ padding: "8px", color: "var(--color-text-primary)", lineHeight: 1.4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {issue.fields?.summary}
            </td>
            <td style={{ padding: "8px" }}>
              <StatusBadge status={issue.fields?.status?.name} />
            </td>
            <td style={{ padding: "8px", color: "var(--color-text-secondary)", fontFamily: "var(--font-mono)", fontSize: 12, textAlign: "center" }}>
              {storyPoints(issue) ?? "–"}
            </td>
            <td style={{ padding: "8px", color: "var(--color-text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 12 }}>
              {issue.fields?.assignee?.displayName ?? "Unassigned"}
            </td>
            <td style={{ padding: "8px" }}>
              <a
                href={`https://${domain}/browse/${issue.key}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}
              >
                {issue.key}
              </a>
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={2} style={{ padding: "6px 8px", color: "var(--color-text-secondary)", fontSize: 11 }}>
            {issues.length} {issues.length === 1 ? "issue" : "issues"}
          </td>
          <td style={{ padding: "6px 8px", color: "var(--color-text-primary)", fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 500, textAlign: "center" }}>
            {totalStoryPoints(issues)}
          </td>
          <td colSpan={2} />
        </tr>
      </tfoot>
    </table>
  );
}
