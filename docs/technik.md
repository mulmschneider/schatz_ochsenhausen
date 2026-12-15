# Technisches Konzept · Phase 6

[Übersicht](../README.md) · [Gestaltung](konzept.md) · [Szenen](storyboard.md)

Entwurf für die spätere Umsetzung. Die folgenden Entscheidungen sind Empfehlungen für den Prototyp. Es gibt noch keinen Build und keine Veröffentlichung.

## Aufbau

Für elf illustrierte Szenen genügen HTML, CSS und JavaScript mit nativen ES-Modulen. Eine gemeinsame HTML-Seite bleibt beim Raumwechsel geladen. Damit können Dialoge echte Texte und alle Aktionen reguläre Schaltflächen bleiben. Die statischen Dateien liegen später in einem eigenen Ordner `spiel/`. Ein lokaler HTTP-Server reicht zur Entwicklung.

- **Szenendaten** enthalten stabile Kennungen, Bild, Textkarten, Aktionen mit Voraussetzungen und Folgeschritten, Tippflächen, Geräusche und freiwillige Hilfen. Texte bleiben getrennt von den Illustrationen.
- **Spiellogik** verarbeitet jeweils eine Aktion und liefert den nächsten Zustand. Eine bereits verarbeitete Aktion darf durch Doppeltippen keinen weiteren Dialog überspringen. Zeitablauf löst keine Spielaktion aus.
- **Ansicht** zeigt die aktuelle Szene samt aktiven Zielen. Menü, Notizbuch und Nahansichten merken sich den Ausgangspunkt. Schließen stellt Dialog und Tastaturfokus wieder her.
- **Medien und Speicher** dürfen ausfallen, ohne den Fortschritt zu blockieren. Bei einem fehlenden Szenenbild eine Beschreibung, beschriftete Aktionen und „Erneut laden“ anbieten.

Beispiel Weggabelung (6) → linker Bogen → Tropfengeräusch und Text → Hineingehen → Vorratskeller (7) → Zurück → beide Bögen in 6. Erst die Wahl „Hineingehen“ wechselt den Raum. Rechts geht es zu 8. Das Notizbuch behält alle Einträge.

## Smartphone und Bedienung

Die Bühne nutzt die verfügbare Höhe einschließlich veränderlicher Browserleisten und lässt Platz für Kameraausschnitt und Home-Geste. Ein gemeinsamer Rahmen im Seitenverhältnis der Illustration enthält Bild und Tippflächen. Das Bild bleibt vollständig sichtbar. Freie Ränder erhalten Papierstruktur.

Positionen beziehen sich prozentual auf diesen Rahmen. Bei 360 × 640 CSS-Pixeln sitzt ein Ziel bei 75 % Breite und 60 % Höhe genau 270 Pixel von links und 384 von oben. Verschiebt sich der Rahmen, wandern die Ziele mit. In der Wohnstube müssen Foto und Heft getrennt erreichbar bleiben.

- Dialogpapier nutzt zuerst die freie Tischfläche. Bei Platzmangel rückt es unter das Bild. Bei großer Schrift dürfen Nutzer scrollen. Kein Abschneiden, kein deaktivierter Browserzoom.
- Mindestens 48 × 48 CSS-Pixel je Tippziel anstreben. Wenn Ziele kollidieren, beschriftete Auswahl unter dem Bild anbieten. Auch über Tastatur und Screenreader bedienbar, sichtbarer Fokus, keine Lösungen in den Namen der Ziele.
- Das Auge zeigt auf Berührung alle aktiven Ziele gleichwertig und kurz an. Erneutes Tippen blendet sie aus. Das Fragezeichen öffnet den Hinweis. Erst „Lösung anzeigen“ verrät die Antwort. Keine automatische Hilfestellung.

## Aquarell, Bewegung und Klang

Originale getrennt aufbewahren. WebP in 720 und 1080 Pixel Breite aus derselben Komposition exportieren. Papierkorn und Mauerfugen am Telefon prüfen. Erst Titel und Wohnstube laden, danach jeweils die wahrscheinliche Folgeszene vorladen. Ziel für die ersten beiden Szenen zusammen sind höchstens 2 MB Übertragung. Im Browser bei leerem Cache messen.

