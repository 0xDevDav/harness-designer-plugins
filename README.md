# Harness Designer Plugins

Plugins for [Harness Designer](https://github.com/0xDevDav/harness-designer): commands, validation rules,
exporters, connector symbols, colour names and whole languages, installed without recompiling anything.

[![Validate](https://github.com/0xDevDav/harness-designer-plugins/actions/workflows/validate.yml/badge.svg)](https://github.com/0xDevDav/harness-designer-plugins/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A plugin is **one JavaScript file**. No build step, no dependencies, nothing to compile: write it, install
it, it runs. The application itself is at
**[0xdevdav.github.io/harness-designer](https://0xdevdav.github.io/harness-designer/)**.

## The catalogue

| Plugin                         | What it does                                                             | Adds                     |
| ------------------------------ | ------------------------------------------------------------------------ | ------------------------ |
| [**Deutsch**](plugins/deutsch) | German interface, every key of the application, plus German colour names | a language, colour names |

Two more ship with the application and are worth reading before writing your own: **branch lengths**, which
adds a rule to the consistency check, and the **round DIN connector**, which draws a termination symbol.
Both live in its repository under `public/plugins/`.

## Installing one

In the application, open the **Plugins** panel — the puzzle piece in the bar, or `Ctrl+K` and search for it.

| Way               | When to use it                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| **Add from URL**  | The address of a `.js` file. It has to be `https:` and has to be served as JavaScript — see below. |
| **Add from file** | A file on your computer. This is the one you want while writing your own.                          |

Installed plugins survive a reload, and can be disabled or removed from the same panel without restarting
anything.

> A plugin runs with the same permissions as the page: it can read and rewrite your drawing. Install only
> what you trust, and read the source first. It is one file, so that is a realistic thing to ask.

### The raw GitHub link does not work

GitHub serves `raw.githubusercontent.com` as `text/plain` with `X-Content-Type-Options: nosniff`, and a
browser refuses to run that as a module. The install fails with "Failed to fetch dynamically imported
module", which says nothing about why.

Use **jsDelivr**, which serves the same file from the same repository with the right content type:

```
https://cdn.jsdelivr.net/gh/0xDevDav/harness-designer-plugins@main/plugins/deutsch/deutsch.js
```

The rule, for any repository:

| Instead of                                                | Use                                      |
| --------------------------------------------------------- | ---------------------------------------- |
| `raw.githubusercontent.com/USER/REPO/refs/heads/BRANCH/…` | `cdn.jsdelivr.net/gh/USER/REPO@BRANCH/…` |

Or download the file and use **Add from file**, which has no such problem.

## Writing one

The smallest plugin that does something:

```js
export default {
  id: "acme.hello",
  name: "Hello",
  version: "1.0.0",
  author: "you",
  description: "Adds a command that says hello",

  activate(api) {
    api.i18n.add("en", { "plugin.acme.hello.say": "Say hello" });
    api.i18n.add("it", { "plugin.acme.hello.say": "Saluta" });

    api.commands.register({
      id: "acme.hello.say",
      titleKey: "plugin.acme.hello.say",
      run: () => api.ui.toast("Hello!"),
    });
  },
};
```

[`template/plugin.js`](template/plugin.js) is a fuller one to start from.

### Three rules

**Every change to the document goes through `api.edit`.** That is what makes it a single undo step and what
gets it saved. A document changed any other way leaves the user with work they cannot get back.

**Everything you register must be removable.** Disabling a plugin revokes its contributions without
reloading the page. Registrations look after themselves; whatever you create yourself goes in
`api.onDispose`.

**No text written straight to the screen.** Register it with `api.i18n.add` and refer to it by key, so a
plugin reads in the language the rest of the interface is in. By convention keys start with `plugin.<id>.`.

### What the API gives you

| Area                                           | Use it for                                       |
| ---------------------------------------------- | ------------------------------------------------ |
| `commands.register`                            | Commands with shortcuts, listed in the palette    |
| `menu.contribute`                              | Right-click entries, decided by what was clicked  |
| `validation.addRule`                           | Your own checks in the consistency report         |
| `exporters.register`                           | New formats in the File menu                      |
| `symbols.registerConnector`                    | Termination symbols you draw yourself             |
| `colors.registerName`                          | Extra colour names or codes                       |
| `i18n.add · registerLocale`                    | Your strings, or a language of its own            |
| `ui.toast · confirm · prompt · sidebarSection` | Messages, questions, a section of your own        |
| `events.on`                                    | React to the document, the selection and loading  |
| `storage.get · set`                            | Your own settings, kept apart from other plugins  |

The context a command receives carries both views: `app.renderer` is the sheet and `app.schematic` is the
schematic, so a plugin can fit either of them or bring a connector into the middle of one.

Full reference: **[docs/PLUGINS.md](https://github.com/0xDevDav/harness-designer/blob/main/docs/PLUGINS.md)**.

## Contributing

One folder per plugin under `plugins/`:

```
plugins/your-plugin/
├── your-plugin.js    # the plugin, one file
├── README.md         # what it does, with a screenshot if it draws something
└── example.json      # optional: a drawing that shows it working
```

Open a pull request adding your folder and a row in the catalogue above. The check refuses a file that does
not parse, a default export that is not a plugin, an `id` already taken, an `import`, or a folder with no
README. A plugin that adds a language is measured against the application's dictionary as well, so a
translation cannot quietly fall a release behind. Run both yourself first — they need nothing but Node 20:

```bash
node scripts/validate.mjs
node scripts/check-locale.mjs
```

The rest is in [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

MIT: see [LICENSE](LICENSE). Each plugin keeps whatever licence its own folder declares, if it declares one.
