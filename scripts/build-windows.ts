import { mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"

const root = resolve(import.meta.dir, "..")
const bun = process.execPath
const env = { ...process.env, PATH: dirname(bun) + ";" + process.env.PATH, BUILD_BUN: bun }
function run(cmd: string[], extra = {}) {
  const result = Bun.spawnSync(cmd, {
    cwd: root, env: { ...env, ...extra }, stdout: "inherit", stderr: "inherit",
  })
  if (!result.success) process.exit(result.exitCode || 1)
}

run([bun, "install", "--frozen-lockfile"])
const temp = resolve(root, "node_modules/.tmp")
mkdirSync(temp, { recursive: true })
run([bun, "run", "electron:build"], { TEMP: temp, TMP: temp })
run(["node", "scripts/package-windows.cjs"])
