import process from "node:process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const serverPort = process.env.PORT ? Number(process.env.PORT) : undefined;

export default defineConfig({
  plugins: [react()],
  server:
    serverPort === undefined
      ? undefined
      : { port: serverPort, strictPort: true },
});
