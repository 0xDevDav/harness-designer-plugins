/**
 * Holds a language plugin to the application it translates.
 *
 * A translation drifts silently. The application gains a dozen keys, the plugin
 * does not, and the interface comes out half in German and half in Italian —
 * which is worse than not translating it at all, and which nobody notices until
 * they are looking at it. So the two key sets are compared: every key the
 * application defines has to be answered, and no key may be left over from one
 * it has dropped.
 *
 * The reference is the application's Italian dictionary, which is the one that
 * defines the set — the same file its own test measures the others against.
 * By default it is read over jsDelivr so the check needs nothing checked out;
 * pass a path to compare against a working copy instead:
 *
 *     node scripts/check-locale.mjs
 *     node scripts/check-locale.mjs ../harness-designer/src/i18n/it.ts
 *
 * No dependencies, on purpose: the same promise the plugins themselves make.
 */
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("../plugins/", import.meta.url);
const REFERENCE =
  "https://cdn.jsdelivr.net/gh/0xDevDav/harness-designer@main/src/i18n/it.ts";

/** The keys a dictionary source declares, in order. */
const keysOf = (source) => [...source.matchAll(/^\s{2}"([^"]+)":/gm)].map((m) => m[1]);

async function reference() {
  const local = process.argv[2];
  if (local) return keysOf(await readFile(local, "utf8"));

  const answer = await fetch(REFERENCE);
  if (!answer.ok) throw new Error(`${REFERENCE} answered ${answer.status}`);
  return keysOf(await answer.text());
}

/**
 * Everything a plugin might reach for while activating, doing nothing.
 *
 * A plugin is written against a running application, so it is activated here
 * rather than read: what a language plugin registers is the one thing a regex
 * over the source cannot report honestly.
 */
function stubApi(onLocale) {
  const nothing = () => () => {};
  return {
    t: (key) => key,
    edit: nothing(),
    onDispose: nothing(),
    commands: { register: nothing() },
    menu: { contribute: nothing() },
    validation: { addRule: nothing() },
    exporters: { register: nothing() },
    symbols: { registerConnector: nothing() },
    colors: { registerName: nothing() },
    events: { on: nothing() },
    storage: { get: () => undefined, set: nothing() },
    ui: { toast: nothing(), confirm: async () => false, prompt: async () => null, sidebarSection: nothing() },
    i18n: {
      add: nothing(),
      registerLocale: (locale, name, messages) => onLocale(locale, name, messages),
    },
  };
}

const problems = [];

const folders = (await readdir(ROOT, { withFileTypes: true }))
  .filter((e) => e.isDirectory())
  .map((e) => e.name);

const expected = await reference();
let checked = 0;

for (const folder of folders) {
  const files = (await readdir(new URL(`${folder}/`, ROOT), { withFileTypes: true }))
    .filter((e) => e.isFile() && e.name.endsWith(".js"))
    .map((e) => e.name);

  for (const file of files) {
    const where = join(folder, file);
    const url = new URL(`${folder}/${file}`, ROOT);
    const source = await readFile(url, "utf8");
    if (!source.includes("registerLocale(")) continue;

    const module = await import(url.href);
    const locales = [];
    module.default.activate(stubApi((locale, name, messages) => locales.push({ locale, name, messages })));

    for (const { locale, messages } of locales) {
      checked += 1;
      const has = new Set(Object.keys(messages ?? {}));
      const missing = expected.filter((key) => !has.has(key));
      const stale = [...has].filter((key) => !expected.includes(key));

      if (missing.length) {
        problems.push(`${where} (${locale}): ${missing.length} key(s) missing — ${missing.join(", ")}`);
      }
      if (stale.length) {
        problems.push(
          `${where} (${locale}): ${stale.length} key(s) the application no longer has — ${stale.join(", ")}`,
        );
      }
      if (!missing.length && !stale.length) {
        console.log(`${where}: ${locale} answers all ${expected.length} keys.`);
      }
    }
  }
}

// the status is set rather than exited on: the fetch above leaves a socket
// behind, and killing the process out from under it makes Windows report a
// crash instead of a failed check
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n`);
  for (const p of problems) console.error(`  ${p}\n`);
  process.exitCode = 1;
} else if (!checked) {
  console.log("no language plugin to check.");
}
