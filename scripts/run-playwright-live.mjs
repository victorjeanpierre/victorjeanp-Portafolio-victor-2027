import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const apiKey = process.env.OPENROUTER_API_KEY?.trim();
const model =
  process.env.OPENROUTER_MODEL?.trim() || "google/gemma-4-26b-a4b-it:free";

if (!apiKey) {
  console.error("Set OPENROUTER_API_KEY in .env.local before running live LLM tests.");
  process.exit(1);
}

if (!model.endsWith(":free")) {
  console.error("Live LLM tests are restricted to models ending in :free.");
  process.exit(1);
}

const playwrightCli = fileURLToPath(
  new URL("../node_modules/@playwright/test/cli.js", import.meta.url),
);
const child = spawn(process.execPath, [playwrightCli, "test"], {
  env: { ...process.env, PLAYWRIGHT_LIVE_LLM: "1" },
  stdio: "inherit",
});

child.once("error", (error) => {
  console.error("Could not start Playwright live tests:", error.message);
  process.exitCode = 1;
});

child.once("exit", (code, signal) => {
  if (signal) {
    console.error(`Playwright live tests exited with signal ${signal}.`);
    process.exitCode = 1;
    return;
  }

  process.exitCode = code ?? 1;
});
