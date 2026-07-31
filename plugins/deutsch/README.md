# Deutsch

Adds **German** to Harness Designer as a language of its own: it appears in the language menu next to
Italian and English, and is remembered across reloads.

<div align="center">
<img src="screenshot.png" alt="Harness Designer with the German interface and the sample drawing" width="900">
</div>

## What it does

- Translates the whole interface: all 401 keys, no fallback showing through.
- Adds German colour names, so a cell reading `gelb` or `weiß/schwarz` is recognised as a colour and drawn
  as a swatch, like the Italian and English names and the DIN codes already are.

The vocabulary is the one used on German harness drawings rather than a literal translation:

| English | Deutsch |
|---------|---------|
| Cavity | Kammer |
| Section | Querschnitt |
| Title block | Schriftfeld |
| Branch | Abzweig |
| Splice | Spleiß |
| Wire list | Leitungsliste |
| Ring terminal | Ringkabelschuh |
| Faston | Flachstecker |
| Coverings | Umhüllungen |

## Install

Plugins panel → **Add from URL**, and paste:

```
https://cdn.jsdelivr.net/gh/0xDevDav/harness-designer-plugins@main/plugins/deutsch/deutsch.js
```

Then pick **Deutsch** from the language menu.

> Not the `raw.githubusercontent.com` link: GitHub serves it as plain text and the browser refuses to run
> it as a module. jsDelivr serves the same file from this same repository with the right content type.

## What it does not change

**Drawings you already made.** The text in a drawing is data, not interface: cavity headings, notes and
functions stay in the language they were written in. Switching language does not rewrite your document,
which is the point.

A new drawing started with German selected, and the sample drawing reloaded, come out in German.

## Requires

Harness Designer 1.0.0 or newer, for `api.i18n.registerLocale`.
