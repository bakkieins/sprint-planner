import React, { useState } from "react";

export default function ConfigPanel({ config, onSave }) {
  const [local, setLocal] = useState(config);

  const set = (k, v) => setLocal((l) => ({ ...l, [k]: v }));

  const setGoal = (i, v) =>
    setLocal((l) => {
      const goals = [...l.goals];
      goals[i] = v;
      return { ...l, goals };
    });

  const addGoal = () =>
    setLocal((l) => ({ ...l, goals: [...l.goals, ""] }));

  const removeGoal = (i) =>
    setLocal((l) => ({ ...l, goals: l.goals.filter((_, idx) => idx !== i) }));

  const field = (label, key, placeholder) => (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", color: "var(--color-text-secondary)", fontSize: 12, marginBottom: 4 }}>
        {label}
      </label>
      <input
        value={local[key]}
        onChange={(e) => set(key, e.target.value)}
        placeholder={placeholder}
        style={{ width: "100%" }}
      />
    </div>
  );

  return (
    <div style={{
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--radius-lg)",
      padding: "16px 20px",
      marginBottom: 20,
      background: "var(--color-bg-secondary)",
    }}>
      <div style={{ fontSize: 11, color: "var(--color-text-secondary)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 14 }}>
        Sprint config
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 16px" }}>
        <div>{field("Sprint name", "sprintName", "Sprint 3 (SBP)")}</div>
        <div>{field("Project", "project", "Platform Operations")}</div>
        <div>{field("Component", "component", "Scalable Business Platform")}</div>
      </div>

      <div style={{ marginTop: 4 }}>
        <div style={{ color: "var(--color-text-secondary)", fontSize: 12, marginBottom: 8 }}>Goals</div>
        {local.goals.map((goal, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
            <span style={{ color: "var(--color-text-secondary)", fontSize: 11, fontFamily: "var(--font-mono)", minWidth: 44 }}>
              goal{i + 1}
            </span>
            <input
              value={goal}
              onChange={(e) => setGoal(i, e.target.value)}
              placeholder={`Goal ${i + 1}…`}
              style={{ flex: 1 }}
            />
            <button onClick={() => removeGoal(i)} aria-label="Remove goal" style={{ padding: "6px 8px", minWidth: "auto" }}>
              <i className="ti ti-x" aria-hidden="true" style={{ fontSize: 14 }} />
            </button>
          </div>
        ))}
        <button onClick={addGoal} style={{ fontSize: 12, marginTop: 4 }}>
          <i className="ti ti-plus" aria-hidden="true" />
          Add goal
        </button>
      </div>

      <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
        <button onClick={() => onSave(local)} style={{ fontWeight: 500 }}>
          Load sprint →
        </button>
      </div>
    </div>
  );
}
