import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = resolve(__dirname, "..");
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

function run(command, args) {
  return new Promise((resolvePromise, rejectPromise) => {
    const spawnCommand =
      process.platform === "win32" ? "cmd.exe" : command;
    const spawnArgs =
      process.platform === "win32"
        ? ["/d", "/s", "/c", command, ...args]
        : args;

    const child = spawn(spawnCommand, spawnArgs, {
      cwd: projectRoot,
      stdio: "inherit",
      shell: false,
    });

    child.on("error", rejectPromise);
    child.on("exit", (code, signal) => {
      if (signal) {
        rejectPromise(new Error(`${command} exited from signal ${signal}`));
        return;
      }

      if (code !== 0) {
        rejectPromise(new Error(`${command} exited with code ${code}`));
        return;
      }

      resolvePromise();
    });
  });
}

async function main() {
  const hasNodeModules = existsSync(resolve(projectRoot, "node_modules"));
  const hasLockfile = existsSync(resolve(projectRoot, "package-lock.json"));

  if (!hasNodeModules || !hasLockfile) {
    await run(npmCommand, ["install"]);
  }

  await run(npmCommand, ["run", "dev", "--", "--host", "0.0.0.0", ...process.argv.slice(2)]);
}

main().catch((error) => {
  console.error(`launch failed: ${error.message}`);
  process.exit(1);
});
