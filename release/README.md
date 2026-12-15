# GitHub Pages für den Prototyp

Mit `sh release/export.sh ../spiel-export` ein neues Verzeichnis erzeugen.
Nur dessen Inhalt einschließlich `.github/workflows/pages.yml` ins öffentliche Spielrepository übernehmen. Die Dateiliste in Export und Workflow bei neuen Szenen ergänzen.

Im Zielrepository unter Settings → Pages → Build and deployment die Quelle GitHub Actions wählen. Ein Push auf main mit Änderungen an Spieldateien oder Workflow startet die Veröffentlichung. Bei späterer Aktivierung unter Actions den Workflow „Spiel auf GitHub Pages veröffentlichen“ über Run workflow für main starten. Der Schritt „Veröffentlichen“ liefert die URL. Das Paket enthält nur die statischen Dateien unter spiel/. Der Workflow überspringt private Repositories.
