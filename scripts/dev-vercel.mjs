import { spawn } from "node:child_process";

const child = spawn("npx", ["vercel", "dev"], {
  env: process.env,
  shell: process.platform === "win32",
  stdio: "inherit",
});

child.once("error", (error) => {
  console.error("Could not start Vercel CLI:", error.message);
  process.exitCode = 1;
});

child.once("exit", (code, signal) => {
  if (signal) {
    console.error(`Vercel CLI exited with signal ${signal}.`);
    process.exitCode = 1;
    return;
  }

  process.exitCode = code ?? 1;
});
