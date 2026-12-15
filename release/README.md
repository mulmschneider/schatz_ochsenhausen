# Veröffentlichung im bestehenden Repository

Solange das Repository privat ist, überspringt der Workflow beide Jobs. Ein Wechsel zu öffentlich macht auch die Projektunterlagen, die Rätsellösungen und die Git-Historie einsehbar. Vorher Veröffentlichungsrechte und persönliche Angaben prüfen.

1. Den Branch prototyp-wohnstube einschließlich Workflow und Spiel nach main übernehmen. Solange das Repository privat ist, kann dabei nichts über diesen Workflow veröffentlicht werden.
2. Wenn gewünscht, das Repository öffentlich machen. Unter Settings → Pages → Build and deployment die Quelle GitHub Actions wählen.
3. Unter Actions → Spiel auf GitHub Pages veröffentlichen → Run workflow den Branch main starten. Der Sichtbarkeitswechsel allein startet keinen Lauf.
4. Nach Erfolg die URL im Deployment öffnen und in einem privaten Browserfenster ohne Anmeldung testen. Erwartet wird https://mulmschneider.github.io/schatz_ochsenhausen/ .

Spätere Pushes auf main mit Änderungen an spiel/ oder am Workflow starten automatisch ein Deployment. Nur spiel/ landet im Pages-Artefakt. Für einen separaten Export erzeugt `sh release/export.sh ../spiel-export` ein neues Verzeichnis mit dem Prototyp und dem Workflow. Bei neuen Szenen die Exportliste ergänzen.

## Öffentliche Vorschauen

Jeder offene Pull Request aus einem Branch dieses Repositories nach main erhält ein öffentliches Unterverzeichnis `pr-N/`. Der Workflow baut bei Änderungen, Schließen und Wiederöffnen die gesamte Seite aus dem aktuellen main und den offenen PRs neu auf. Die Links stehen in der Zusammenfassung des jeweiligen Laufs. Bei einem Fehler kann der Workflow manuell neu gestartet werden.

Nur vertrauenswürdigen Personen Schreibzugriff geben. Die Vorschauen teilen sich mit dem Hauptspiel eine Browser-Origin. Der eigene Schlüssel für den Spielstand verhindert versehentliches Überschreiben, bietet aber keine Sicherheitsisolation. Forks werden deshalb ausgelassen. Der Runner liest nur reguläre Dateien aus spiel/ der PRs und führt deren Code nicht aus.
