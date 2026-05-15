import { join } from "path";
import pkg from "./package.json";

// https://nitro.unjs.io/config
export default defineNitroConfig({
  // Cloudflare Pages preset - this is critical
  preset: "cloudflare-pages",
  
  // Remove noPublicDir - it was blocking the .output/public folder creation
  // noPublicDir: true,  // ← REMOVED - this caused the "no .output/public" error
  
  compatibilityDate: "2025-04-20",
  srcDir: "./src",
  
  // Explicit output directories (optional but recommended)
  output: {
    publicDir: ".output/public",
    serverDir: ".output/server"
  },
  
  runtimeConfig: {
    version: pkg.version
  },
  
  alias: {
    "@": join(__dirname, "src")
  }
});
