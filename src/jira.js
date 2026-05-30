const FIELDS = "summary,status,labels,customfield_10016,assignee,issuetype";

export async function jiraSearch(jql) {
  const url = new URL("/api/jira", window.location.origin);
  url.searchParams.set("jql", jql);

  const res = await fetch(url.toString());

  if (!res.ok) {
    let msg = `Jira API error ${res.status}`;
    try {
      const { errorMessages, message } = await res.json();
      msg = errorMessages?.[0] ?? message ?? msg;
    } catch {}
    throw new Error(msg);
  }

  const { issues } = await res.json();
  return issues ?? [];
}

export function storyPoints(issue) {
  const p = issue.fields?.customfield_10016;
  return typeof p === "number" ? p : null;
}

export function totalStoryPoints(issues) {
  return issues.reduce((sum, i) => sum + (storyPoints(i) ?? 0), 0);
}

export function buildQueries({ project, component, sprintName, goals }) {
  const base = `project = "${project}" AND component = "${component}" AND sprint = "${sprintName}"`;

  const goalLabels = goals.map((_, i) => `goal${i + 1}`);
  const excluded = [...goalLabels, "carryover", "Monitoring"]
    .map((l) => `labels != "${l}"`)
    .join(" AND ");

  return [
    {
      key: "carryovers",
      title: "Carryovers",
      jql: `${base} AND labels = carryover`,
    },
    ...goals.map((goal, i) => ({
      key: `goal${i + 1}`,
      title: `Goal ${i + 1}: ${goal}`,
      goalIndex: i,
      jql: `${base} AND labels = goal${i + 1}`,
    })),
    {
      key: "everything_else",
      title: "Everything else",
      jql: `project = "${project}" AND component = "${component}" AND type != "Support Request" AND type != "Epic" AND ${excluded} AND (labels = APEX OR labels = "Configuration") AND sprint = "${sprintName}"`,
    },
  ];
}
