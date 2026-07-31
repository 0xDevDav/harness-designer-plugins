/**
 * Template for a Harness Designer plugin.
 *
 * Copy this file, rename it, change the id, and delete what you do not need.
 * It is plain JavaScript with no imports: the application loads it with a
 * dynamic import, so everything you need arrives through the `api` object.
 *
 * Reference: https://github.com/0xDevDav/harness-designer/blob/main/docs/PLUGINS.md
 */

const ID = "acme.template";

/** Prefix for the i18n keys, so two plugins can never collide. */
const key = (name) => `plugin.${ID}.${name}`;

const MESSAGES = {
  en: {
    [key("command")]: "Do the thing",
    [key("menu")]: "Do the thing here",
    [key("done")]: "Done: {count} changed",
    [key("rule")]: "{name} has no length",
  },
  it: {
    [key("command")]: "Fai la cosa",
    [key("menu")]: "Fai la cosa qui",
    [key("done")]: "Fatto: {count} modificati",
    [key("rule")]: "{name} non ha lunghezza",
  },
};

export default {
  id: ID,
  name: "Template",
  version: "1.0.0",
  author: "you",
  description: "What this plugin does, in one line",

  activate(api) {
    // 1. Strings first: nothing shown to the user is written inline.
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      api.i18n.add(locale, messages);
    }

    // 2. A command. It appears in the palette (Ctrl+K) with its shortcut.
    api.commands.register({
      id: `${ID}.run`,
      titleKey: key("command"),
      // shortcut: "Ctrl+Shift+T",
      run: () => {
        let count = 0;
        // Every change goes through api.edit: one undo step, saved for you.
        api.edit((doc) => {
          for (const segment of doc.segments) {
            if (!segment.len) continue;
            count += 1;
          }
        }, "template.run");
        api.ui.toast(api.t(key("done"), { count }));
      },
    });

    // 3. A right-click entry, decided by what was clicked.
    api.menu.contribute(({ target }) => {
      if (target?.type !== "segment") return [];
      return [
        {
          label: api.t(key("menu")),
          run: () => api.ui.toast(`segment ${target.id}`),
        },
      ];
    });

    // 4. A rule in the consistency report. `target` makes the entry clickable.
    api.validation.addRule({
      id: `${ID}.length`,
      run: ({ doc, t }) =>
        doc.segments
          .filter((s) => !s.len.trim())
          .map((s) => ({
            rule: `${ID}.length`,
            severity: "warning",
            message: t(key("rule"), { name: s.id }),
            target: { type: "segment", id: s.id },
          })),
    });

    // 5. Anything you create yourself is cleaned up here. Everything registered
    //    above is revoked by the host on its own.
    const timer = setInterval(() => {}, 60_000);
    api.onDispose(() => clearInterval(timer));
  },

  // Only for what the host cannot undo by itself.
  deactivate() {},
};
