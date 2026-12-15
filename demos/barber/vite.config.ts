import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  server: { host: "::", port: 5180 },
  build: { target: "es2020", sourcemap: false },
  test: { environment: "node", include: ["tests/**/*.test.ts"] },
});
