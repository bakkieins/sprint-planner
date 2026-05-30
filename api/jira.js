/**
 * Vercel serverless function — proxies JQL queries to Jira.
 *
 * Credentials live in Vercel environment variables and never reach the browser:
 *   JIRA_DOMAIN   trustedshops.atlassian.net
 *   JIRA_EMAIL    your.name@trustedshops.com
 *   JIRA_TOKEN    <API token>
 */

const FIELDS = "summary,status,labels,customfield_10016,assignee,issuetype";

export default async function handler(req, res) {
  const { JIRA_DOMAIN, JIRA_EMAIL, JIRA_TOKEN } = process.env;

  if (!JIRA_DOMAIN || !JIRA_EMAIL || !JIRA_TOKEN) {
    return res.status(500).json({ error: "Jira environment variables not configured." });
  }

  const { jql } = req.query;
  if (!jql) {
    return res.status(400).json({ error: "Missing query parameter: jql" });
  }

  const url = new URL(`https://${JIRA_DOMAIN}/rest/api/3/search`);
  url.searchParams.set("jql", jql);
  url.searchParams.set("fields", FIELDS);
  url.searchParams.set("maxResults", "100");

  try {
    const upstream = await fetch(url.toString(), {
      headers: {
        Authorization: `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_TOKEN}`).toString("base64")}`,
        Accept: "application/json",
      },
    });

    const body = await upstream.json();
    res.setHeader("Cache-Control", "no-store");
    res.status(upstream.status).json(body);
  } catch (err) {
    res.status(502).json({ error: "Failed to reach Jira.", detail: err.message });
  }
}
