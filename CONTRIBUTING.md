# Contributing a plugin

## The shape

One folder per plugin, under `plugins/`:

```
plugins/wire-numbering/
├── wire-numbering.js   # the plugin: one file, no imports
├── README.md           # what it does and how to use it
└── example.json        # optional: a drawing that shows it working
```

Then add a row to the catalogue in the main [README](README.md), and open a pull request.

## What the check enforces

`node scripts/validate.mjs` runs on every pull request and refuses:

- a file that does not parse or does not load;
- a missing or malformed `default` export (`id`, `name` and `activate` are required);
- an `id` already used by another plugin in the catalogue;
- an `import` statement, because plugins are loaded as standalone files and an import would fail at
  install time, in someone else's browser, with no useful message;
- a folder with no `README.md`.

Run it yourself before opening the pull request. It needs nothing but Node 20.

## If your plugin adds a language

`node scripts/check-locale.mjs` activates it and compares what it registers against the application's own
dictionary: every key the application defines has to be answered, and no key may be left over from one it
has dropped. A translation with holes in it shows the interface half in one language and half in another,
which is worse than not translating it at all.

It reads the reference over jsDelivr, so it needs nothing checked out. Give it a path to compare against a
working copy instead:

```bash
node scripts/check-locale.mjs ../harness-designer/src/i18n/it.ts
```

It runs on every pull request, so a language plugin that has fallen behind a release is caught there.

## What the review looks at

The check cannot see intent, so a human reads for:

**Does it go through `api.edit`?** Any change to the document has to. Anything else skips the undo history
and the autosave, and leaves the user with work they cannot get back.

**Is everything removable?** Disabling a plugin has to make its contributions disappear without reloading
the page. Registrations handle themselves; whatever you create yourself goes in `api.onDispose`.

**Is user-facing text registered with `api.i18n.add`?** English is enough to be accepted, Italian is
welcome. Keys start with `plugin.<id>.`.

**Does the id look like yours?** Use a prefix nobody else would pick: `yourname.thing`, not `export` or
`utils`.

**Does the README say what it does before how?** Someone deciding whether to install reads the first two
lines and nothing else.

## Choosing an id and a name

The `id` ends up in the user's browser storage and identifies the plugin for good: changing it later looks
like a different plugin and loses their settings. Pick it once, carefully.

## Licence

Contributions are MIT, like the repository. If your plugin needs a different licence, say so in its own
folder and in the pull request.
