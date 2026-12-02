// Production server: serves the Vite build in dist/. Run `npm run build` first.
import express from "express";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, "dist");
const PORT = process.env.PORT || 3000;
const BASE = "/portfolio"; // must match `base` in vite.config.js

if (!existsSync(path.join(dist, "index.html"))) {
  console.error('No build found in dist/. Run "npm run build" first.');
  process.exit(1);
}

const app = express();
app.disable("x-powered-by");

// Hashed bundles never change, so they can be cached for a long time.
app.use(`${BASE}/assets`, express.static(path.join(dist, "assets"), { immutable: true, maxAge: "1y" }));
app.use(BASE, express.static(dist, { maxAge: "1h" }));

// Single-page app: any other page under the base is handled by React Router.
app.get(`${BASE}/{*splat}`, (_req, res) => res.sendFile(path.join(dist, "index.html")));
app.get("/", (_req, res) => res.redirect(`${BASE}/`));

app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}${BASE}/`));
