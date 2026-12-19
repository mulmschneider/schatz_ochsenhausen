# Der vergessene Schatz von Ochsenhausen

Ein alter Handwerker erzählt von einem Maurer, der mit verbundenen Augen durch die Klostergänge geführt wurde. An seinen Weg konnte sich der Maurer kaum erinnern. Aber beim Mauern hörte er die ganze Zeit Wasser rauschen.

**Spielbares Abenteuer** von der Wohnstube bis zum Epilog im Klostermuseum. Zum lokalen Spielen im Repository `python3 -m http.server 3010 --directory spiel` starten und im Browser `http://localhost:3010/` öffnen. Keine Installation weiterer Pakete erforderlich. Die Aquarelle wurden für das Spiel mit KI erstellt, die Geräusche entstehen im Browser.

- [Spielkonzept und Gestaltungsregeln](docs/konzept.md)
- [Storyboard mit Dialogen, Lösungen und Zeitplan](docs/storyboard.md) · enthält Spoiler
- [Technisches Konzept und Prüfplan für den Prototyp](docs/technik.md)
- [Historische Hintergrundrecherche mit Quellenverzeichnis](docs/kloster_ochsenhausen_recherche.md)
- [Stilvergleich im Gewölbe](docs/stilvergleich.png) · gewählt ist die rechte Ansicht

[Anleitung zur Veröffentlichung über GitHub Actions](release/README.md)

## Spieltest

Bei laufendem Server auf Port 3010 mit Python, Playwright und Chromium unter `/usr/bin/chromium` den Befehl `python3 tests/spiel.py` ausführen. Für andere Adressen die Variable `GAME_URL` setzen. Der Test spielt beide Gesprächswege und den optionalen Keller durch. Die tatsächliche Spieldauer muss noch mit Testpersonen geprüft werden.
