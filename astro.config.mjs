import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

const { SITE_URL, BASE_PATH } = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");

export default defineConfig({
  site: SITE_URL || undefined,
  base: BASE_PATH || "/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
