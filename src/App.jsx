import React, { useState, useCallback } from "react";
import { jiraSearch, buildQueries } from "./jira.js";
import DEFAULT_CONFIG from "./config.js";
import ConfigPanel from "./components/ConfigPanel.jsx";
import GoalBlock from "./components/GoalBlock.jsx";
import SummaryBar from "./components/SummaryBar.jsx";

const GOAL_ACCENTS = ["#534AB7", "#185FA5", "#0F6E56", "#993C1D", "#993556", "#854F0B", "#3B6D11"];

export default function App() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [showConfig, setShowConfig] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sections, setSections] = useState(null);

  const load = useCallback(async (cfg) => {
    setLoading(true);
    setError(null);
    setConfig(cfg);

    try {
      const queries = buildQueries(cfg);
      const results = await Promise.all(
        queries.map(async (q) => ({ ...q, issues: await jiraSearch(q.jql) }))
      );
      setSections(results);
      setShowConfig(false);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const accentFor = (section) =>
    section.goalIndex !== undefined
      ? GOAL_ACCENTS[section.goalIndex % GOAL_ACCENTS.length]
      : "var(--color-border-secondary)";

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
      <h1 className="sr-only">Sprint planning overview</h1>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 11, color: "var(--color-text-secondary)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
            Sprint planning
          </div>
          <div style={{ fontSize: 24, fontWeight: 500, color: "var(--color-text-primary)" }}>
            {config.sprintName}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setShowConfig((v) => !v)} style={{ fontSize: 12 }}>
            <i className={`ti ti-${showConfig ? "chevron-up" : "settings"}`} aria-hidden="true" />
            {showConfig ? "Hide" : "Config"}
          </button>
          {sections && (
            <button onClick={() => load(config)} disabled={loading} style={{ fontSize: 12, fontWeight: 500 }}>
              <i className="ti ti-refresh" aria-hidden="true" />
              {loading ? "Loading…" : "Refresh"}
            </button>
          )}
        </div>
      </div>

      {showConfig && <ConfigPanel config={config} onSave={load} />}

      {error && (
        <div style={{
          background: "var(--color-bg-danger)",
          border: "0.5px solid var(--color-border-danger)",
          borderRadius: "var(--radius-md)",
          padding: "10px 14px",
          color: "var(--color-text-danger)",
          fontSize: 13,
          marginBottom: 16,
        }}>
          <i className="ti ti-alert-triangle" aria-hidden="true" style={{ marginRight: 6 }} />
          {error}
        </div>
      )}

      {loading && !sections && (
        <div style={{ color: "var(--color-text-secondary)", fontSize: 13, textAlign: "center", padding: "4rem 0" }}>
          <i className="ti ti-loader" aria-hidden="true" style={{ marginRight: 8 }} />
          Loading sprint data from Jira…
        </div>
      )}

      {sections && (
        <>
          <SummaryBar sections={sections} />
          {sections.map((s) => (
            <GoalBlock
              key={s.key}
              title={s.title}
              issues={s.issues}
              domain={config.domain}
              accent={accentFor(s)}
              defaultOpen={s.key !== "everything_else"}
            />
          ))}
        </>
      )}
    </div>
  );
}
