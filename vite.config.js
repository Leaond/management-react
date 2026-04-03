/*
 * @Date: 2026-03-30 15:56:52
 * @LastEditors: liuzhengliang
 * @LastEditTime: 2026-04-03 14:38:25
 * @Description:
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 8081,
  },
});
