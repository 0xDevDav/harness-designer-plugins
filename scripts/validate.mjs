/**
 * Checks every plugin in the catalogue before it reaches anyone's browser.
 *
 * A plugin is installed by people who cannot compile it or read a stack trace,
 * so the failures worth catching here are the ones that would only show up as a
 * silent no-op in the panel: a file that does not parse, a default export that
 * is not a plugin, an id that collides with another one, or an import that the
 * host cannot resolve because plugins are loaded as standalone files.
 *
 * No dependencies, on purpose: the same promise the plugins themselves make.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("../plugins/", import.meta.url);

const problems = [];
const fail = (file, message) => problems.push(`${file}: ${message}`);

async function folders() {
  try {
    const entries = await readdir(ROOT, { withFileTypes: true });
    return entries.filter((e) => e.isDirectory()).map((e) => e.name);
  } catch {
    return [];
  }
}

async function jsFilesIn(folder) {
  const dir = new URL(`${folder}/`, ROOT);
  const entries = await readdir(dir, { withFileTypes: true });
  return entries.filter((e) => e.isFile() && e.name.endsWith(".js")).map((e) => e.name);
}

const ids = new Map();

for (const folder of await folders()) {
  const files = await jsFilesIn(folder);
  if (files.length === 0) {
    fail(folder, "no .js file in the folder");
    continue;
  }

  try {
    await stat(new URL(`${folder}/README.md`, ROOT));
  } catch {
    fail(folder, "missing README.md: a plugin nobody can read is a plugin nobody installs");
  }

  for (const file of files) {
    const where = join(folder, file);
    const url = new URL(`${folder}/${file}`, ROOT);
    const source = await readFile(url, "utf8");

    // Plugins are loaded as standalone modules: an import would resolve against
    // the application's own base and fail at install time, not here.
    if (/^\s*import\s/m.test(source)) {
      fail(where, "has an import: plugins must be self-contained");
    }

    let module;
    try {
      // `url` is already a file: URL; converting its pathname again would
      // prepend the working directory and turn C:/… into C:/C:/… on Windows
      module = await import(url.href);
    } catch (err) {
      fail(where, `does not load: ${err instanceof Error ? err.message : String(err)}`);
      continue;
    }

    const plugin = module.default;
    if (!plugin || typeof plugin !== "object") {
      fail(where, "no default export");
      continue;
    }
    for (const field of ["id", "name"]) {
      if (typeof plugin[field] !== "string" || !plugin[field]) {
        fail(where, `${field} is missing or empty`);
      }
    }
    if (typeof plugin.activate !== "function") {
      fail(where, "activate is not a function");
    }
    if (typeof plugin.id === "string" && plugin.id) {
      const seen = ids.get(plugin.id);
      if (seen) fail(where, `id "${plugin.id}" is already used by ${seen}`);
      else ids.set(plugin.id, where);
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} problem(s):\n`);
  for (const p of problems) console.error(`  ${p}`);
  process.exit(1);
}

console.log(`${ids.size} plugin(s) checked, all good.`);
