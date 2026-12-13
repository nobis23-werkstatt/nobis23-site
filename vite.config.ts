import { resolve } from "node:path";
import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = __dirname;

function buildRollupInputs(): Record<string, string> {
  const inputs: Record<string, string> = {
    main: resolve(rootDir, "index.html"),
  };
  const aboPath = resolve(rootDir, "abo-tilger/index.html");
  if (existsSync(aboPath)) {
    inputs["abo-tilger"] = aboPath;
  }
  const offensivPath = resolve(rootDir, "offensiv-tilger/index.html");
  if (existsSync(offensivPath)) {
    inputs["offensiv-tilger"] = offensivPath;
  }
  const aiStudioPath = resolve(rootDir, "ai-studio/index.html");
  if (existsSync(aiStudioPath)) {
    inputs["ai-studio"] = aiStudioPath;
  }
  return inputs;
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: "clean-mpa-routes",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === "/abo-tilger" || req.url?.startsWith("/abo-tilger?")) {
            req.url = req.url.replace("/abo-tilger", "/abo-tilger/index.html");
          } else if (req.url === "/offensiv-tilger" || req.url?.startsWith("/offensiv-tilger?")) {
            req.url = req.url.replace("/offensiv-tilger", "/offensiv-tilger/index.html");
          } else if (req.url === "/ai-studio" || req.url?.startsWith("/ai-studio?")) {
            req.url = req.url.replace("/ai-studio", "/ai-studio/index.html");
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url && /^\/(abo-tilger|offensiv-tilger|ai-studio|plugins|kitchen-buecher|anomalien|impressum|datenschutz|(?:privacy|terms)-[a-z0-9-]+)(?:\?|$)/.test(req.url)) {
            req.url = req.url.replace(/^\/([^?]+)/, "/$1.html");
          }
          next();
        });
      },
    },
  ],
  publicDir: false,
  build: isSsrBuild
    ? {
        outDir: "dist-ssr",
        emptyOutDir: true,
      }
    : {
        outDir: "dist",
        emptyOutDir: true,
        rollupOptions: {
          input: buildRollupInputs(),
        },
      },
}));
