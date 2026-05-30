import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api/jira": {
          target: `https://${env.JIRA_DOMAIN}`,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/jira/, "/rest/api/3/search"),
          headers: {
            Authorization: `Basic ${Buffer.from(
              `${env.JIRA_EMAIL}:${env.JIRA_TOKEN}`
            ).toString("base64")}`,
          },
        },
      },
    },
  };
});
