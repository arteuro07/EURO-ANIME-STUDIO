import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/EURO-ANIME-STUDIO/" : "/",
  build: { target: "es2022" }
});