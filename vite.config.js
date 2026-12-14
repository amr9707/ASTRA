import { account } from "./server/account.js";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { planets } from "./src/data/planets.js";

// Mock API مكتوب بـ JavaScript: يرد على GET /api/planets ببيانات planets.js
function handlePlanets(request, response) {
  if (request.method !== "GET") {
    response.statusCode = 405;
    response.end("Method Not Allowed");
    return;
  }

  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.end(JSON.stringify(planets));
}

function mockApi() {
  return {
    name: "astra-mock-api",
    configureServer(server) {
      server.middlewares.use("/api/account", account);
      server.middlewares.use("/api/planets", handlePlanets);
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/account", account);
      server.middlewares.use("/api/planets", handlePlanets);
    },
  };
}

export default defineConfig({
  server: {
    fs: { deny: ["**/.astra/**", "**/.env*", "**/*.{crt,pem}", "**/.git/**"] },
  },
  plugins: [react(), tailwindcss(), mockApi()],
});
