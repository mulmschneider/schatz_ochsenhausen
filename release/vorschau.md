## Öffentliche Vorschauen

Jeder offene Pull Request aus einem Branch dieses Repositories nach main erhält ein öffentliches Unterverzeichnis `pr-N/`. Der Workflow baut bei Änderungen, Schließen und Wiederöffnen die gesamte Seite aus dem aktuellen main und den offenen PRs neu auf. Die Links stehen in der Zusammenfassung des jeweiligen Laufs. Bei einem Fehler kann der Workflow manuell neu gestartet werden.

Nur vertrauenswürdigen Personen Schreibzugriff geben. Die Vorschauen teilen sich mit dem Hauptspiel eine Browser-Origin. Der eigene Schlüssel für den Spielstand verhindert versehentliches Überschreiben, bietet aber keine Sicherheitsisolation. Forks werden deshalb ausgelassen. Der Runner liest nur reguläre Dateien aus spiel/ der PRs und führt deren Code nicht aus.
