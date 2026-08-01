/**
 * German for Harness Designer.
 *
 * Registers "de" as a language of its own, so it appears in the language menu
 * next to Italian and English and is remembered across reloads.
 *
 * The vocabulary is the one used on German harness drawings rather than a
 * literal translation: a cavity is a Kammer, a section a Querschnitt, a title
 * block a Schriftfeld, a splice a Spleiß, and the schematic view is the
 * Schaltplan beside the Zeichnung. Somebody reading a drawing in a workshop
 * should recognise the words from the paper in front of them.
 *
 * Every key the application defines is translated, so nothing falls back to
 * Italian mid-sentence — the state a half-finished translation leaves an
 * interface in, and the reason this one is checked against the application's
 * own dictionary whenever it grows.
 *
 * Colour names are not translated here: those come from the wire palette, which
 * already carries IEC 60757 and DIN 47002 codes.
 */

const MESSAGES = {
  "app.name": "Harness Designer",
  "app.tagline": "Editor für Kabelbaumzeichnungen",

  /* ---------------- top bar ---------------- */
  "topbar.new": "Neu",
  "topbar.new.tip": "Neues leeres Dokument",
  "topbar.sample": "Beispiel",
  "topbar.sample.tip": "Beispielzeichnung laden",
  "topbar.open": "Öffnen…",
  "topbar.open.tip": "Eine .json-Datei öffnen",
  "topbar.save": "Speichern",
  "topbar.save.tip": "Als .json-Datei speichern (Strg+S)",
  "topbar.insert": "Einfügen",
  "topbar.insert.tip": "Tabellen, Hinweise, Änderungen, Schriftfeld einfügen",
  "topbar.export": "Exportieren",
  "topbar.export.tip": "SVG, PNG, CSV exportieren oder drucken",
  "topbar.check": "Prüfen",
  "topbar.check.tip": "Querverweise der Tabellen und Hinweisverweise prüfen",
  "topbar.undo.tip": "Rückgängig (Strg+Z)",
  "topbar.redo.tip": "Wiederherstellen (Strg+Y)",
  "topbar.fit": "Ansicht anpassen",
  "topbar.fit.tip": "Ansicht an die Zeichnung anpassen (F)",
  "topbar.snap": "Raster",
  "topbar.snap.tip": "Elemente am Raster ausrichten",
  "topbar.square": "Rechtwinklig",
  "topbar.square.tip":
    "Abzweige nur waagerecht oder senkrecht: der Winkel bildet sich von selbst und folgt dem Knoten, den du verschiebst",
  "topbar.plugins": "Plugins",
  "topbar.plugins.tip": "Installierte Erweiterungen verwalten",
  "topbar.language.tip": "Sprache der Oberfläche",
  "topbar.commands": "Befehle",
  "topbar.commands.tip": "Nach einem Befehl suchen (Strg+K)",
  "topbar.menu": "Menü",
  "topbar.menu.close": "Menü schließen",
  "topbar.section.document": "Dokument",
  "topbar.section.draw": "Zeichnen",
  "topbar.section.edit": "Bearbeiten",
  "topbar.section.check": "Prüfen",
  "topbar.section.view": "Ansicht",
  "topbar.section.tools": "Werkzeuge",

  /* ---------------- schematic view ---------------- */
  "view.mode": "Ansicht",
  "view.mode.tip": "Wählen, was gezeigt wird: Zeichnung, Schaltplan oder beides (V)",
  "view.mode.board": "Nur Zeichnung",
  "view.mode.schematic": "Nur Schaltplan",
  "view.mode.split": "Zeichnung und Schaltplan",
  "board.title": "Zeichnung",
  "schematic.title": "Schaltplan",
  "schematic.empty": "Kein Steckverbinder vorhanden: Kammertabellen ausfüllen",
  "cmd.viewBoard": "Nur die Zeichnung zeigen",
  "cmd.viewSchematic": "Nur den Schaltplan zeigen",
  "cmd.viewSplit": "Zeichnung und Schaltplan nebeneinander zeigen",
  "cmd.viewCycle": "Ansicht wechseln",
  "cmd.schematicReset": "Felder des Schaltplans zurücksetzen",
  "toast.schematicReset": "Felder des Schaltplans wieder automatisch angeordnet",
  "toast.schematicPlaced":
    "Kein Feld wurde von Hand verschoben: die Anordnung ist bereits automatisch",
  "common.on": "EIN",
  "common.off": "AUS",
  "topbar.file": "Datei",
  "topbar.file.tip": "Neu, öffnen, Beispiel und Exporte",
  "topbar.branch": "Abzweig",
  "topbar.branch.tip": "Einen Abzweig des Kabelbaums zeichnen (B)",
  "topbar.check.count": "Prüfung: {n} zu prüfen",
  "topbar.check.none": "Prüfung: keine Probleme",
  "theme.tip": "Erscheinungsbild der Oberfläche",
  "theme.auto": "Wie das System",
  "theme.light": "Hell",
  "theme.dark": "Dunkel",

  /* ---------------- plugin guide ---------------- */
  "guide.plugins.version": "Plugin-API {api} · Anwendung {app}",
  "guide.plugins.copy": "Kopieren",
  "guide.plugins.copied": "Code kopiert",
  "guide.plugins.what.title": "Was ein Plugin ist",
  "guide.plugins.what.body":
    "Eine JavaScript-Datei, die ein Objekt mit einer activate(api)-Methode exportiert. Nichts zu kompilieren: schreiben, installieren, fertig. Hier ist eine vollständige Vorlage zum Anfangen.",
  "guide.plugins.install.title": "Wie man eines installiert",
  "guide.plugins.install.body": "Über das Plugin-Fenster, auf drei Wegen:",
  "guide.plugins.install.url":
    "<code>Über URL hinzufügen</code> — Adresse einer .js-Datei, die der Browser erreichen kann.",
  "guide.plugins.install.file":
    "<code>Aus Datei hinzufügen</code> — eine Datei auf dem eigenen Rechner, praktisch beim Schreiben.",
  "guide.plugins.install.bundled":
    "In der Einzeldatei-Fassung sind die mitgelieferten Plugins bereits enthalten; solche über URL lassen sich nicht laden, weil der Browser das beim Öffnen von der Festplatte verbietet.",
  "guide.plugins.api.title": "Was die API bietet",
  "guide.plugins.api.body": "Das an activate übergebene api-Objekt stellt bereit:",
  "guide.plugins.api.commands":
    "<code>commands.register</code> — Befehle mit Tastenkürzeln, sichtbar in der Palette (Strg+K).",
  "guide.plugins.api.menu":
    "<code>menu.contribute</code> — Einträge im Kontextmenü, je nachdem worauf geklickt wurde.",
  "guide.plugins.api.validation": "<code>validation.addRule</code> — eigene Prüfungen im Prüfbericht.",
  "guide.plugins.api.exporters": "<code>exporters.register</code> — neue Formate im Datei-Menü.",
  "guide.plugins.api.symbols":
    "<code>symbols.registerConnector</code> — selbst gezeichnete Anschlusssymbole.",
  "guide.plugins.api.colors": "<code>colors.registerName</code> — zusätzliche Farbnamen oder Kürzel.",
  "guide.plugins.api.i18n": "<code>i18n.add</code> — eigene Texte, in jeder unterstützten Sprache.",
  "guide.plugins.api.ui":
    "<code>ui.toast · confirm · prompt · sidebarSection</code> — Meldungen, Rückfragen und ein eigener Abschnitt im Fenster.",
  "guide.plugins.api.events":
    "<code>events.on(doc | selection | load)</code> — um auf Geschehnisse zu reagieren.",
  "guide.plugins.api.storage":
    "<code>storage.get · set</code> — eigene Einstellungen, getrennt von anderen Plugins.",
  "guide.plugins.edit.title": "Die Zeichnung ändern",
  "guide.plugins.edit.body":
    "Jede Änderung läuft über api.edit: das Dokument ändert sich in einem einzigen Rückgängig-Schritt und das Blatt zeichnet sich neu. Ändere das Dokument niemals daran vorbei.",
  "guide.plugins.rule.title": "Eine Prüfung hinzufügen",
  "guide.plugins.rule.body":
    "Eine Regel bekommt das Dokument und die Übersetzungsfunktion und liefert die Liste der Probleme. Mit target wird der Eintrag im Bericht anklickbar und springt zum Element.",
  "guide.plugins.symbol.title": "Ein Symbol zeichnen",
  "guide.plugins.symbol.body":
    "Das Symbol wird in einer bereits gedrehten Gruppe gezeichnet: die Leitung kommt von rechts, die Zeichnung entwickelt sich nach links. tip ist der Abstand der Spitze und dient der Platzierung der Steckerbeschriftung.",
  "guide.plugins.rules.title": "Drei Regeln, die gelten",
  "guide.plugins.rules.body": "Sie gelten für jedes Plugin, auch für die mitgelieferten:",
  "guide.plugins.rules.revocable":
    "Alles, was du registrierst, muss wieder verschwinden können: beim Deaktivieren nimmt das Programm die Beiträge zurück, ohne die Seite neu zu laden. Nutze <code>api.onDispose</code> für alles, was du selbst anlegst.",
  "guide.plugins.rules.errors":
    "Ein Fehler in deinem Plugin hält das Programm nicht an: er wird abgefangen und im Fenster angezeigt, das Plugin gilt als fehlgeschlagen.",
  "guide.plugins.rules.trust":
    "Plugins laufen mit denselben Rechten wie die Seite. Installiere nur, was du kennst, und sage es auch denen, die deines benutzen.",

  /* ---------------- canvas ---------------- */
  "canvas.zoom": "{percent} %",
  "menu.aria": "Aktionsmenü",
  "hint.select":
    "Rechtsklick für das Aktionsmenü — Elemente ziehen zum Verschieben, Strg+Klick für mehrere, leere Fläche ziehen für die Ansicht, Mausrad zum Zoomen",
  "hint.branch":
    "Abzweig zeichnen — klicken, um Punkte zu setzen, auf einen Knoten klicken zum Verbinden; Esc, Doppelklick oder Rechtsklick beendet",

  /* ---------------- context menu ---------------- */
  "menu.branchFrom": "➤ Abzweig von hier",
  "menu.mergeNodes": "⇥ {n} Knoten hier zusammenführen",
  "menu.mateConnectors": "⟷ Die beiden Steckverbinder zusammenstecken",
  "menu.unmateConnector": "⟷ Von {name} trennen",
  "menu.copy": "Kopieren",
  "menu.copyMany": "Die {n} gewählten Elemente kopieren",
  "menu.pasteHere": "Hier einfügen",
  "menu.addBend": "Hier einen Knick einfügen",
  "menu.flipBend": "Den Winkel andersherum führen",
  "menu.removeBend": "Diesen Knick entfernen",
  "menu.branchHere": "➤ Hier einen Abzweig beginnen",
  "menu.terminalHeader": "In einen Anschluss umwandeln",
  "menu.junction": "Einfacher Knoten",
  "menu.rename": "Umbenennen…",
  "menu.createCavityTable": "Kammertabelle anlegen",
  "menu.deleteNode": "Knoten löschen",
  "menu.length": "Länge…",
  "menu.covering": "Umhüllungen / Verweise…",
  "menu.addInline": "Hier eine Beschriftung einfügen",
  "menu.splitSegment": "Abzweig hier teilen",
  "menu.deleteSegment": "Abzweig löschen",
  "menu.editText": "Text bearbeiten…",
  "menu.colorHeader": "Farbe",
  "menu.deleteInline": "Beschriftung löschen",
  "menu.addRow": "+ Zeile",
  "menu.renameTitle": "Titel umbenennen…",
  "menu.deleteTable": "Tabelle löschen",
  "menu.fitView": "Ansicht anpassen",
  "menu.addCavityTable": "+ Kammertabelle hier",
  "menu.editCell": "Zelle bearbeiten",
  "menu.columnHeader": "Spalte {n}",
  "menu.insertColumn": "Spalte rechts einfügen",
  "menu.linkToConnector": "Mit einem Steckverbinder verknüpfen…",
  "menu.noteRefs": "Hinweisverweise…",
  "menu.coordinates": "Genaue Koordinaten…",
  "menu.autoLinkOn": "Automatische Verfolgung einschalten",
  "menu.autoLinkOff": "Automatische Verfolgung ausschalten",
  "menu.selectLinkedTable": "Zur verknüpften Tabelle",
  "menu.selectLinkedNode": "Zum verknüpften Steckverbinder",

  /* ---------------- termination styles ---------------- */
  "style.plug": "Mehrpoliger Stecker",
  "style.ring": "Ringkabelschuh",
  "style.faston": "Flachstecker",
  "style.pin": "Kontakt / Pin",
  "style.splice": "Spleiß (Schweißverbindung)",
  "style.none": "Freies Ende",

  /* ---------------- colours ---------------- */
  "color.picker.title": "Leitungsfarbe",
  "color.picker.base": "Grundfarbe",
  "color.picker.trace": "Kennstreifen (zweite Farbe)",
  "color.picker.none": "Keine",
  "color.picker.empty": "Keine Farbe",
  "color.picker.free": "Freier Wert (Kürzel oder #hex)",
  "menu.freeColor": "Andere Farbe…",
  "color.orange": "Orange",
  "color.green": "Grün",
  "color.beige": "Beige",
  "color.dark": "Dunkel",
  "color.red": "Rot",
  "color.blue": "Blau",

  /* ---------------- insert and export ---------------- */
  "insert.cavity": "+ Kammertabelle",
  "insert.notes": "+ Hinweise",
  "insert.revisions": "+ Änderungen",
  "insert.wirelist": "+ Leitungsliste (aus den Tabellen)",
  "insert.titleblock": "+ Schriftfeld",
  "export.svg": "SVG exportieren",
  "export.png": "PNG exportieren",
  "export.csv": "Leitungsliste als CSV",
  "export.print": "Drucken",
  "export.json": "JSON speichern",

  /* ---------------- properties ---------------- */
  "props.title": "Eigenschaften",
  "props.empty": "Nichts ausgewählt.",
  "props.emptyHelp":
    "Wähle ein Element auf dem Blatt, um seine Eigenschaften zu ändern, oder nutze den Rechtsklick zum Zeichnen und Bearbeiten.",
  "props.quickGuide": "Kurzanleitung",
  "props.guide.rightClick": "<b>Rechtsklick</b> überall: Menü mit allen verfügbaren Aktionen.",
  "props.guide.branch":
    "<b>Abzweig zeichnen</b> (Taste <b>B</b>): klicken, um Punkte zu setzen; der blau hervorgehobene Knoten ist der, an den du andockst.",
  "props.guide.drag":
    "Elemente ziehen zum Verschieben; leere Fläche ziehen für die Ansicht, Mausrad zum Zoomen.",
  "props.guide.keys":
    "<b>Entf</b> löscht die Auswahl, <b>Strg+Z</b> macht rückgängig, <b>Strg+K</b> sucht Befehle.",
  "props.node.connector": "Knoten / Steckverbinder",
  "props.node.junction": "Knoten",
  "props.node.junctionNote":
    "Knoten im Bündel. Steckverbinder und Spleiße gehören an die Enden der Abzweige: zeichne von hier einen Abzweig und mache sein Ende zu einem Anschluss.",
  "props.field.type": "Art",
  "props.field.type.junction": "Knoten",
  "props.field.type.connector": "Steckverbinder",
  "props.field.style": "Anschlussart",
  "props.field.name": "Name (z. B. C1, P1, QC1)",
  "props.field.refs": "Hinweisverweise (z. B. [1, 2, 5])",
  "props.field.x": "X",
  "props.field.y": "Y",
  "props.createCavity": "Kammertabelle anlegen",
  "props.delete": "Löschen",
  "props.segment.title": "Abzweig des Kabelbaums",
  "props.field.length": "Länge (z. B. 600 mm, 30 cm)",
  "props.field.covering": "Umhüllungen / Verweise (z. B. [20, 14])",
  "props.addInline": "Beschriftung einfügen",
  "props.split": "Abzweig teilen",
  "props.inline.title": "Beschriftung / Bauteil",
  "props.field.text": "Text",
  "props.field.color": "Farbe (Name oder #hex)",
  "props.field.position": "Position entlang des Abzweigs (0–1)",
  "props.table.title": "Tabelle",
  "props.field.tableTitle": "Titel",
  "props.field.linkedNode": "Verknüpfter Steckverbinder",
  "props.linkedNode.none": "— keiner —",
  "props.table.colorHelp":
    "Schreibe in der Spalte Farbe eine Farbe (rot, schwarz, #hex…) oder mehrere durch Komma getrennt für ein mehrfarbiges Feld.",
  "props.table.addRow": "+ Zeile",
  "props.table.removeRow": "− Zeile",
  "props.table.addCol": "+ Spalte",
  "props.table.removeCol": "− Spalte",
  "props.table.deleteTable": "Tabelle löschen",
  "props.table.rowMenu": "Aktionen für Zeile {n}",
  "props.table.insertAbove": "Zeile darüber einfügen",
  "props.table.insertBelow": "Zeile darunter einfügen",
  "props.table.deleteRow": "Zeile löschen",
  "props.table.moveUp": "Nach oben",
  "props.table.moveDown": "Nach unten",
  "props.table.deleteColumn": "Spalte {n} löschen",
  "props.table.importCsv": "CSV importieren…",
  "props.table.autoLink": "Automatische Verfolgung",
  "props.table.autoLinkHelp":
    "Das Ausfüllen von „Nach“ und „PIN“ füllt auch die zugehörige Kammer im Zielsteckverbinder, mit derselben Farbe und demselben Querschnitt.",
  "props.table.autoLinkOffHelp":
    "Getrennte Tabelle: was hier steht, bleibt eine Notiz. Sie füllt keine anderen Steckverbinder, wird nicht von ihnen gefüllt und nimmt an der Zwei-Enden-Prüfung nicht teil.",
  "props.table.autoLinkOff": "Automatische Verfolgung ausgeschaltet",
  "props.table.colorCell": "Farbe Zeile {r}: {value}",
  "props.table.headerCell": "Überschrift Spalte {n}",
  "props.table.cell": "Zeile {r}, Spalte {c}",
  "props.linkedNode.unnamed": "(unbenannter Steckverbinder)",
  "props.titleblock.title": "Schriftfeld",

  /* ---------------- title block ---------------- */
  "meta.title": "Titel",
  "meta.description": "Beschreibung",
  "meta.partNumber": "Teilenummer",
  "meta.revision": "Änderungsstand",
  "meta.drawnBy": "Gezeichnet von",
  "meta.date": "Datum",
  "meta.company": "Firma / Logo",
  "meta.drawnByDate": "Gezeichnet von / Datum",

  /* ---------------- table headings ---------------- */
  "table.head.cavity": "Kammer",
  "table.head.dest": "Nach",
  "table.head.conductor": "Leiter",
  "table.head.color": "Farbe",
  "table.head.section": "Querschnitt",
  "table.head.contactPn": "Kontakt-Nr.",
  "table.head.notes": "Hinweise",
  "table.head.function": "Funktion",
  "table.head.din": "DIN",
  "table.head.pin": "PIN",
  "table.head.num": "Nr.",
  "table.head.note": "Hinweis",
  "table.head.rev": "Änd.",
  "table.head.date": "Datum",
  "table.head.author": "Verfasser",
  "table.head.description": "Beschreibung",
  "table.head.from": "Von",
  "table.head.to": "Nach",
  "table.head.column": "Sp.",
  "table.head.length": "Länge",
  "table.title.notes": "Hinweise",
  "table.title.revisions": "Änderungen",
  "table.title.wirelist": "Leitungsliste",
  "table.title.connector": "Steckverbinder",
  "table.firstIssue": "Erstausgabe",
  "table.note.build": "Nach Vorgabe fertigen",
  "table.note.continuity": "Durchgang prüfen, bevor die Steckverbinder geschlossen werden",
  "table.inline.default": "Beschriftung",

  /* ---------------- consistency check ---------------- */
  "validate.title": "Konsistenzprüfung",
  "validate.ok": "✓ Keine Probleme: Querverweise, Kammern und Hinweisverweise sind stimmig.",
  "validate.count": "{n} Probleme — auf einen Eintrag klicken, um zum Element zu springen.",
  "validate.countOne": "1 Problem — auf den Eintrag klicken, um zum Element zu springen.",
  "validate.noteMissing": "{what}: Verweis [{num}] fehlt in der Hinweistabelle",
  "validate.nodeLabel": "Knoten {name}",
  "validate.nodeUnnamed": "unbenannt",
  "validate.segmentLabel": "Abzweig {len}",
  "validate.duplicateTable": "Zwei Kammertabellen für „{owner}“",
  "validate.duplicateCavity": "{owner}: Kammer {cavity} ist doppelt vorhanden",
  "validate.multiWireCavity":
    "{owner}: Kammer {cavity} führt {n} Leitungen zu verschiedenen Zielen — prüfen, ob das so gewollt ist",
  "validate.unknownTarget": "{from} → {dest}: „{name}“ gibt es in der Zeichnung nicht",
  "validate.missingCavity": "{from} → {dest}: Kammer {cavity} fehlt in Tabelle {owner}",
  "validate.crossMismatch": "Falscher Querverweis: {from} → {dest}, aber {dest} → {back}",
  "validate.oneWay": "{from} → {dest}, aber {dest} nennt kein Ziel",
  "validate.colorMismatch": "Leitung {from} ↔ {dest}: Farben stimmen nicht überein ({a} / {b})",
  "validate.sectionMismatch": "Leitung {from} ↔ {dest}: Querschnitte stimmen nicht überein ({a} / {b})",
  "validate.wireTooManyEnds":
    "Farbe {color} kommt in {n} Steckverbindern vor ({list}): eine Leitung hat nur zwei Enden",
  "validate.unnamedConnector":
    "Unbenannter Steckverbinder: er kann in der Leitungsliste nicht erscheinen",
  "validate.tableWithoutNode": "Tabelle „{title}“: kein passender Steckverbinder in der Zeichnung",
  "validate.jointGap":
    "Steckverbindung {from}–{to}: die Kammern {cavities} sind an {from} belegt, an {to} nicht",
  "validate.wireUnreachable":
    "Leitung {from} → {to}: beide Steckverbinder vorhanden, aber kein Abzweig verbindet sie — so ist die Leitung nicht baubar",
  "wirelist.empty": "Keine Kammertabelle mit den Spalten Kammer und Nach auf dem Blatt.",

  /* ---------------- dialogs ---------------- */
  "dialog.ok": "OK",
  "dialog.cancel": "Abbrechen",
  "dialog.confirm": "Bestätigen",
  "dialog.new.title": "Neues Dokument",
  "dialog.new.body":
    "Ein neues leeres Dokument anlegen? Nicht in eine Datei gespeicherte Änderungen gehen verloren.",
  "dialog.sample.title": "Beispiel laden",
  "dialog.sample.body": "Die Beispielzeichnung laden? Sie ersetzt das aktuelle Dokument.",
  "dialog.invalidFile": "Ungültige Datei: {error}",
  "dialog.rename.title": "Steckverbinder umbenennen",
  "dialog.rename.label": "Name (z. B. C1, P1, QC1)",
  "dialog.length.title": "Länge des Abzweigs",
  "dialog.length.label": "Länge (z. B. 600 mm, 30 cm)",
  "dialog.covering.title": "Umhüllungen / Verweise",
  "dialog.covering.label": "Umhüllungen (z. B. [20, 14])",
  "dialog.text.title": "Text der Beschriftung",
  "dialog.text.label": "Text",
  "dialog.tableTitle.title": "Titel der Tabelle",
  "dialog.tableTitle.label": "Titel",
  "dialog.refs.title": "Hinweisverweise",
  "dialog.refs.label": "Verweise (z. B. [1, 2, 5])",
  "dialog.coordinates.title": "Koordinaten des Knotens",
  "dialog.coordinates.label": "X, Y (z. B. 400, 560)",
  "dialog.titleBlockExists": "Das Blatt enthält bereits ein Schriftfeld.",
  "dialog.deleteTable.body": "Tabelle „{title}“ löschen?",
  "panel.close": "Fenster schließen",

  /* ---------------- quick guide ---------------- */
  "guide.doubleClick":
    "<b>Doppelklick</b> auf eine Zelle, einen Namen, eine Länge oder eine Beschriftung: du änderst sie direkt auf dem Blatt.",
  "guide.rightClick":
    "<b>Rechtsklick</b>: alle Aktionen für dieses Element — Zeilen und Spalten, Farbe, Verknüpfungen, Löschen.",
  "guide.tab":
    "Beim Bearbeiten einer Zelle: <b>Tab</b> geht zur nächsten, <b>Enter</b> nach unten, <b>Esc</b> bricht ab.",
  "guide.branch":
    "<b>B</b> oder Rechtsklick auf leere Fläche, um einen Abzweig zu zeichnen; Esc beendet.",
  "guide.drag": "Elemente ziehen zum Verschieben; leere Fläche ziehen für die Ansicht, Mausrad zum Zoomen.",
  "guide.keys":
    "<b>Entf</b> löscht die Auswahl, <b>Strg+Z</b> macht rückgängig, <b>Strg+K</b> sucht Befehle.",
  "guide.copy":
    "<b>Strg+C</b> kopiert die Auswahl, <b>Strg+V</b> setzt eine gleiche dort ein, wo der Zeiger steht.",
  "guide.views":
    "<b>V</b> wechselt zwischen Zeichnung, Schaltplan und beidem nebeneinander: was du in einer Ansicht wählst, leuchtet auch in der anderen auf, und eine im Schaltplan gewählte Leitung zeigt in der Zeichnung die Abzweige, durch die sie läuft.",

  /* ---------------- command palette ---------------- */
  "palette.placeholder": "Nach einem Befehl suchen…",
  "palette.empty": "Kein passender Befehl.",

  /* ---------------- plugins ---------------- */
  "plugins.title": "Plugins",
  "plugins.installed": "Installiert",
  "plugins.none": "Keine Plugins installiert.",
  "plugins.addFromUrl": "Über URL hinzufügen…",
  "plugins.addFromFile": "Aus Datei hinzufügen…",
  "plugins.url.title": "Plugin über URL installieren",
  "plugins.url.label": "Adresse der .js-Datei des Plugins",
  "plugins.url.placeholder": "https://example.com/plugin.js",
  "plugins.enable": "Aktivieren",
  "plugins.disable": "Deaktivieren",
  "plugins.remove": "Entfernen",
  "plugins.remove.body": "Plugin „{name}“ entfernen?",
  "plugins.enabled": "aktiv",
  "plugins.disabled": "deaktiviert",
  "plugins.failed": "fehlgeschlagen",
  "plugins.builtin": "mitgeliefert",
  "plugins.author": "von {author}",
  "plugins.contributes": "Fügt hinzu: {list}",
  "plugins.trustWarning":
    "Plugins laufen mit denselben Rechten wie die Seite: installiere nur Erweiterungen, denen du vertraust.",
  "plugins.docsLink": "Wie man ein Plugin schreibt",
  "plugins.reloadHint": "Änderungen wirken beim nächsten Laden der Seite.",
  "plugins.source.url": "von {url}",
  "plugins.source.file": "aus lokaler Datei",
  "plugins.error.noDefault":
    "Das Modul exportiert kein gültiges Plugin: ein Default-Export mit id, name und activate() ist erforderlich.",
  "plugins.error.fileRead": "Die Datei konnte nicht gelesen werden.",
  "plugins.error.badUrl": "Ungültige Adresse: {url}",
  "plugins.error.insecureUrl":
    "Ein externes Plugin darf nur von einer https-Adresse kommen. Adresse „{protocol}“ wurde abgelehnt.",
  "plugins.error.rawGithub":
    "GitHub liefert Rohdateien als reinen Text aus, und der Browser führt sie deshalb nicht aus. Dieselbe Datei über jsDelivr laden: raw.githubusercontent.com/BENUTZER/REPO/refs/heads/BRANCH durch cdn.jsdelivr.net/gh/BENUTZER/REPO@BRANCH ersetzen.",
  "plugins.contrib.commands": "Befehle",
  "plugins.contrib.menu": "Menüeinträge",
  "plugins.contrib.rules": "Prüfregeln",
  "plugins.contrib.exporters": "Exporte",
  "plugins.contrib.symbols": "Anschlusssymbole",
  "plugins.contrib.colors": "Farbnamen",
  "plugins.contrib.sidebar": "Abschnitte im Fenster",
  "plugins.contrib.i18n": "Übersetzungen",

  /* ---------------- messages ---------------- */
  "toast.saved": "Dokument gespeichert",
  "toast.opened": "Dokument geöffnet",
  "toast.exported": "Datei exportiert",
  "toast.renamedRefs": "{n} Verweise in den Tabellen aktualisiert",
  "toast.storageFull":
    "Automatisches Speichern fehlgeschlagen: der Browser-Speicher ist voll. Speichere in eine Datei.",
  "toast.storageOff":
    "Automatisches Speichern ist in diesem Browser nicht verfügbar. Speichere in eine Datei.",
  "toast.otherTab":
    "Diese Zeichnung ist auch in einem anderen Tab offen: der letzte automatische Speicherstand gewinnt.",
  "toast.pluginLoaded": "Plugin „{name}“ geladen",
  "toast.pluginFailed": "Plugin „{name}“ konnte nicht geladen werden: {error}",
  "toast.offlineReady": "Anwendung auch offline verfügbar",
  "toast.wirelistUpdated": "Leitungsliste aktualisiert: {n} Leitungen",
  "toast.tableLinked": "Tabelle mit {name} verknüpft",
  "toast.nodesMerged": "{n} Knoten zu einem zusammengeführt",
  "toast.mated": "{a} und {b} zusammengesteckt: Kammern gleicher Nummer sind derselbe Punkt",
  "toast.mateRefused":
    "Nur zwei Steckverbinder am Ende eines Abzweigs lassen sich zusammenstecken: ein Knoten, durch den der Strang läuft, ist kein Ende",
  "toast.copiedOne": "Kopiert: mit Strg+V dort einfügen, wo du sie brauchst",
  "toast.copied": "{n} Elemente kopiert: mit Strg+V dort einfügen, wo du sie brauchst",
  "toast.copyRefused": "Das Schriftfeld wird nicht kopiert: es gibt eines je Blatt",
  "toast.pastedOne": "Hier eingefügt",
  "toast.pasted": "{n} Elemente hier eingefügt",
  "toast.pasteRefused": "Hier lässt sich nichts einfügen",
  "toast.clipboardEmpty": "Es wurde noch nichts kopiert",
  "toast.updateReady": "Eine neuere Version steht bereit",
  "toast.updateReload": "Neu laden",
  "toast.autoLinked": "Automatisch verknüpft: {target}",
  "toast.autoLinkUpdated": "Auch das andere Ende {target} aktualisiert: {fields}",
  "toast.autoLinkConflict": "{target} ist bereits mit {other} verknüpft: unverändert gelassen",
  "toast.autoLinkConflicts": "{n} Verknüpfungen nicht gesetzt: die Zielkammern zeigen anderswohin",
  "toast.autoLinkAll": "Gegenseitige Verknüpfungen aktualisiert: {n}",
  "toast.csvImported": "{n} Zeilen aus der CSV importiert",
  "toast.csvEmpty": "Die CSV-Datei enthält keine Daten",
  "toast.exportFailed": "Export fehlgeschlagen: das Bild konnte nicht erzeugt werden.",
  "toast.printFallback":
    "Druckvorschau nicht verfügbar: die an die Zeichnung angepasste Ansicht wird gedruckt.",

  /* ---------------- commands ---------------- */
  "cmd.new": "Neues Dokument",
  "cmd.sample": "Beispielzeichnung laden",
  "cmd.open": "Datei öffnen…",
  "cmd.save": "In Datei speichern",
  "cmd.undo": "Rückgängig",
  "cmd.redo": "Wiederherstellen",
  "cmd.delete": "Auswahl löschen",
  "cmd.branch": "Abzweig zeichnen",
  "cmd.fit": "Ansicht anpassen",
  "cmd.zoomIn": "Vergrößern",
  "cmd.zoomOut": "Verkleinern",
  "cmd.snap": "Am Raster ausrichten",
  "cmd.square": "Rechtwinklige Verläufe",
  "cmd.copy": "Auswahl kopieren",
  "cmd.paste": "Dort einfügen, wo der Zeiger steht",
  "cmd.check": "Konsistenz prüfen",
  "cmd.exportSvg": "SVG exportieren",
  "cmd.exportPng": "PNG exportieren",
  "cmd.exportCsv": "Leitungsliste als CSV exportieren",
  "cmd.print": "Drucken",
  "cmd.insertCavity": "Kammertabelle einfügen",
  "cmd.insertNotes": "Hinweistabelle einfügen",
  "cmd.insertRevisions": "Änderungstabelle einfügen",
  "cmd.insertWirelist": "Leitungsliste einfügen",
  "cmd.insertTitleBlock": "Schriftfeld einfügen",
  "cmd.autoLinkAll": "Verknüpfungen zwischen den Tabellen neu abgleichen",
  "cmd.plugins": "Plugins verwalten",
  "cmd.language": "Sprache wechseln",
  "cmd.palette": "Nach einem Befehl suchen",
  "cmd.guide": "Kurzanleitung",
};

