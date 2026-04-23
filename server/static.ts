import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { generateMeta, injectMeta } from "./meta-injection";
import { getCartMetaBySlug, getInventoryForSSR } from "./routes";

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  const indexHtmlPath = path.resolve(distPath, "index.html");
  const baseHtml = fs.readFileSync(indexHtmlPath, "utf-8");

  // Hashed assets (JS, CSS, images in /assets/) get 1-year immutable cache
  app.use(
    "/assets",
    express.static(path.join(distPath, "assets"), {
      maxAge: "1y",
      immutable: true,
    }),
  );

  // All other static files (favicon, robots.txt, sitemaps, sw.js, etc.)
  // use no-cache so they're always fresh
  app.use(express.static(distPath, { maxAge: 0 }));

  // Fall through: serve index.html with injected per-page meta tags
  app.use("/{*path}", (req, res) => {
    const pathname = (req.originalUrl || "/").split("?")[0] || "/";
    try {
      const meta = generateMeta(pathname, getCartMetaBySlug, getInventoryForSSR);
      const html = injectMeta(baseHtml, meta, pathname);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      res.send(html);
    } catch {
      res.sendFile(indexHtmlPath);
    }
  });
}
