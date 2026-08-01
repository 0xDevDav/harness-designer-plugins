# Deutsch

Adds **German** to Harness Designer as a language of its own: it joins the language menu next to Italian and
English, and is remembered across reloads.

![Harness Designer with the German interface, the sheet and the schematic side by side](screenshot.png)

## What it does

Translates the whole interface — all **419 keys**, with nothing falling back to Italian mid-sentence — and
adds German colour names, so a cell reading `gelb` or `weiß/schwarz` is recognised as a colour and drawn as
a swatch, exactly as the Italian and English names and the DIN codes already are.

The vocabulary is the one used on German harness drawings rather than a literal translation:

| English       | Deutsch        |
| ------------- | -------------- |
| Cavity        | Kammer         |
| Section       | Querschnitt    |
| Title block   | Schriftfeld    |
| Branch        | Abzweig        |
| Splice        | Spleiß         |
| Wire list     | Leitungsliste  |
| Ring terminal | Ringkabelschuh |
| Faston        | Flachstecker   |
| Coverings     | Umhüllungen    |
| Sheet         | Zeichnung      |
| Schematic     | Schaltplan     |
| Square        | Rechtwinklig   |

## Install

Plugins panel → **Add from URL**, and paste:

```
https://cdn.jsdelivr.net/gh/0xDevDav/harness-designer-plugins@main/plugins/deutsch/deutsch.js
```

Then pick **Deutsch** from the language menu.

> Not the `raw.githubusercontent.com` link: GitHub serves it as plain text and the browser refuses to run it
> as a module. jsDelivr serves the same file from this same repository with the right content type.

## What it does not change

**Drawings you already made.** The text in a drawing is data, not interface: cavity headings, notes and
functions stay in the language they were written in. Switching language does not rewrite your document,
which is the point.

A new drawing started with German selected, and the sample drawing reloaded, come out with German headings.
The sample itself is written in English, as signal names on a real drawing usually are.

## Keeping up with the application

Every key the application defines is answered here, and no key is left over from one it has dropped. That
is what a language plugin is for: a translation with holes in it shows the interface half in one language
and half in another, which is worse than not translating it at all.

| Version | Covers                 | Keys |
| ------- | ---------------------- | ---- |
| 1.1.0   | Harness Designer 1.2.0 | 419  |
| 1.0.0   | Harness Designer 1.0.0 | 401  |

## Requires

Harness Designer 1.0.0 or newer, for `api.i18n.registerLocale`. The keys for the two views, for copy and
paste and for the mated pairs are only asked for by 1.2.0 and later; on an older build they simply sit
unused.