/**
 * German colour names, so a cell written "gelb" or "weiß/schwarz" is recognised
 * as a colour and drawn as a swatch, exactly like the Italian and English names
 * and the DIN codes already are.
 *
 * The hex values match the ones in the application's own palette: the same wire
 * has to look the same however it was spelled.
 */
const COLOURS = {
  schwarz: "#111111",
  braun: "#7a4b22",
  rot: "#c62828",
  orange: "#e88a1a",
  gelb: "#e6c700",
  grün: "#2e9e3f",
  gruen: "#2e9e3f",
  blau: "#1d4fd7",
  hellblau: "#4a9fe0",
  violett: "#7b1fa2",
  grau: "#9e9e9e",
  weiß: "#ffffff",
  weiss: "#ffffff",
  rosa: "#e57fb3",
  türkis: "#12a4a4",
  tuerkis: "#12a4a4",
  beige: "#e6d3b3",
  gold: "#c9a227",
  silber: "#c0c4c8",
  transparent: "#e8ecf0",
};

export default {
  id: "harness.locale-de",
  name: "Deutsch",
  version: "1.1.0",
  author: "0xDevDav",
  description: "Adds German to the interface / Fügt Deutsch zur Oberfläche hinzu",

  activate(api) {
    // The language, not just a set of strings: it joins the language menu and
    // is remembered across reloads like the built-in ones.
    api.i18n.registerLocale("de", "Deutsch", MESSAGES);

    for (const [name, hex] of Object.entries(COLOURS)) {
      api.colors.registerName(name, hex);
    }
  },
};
