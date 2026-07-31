<div align="center">

# 🧩 Harness Designer Plugins

**Plugins for [Harness Designer](https://github.com/0xDevDav/harness-designer)**

Commands, validation rules, exporters, connector symbols and colour palettes, installable without recompiling anything

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Plugin API](https://img.shields.io/badge/Plugin%20API-v1-6d5cff.svg)](https://github.com/0xDevDav/harness-designer/blob/main/docs/PLUGINS.md)
[![Try the app](https://img.shields.io/badge/Try-the%20app-brightgreen.svg)](https://0xdevdav.github.io/harness-designer/)

[Catalogue](#-catalogue) • [Install](#-install-a-plugin) • [Write one](#-write-a-plugin) • [Contribute](#-contribute)

</div>

---

A plugin is **one JavaScript file**. No build step, no dependencies, no compiling: write it, install it, it
runs. It can add commands to the palette, entries to the right-click menu, rules to the consistency check,
export formats, connector symbols and colour names.

## 📦 Catalogue

| Plugin | What it does | Adds |
|--------|--------------|------|
| [**Deutsch**](plugins/deutsch) | German interface, all 401 keys, plus German colour names | a language, colour names |

The two plugins that ship with the application itself, **branch lengths** and the **round DIN connector**,
live in its own repository under `public/plugins/` and are a good starting point to read.

## 🚀 Install a plugin

In the application, open the **Plugins** panel (the puzzle icon in the bar, or `Ctrl+K` → Plugins):

| Way | When to use it |
|-----|----------------|
| **Add from URL** | The address of a `.js` file. Must be `https:`, and must be served as JavaScript. See below: a GitHub raw link does **not** work. |
| **Add from file** | A file on your computer. This is the one you want while writing your own. |

> ⚠️ A plugin runs with the same permissions as the page: it can read and rewrite your drawing. Install
> only what you trust, and read the source first. It is one file, so that is a realistic thing to ask.

### The raw GitHub link does not work

GitHub serves `raw.githubusercontent.com` as `text/plain` with `X-Content-Type-Options: nosniff`, and a
browser refuses to run that as a module. The install fails with "Failed to fetch dynamically imported
module", which says nothing about why.

Use **jsDelivr**, which serves the same file from the same repository as `application/javascript`:

```
https://cdn.jsdelivr.net/gh/0xDevDav/harness-designer-plugins@main/plugins/deutsch/deutsch.js
```

The rule, for any repository:

| Instead of | Use |
|------------|-----|
| `raw.githubusercontent.com/USER/REPO/refs/heads/BRANCH/PATH` | `cdn.jsdelivr.net/gh/USER/REPO@BRANCH/PATH` |

Or download the file and use **Add from file**, which has no such problem.

Installed plugins survive a reload and can be disabled or removed from the same panel, without restarting
anything.

## ✍️ Write a plugin

The smallest one that does something:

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

Copy [`template/plugin.js`](template/plugin.js) to start from something fuller.

### Three rules

1. **Every change to the document goes through `api.edit`.** That is what makes it one undo step and gets
   it saved. Never mutate the document any other way.
2. **Everything you register must be removable.** The host revokes contributions when a plugin is
   disabled, without reloading the page. Use `api.onDispose` for anything you create yourself.
3. **No hardcoded user-facing text.** Register it with `api.i18n.add` and refer to it by key. By
   convention keys start with `plugin.<id>.`.

### What the API gives you

| Area | Use it for |
|------|------------|
| `commands.register` | Commands with shortcuts, listed in the palette |
| `menu.contribute` | Right-click entries, decided by what was clicked |
| `validation.addRule` | Your own checks in the consistency report |
| `exporters.register` | New formats in the File menu |
| `symbols.registerConnector` | Termination symbols you draw yourself |
| `colors.registerName` | Extra colour names or codes |
| `i18n.add` | Your strings, in every language you support |
| `ui.toast · confirm · prompt · sidebarSection` | Messages, questions, your own panel section |
| `events.on` | React to document, selection and load |
| `storage.get · set` | Your own settings, kept apart from other plugins |

Full reference: **[docs/PLUGINS.md](https://github.com/0xDevDav/harness-designer/blob/main/docs/PLUGINS.md)**

## 🤝 Contribute

One folder per plugin under `plugins/`:

```
plugins/your-plugin/
├── your-plugin.js    # the plugin, one file
├── README.md         # what it does, with a screenshot if it draws something
└── example.json      # optional: a drawing that shows it working
```

Open a pull request adding your folder and a row in the catalogue above. The CI checks that the file
parses, exports a `default` with `id`, `name` and `activate`, and imports nothing.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 Licence

MIT: see [LICENSE](LICENSE). Each plugin keeps whatever licence its own folder declares, if it declares
one.