Pendel und Blätter als separate Bildebenen mit CSS bewegen. Für Gesten und Mimik einzeln gezeichnete Posen wechseln. Bei reduzierter Bewegung ruhige Einzelbilder verwenden. Ein Effekt darf nie Voraussetzung für „Weiter“ sein.

Lokale MP3-Dateien erst nach Nutzeraktion abspielen. Beim Raumwechsel oder Verlassen des Tabs Ton anhalten. Lautlos spielbar durch gleichzeitige Beschreibungen von Tropfen, Rauschen und Klopfklang. Eigene oder lizenzierte Medien samt Herkunft und Nutzungsbedingungen dokumentieren.

## Speichern und Fortsetzen

Nach jedem abgeschlossenen Schritt einen versionierten Eintrag in localStorage unter einem projektspezifischen Schlüssel sichern. Er enthält Szene, Dialogschritt, erledigte Aufgaben, Heft-Einträge und besuchte Räume. Ton und Schriftgröße separat erhalten. Neustart löscht nach Bestätigung nur den eigenen Fortschritt.

Beim Laden bekannte Kennungen und Version prüfen. Bei unlesbarem Stand Neustart anbieten. Ist Speicherung gesperrt, im Arbeitsspeicher weiterspielen und einmal auf den Verlust nach Schließen hinweisen. Kein Konto, keine Synchronisierung, keine eigene Nutzungsanalyse. Ein Wechsel der Domain kann den bisherigen Stand unzugänglich machen.

## Veröffentlichung erst nach Freigabe

GitHub Pages kann das Spiel als statische Projektseite ausliefern. Vorher Sichtbarkeit und Tarif prüfen. Bei GitHub Free setzt Pages ein öffentliches Repository voraus. Eine öffentliche Seite ist auch über einen nur in der Familie geteilten Link frei aufrufbar.

1. Rechte, Quellen, Impressum und Datenschutzhinweise einschließlich Hosting prüfen. Keine Stockfoto-Vorschau einbinden.
2. Unter einem Unterpfad wie `/schatz_ochsenhausen/` testen. Relative Pfade verwenden und keine serverseitigen Routen voraussetzen.
3. In Pages GitHub Actions als Quelle wählen. Nur den Inhalt von `spiel/` samt index.html als Pages-Artefakt veröffentlichen. Die Dokumentation bleibt außerhalb der Website. Bei öffentlichem Repository sind die Lösungen auf GitHub dennoch lesbar.
4. Über HTTPS auf echten Smartphones Start, Ton, Nachladen und Fortsetzen prüfen.

[GitHub Pages und Tarife](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Veröffentlichung per Workflow](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Abnahme des ersten Prototyps

Der erste spielbare Abschnitt umfasst Titel, Wohnstube und Übergang zum Hof. Vorher die freigegebene Wohnstubenillustration als Einzeldatei sichern. Der Stilvergleich im Repository zeigt nur das Gewölbe.

| Prüfung | Erwartung |
|---|---|
| 320 × 568, 390 × 844 und 430 × 932, auch bei 200 % Textgröße | Foto, Heft und Antworten erreichbar, keine überdeckten Ziele |
| Beide Rückfragen einzeln durchspielen | Beide führen zum Krummbach und zur Übergabe des Hefts |
| Nach Übergabe neu laden, dann Speicher sperren und erneut spielen | Fortsetzen funktioniert mit Speicher, Spiel bleibt ohne Speicher bedienbar |
| Zwei Minuten warten, danach Auge antippen | Keine selbsttätige Hilfe, erst auf Wunsch erscheinen Markierungen |
| Ton aus, reduzierte Bewegung, Tastatur | Gesamter Abschnitt bleibt erreichbar |
| iOS Safari und Android Chrome | Dialoge, Menü, Browserleisten und Tonstart am Gerät prüfen |

Im vollständigen Spiel zusätzlich alle Pfade, falsche Versuche, den Rückweg aus 7 und den Epilog prüfen. Zeitmessung mit unerfahrenen Spielern gemäß Storyboard. Planzeiten sind keine Garantie für die 20-Minuten-Grenze.
