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

const CLEAN_STATIC_SLUGS =
  "abo-tilger|offensiv-tilger|ai-studio|plugins|kitchen-buecher|shop|dsp|dsp-danke|trinity-studio|portal-gun|anomalien|kodex|preise|pricing|faq|ueber|about|impressum|datenschutz|arena|visualizer";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: "clean-mpa-routes",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url?.startsWith("/.netlify/images?")) {
            try {
              const target = new URL(req.url, "http://localhost").searchParams.get("url");
              if (target && target.startsWith("/")) {
                req.url = target;
              }
            } catch {}
          } else if (req.url === "/en" || req.url === "/en/" || req.url?.startsWith("/en/?")) {
            req.url = req.url.replace(/^\/en\/?/, "/index.html");
          } else if (req.url === "/abo-tilger" || req.url?.startsWith("/abo-tilger?") || req.url === "/en/abo-tilger" || req.url?.startsWith("/en/abo-tilger?")) {
            req.url = req.url.replace(/^\/(?:en\/)?abo-tilger/, "/abo-tilger/index.html");
          } else if (req.url === "/offensiv-tilger" || req.url?.startsWith("/offensiv-tilger?") || req.url === "/en/offensiv-tilger" || req.url?.startsWith("/en/offensiv-tilger?")) {
            req.url = req.url.replace(/^\/(?:en\/)?offensiv-tilger/, "/offensiv-tilger/index.html");
          } else if (req.url === "/ai-studio" || req.url?.startsWith("/ai-studio?") || req.url === "/en/ai-studio" || req.url?.startsWith("/en/ai-studio?")) {
            req.url = req.url.replace(/^\/(?:en\/)?ai-studio/, "/ai-studio/index.html");
          } else if (req.url && /^\/kitchen-buecher\/[a-z0-9-]+(?:\?|$)/.test(req.url)) {
            req.url = req.url.replace(/^\/(kitchen-buecher\/[a-z0-9-]+)/, "/$1.html");
          } else if (req.url === "/root" || req.url === "/root/" || req.url?.startsWith("/root?") || req.url === "/en/root" || req.url?.startsWith("/en/root?")) {
            req.url = "/root/index.html";
          } else if (req.url === "/en/shop" || req.url?.startsWith("/en/shop?")) {
            req.url = req.url.replace(/^\/en\/shop/, "/en/kitchen-buecher.html");
          } else if (req.url && new RegExp(`^/en/(${CLEAN_STATIC_SLUGS})(?:\\?|$)`).test(req.url)) {
            req.url = req.url.replace(/^\/en\/([^?]+)/, "/en/$1.html");
          } else if (req.url && new RegExp(`^/(${CLEAN_STATIC_SLUGS}|(?:privacy|terms)-[a-z0-9-]+)(?:\\?|$)`).test(req.url)) {
            req.url = req.url.replace(/^\/([^?]+)/, "/$1.html");
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url?.startsWith("/.netlify/images?")) {
            try {
              const target = new URL(req.url, "http://localhost").searchParams.get("url");
              if (target && target.startsWith("/")) {
                req.url = target;
              }
            } catch {}
          } else if (req.url === "/en" || req.url === "/en/" || req.url?.startsWith("/en/?")) {
            req.url = req.url.replace(/^\/en\/?/, "/en/index.html");
          } else if (req.url && /^\/kitchen-buecher\/[a-z0-9-]+(?:\?|$)/.test(req.url)) {
            req.url = req.url.replace(/^\/(kitchen-buecher\/[a-z0-9-]+)/, "/$1.html");
          } else if (req.url === "/root" || req.url === "/root/" || req.url?.startsWith("/root?") || req.url === "/en/root" || req.url?.startsWith("/en/root?")) {
            req.url = "/root/index.html";
          } else if (req.url === "/en/shop" || req.url?.startsWith("/en/shop?")) {
            req.url = req.url.replace(/^\/en\/shop/, "/en/kitchen-buecher.html");
          } else if (req.url && new RegExp(`^/en/(${CLEAN_STATIC_SLUGS})(?:\\?|$)`).test(req.url)) {
            req.url = req.url.replace(/^\/en\/([^?]+)/, "/en/$1.html");
          } else if (
            req.url &&
            new RegExp(`^/(${CLEAN_STATIC_SLUGS}|(?:privacy|terms)-[a-z0-9-]+)(?:\\?|$)`).test(req.url)
          ) {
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
