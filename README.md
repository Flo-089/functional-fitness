# FUNCTIONAL Fitness 1.4 – Mobile PWA

## Aktualisierung einer bereits installierten App
1. Aktives Training beenden und in der App unter Einstellungen einen JSON-Export sichern.
2. ZIP entpacken; alle enthaltenen Dateien direkt in das bisherige GitHub-Pages-Repository (Root) hochladen und gemeinsam committen. `index.html`, `sw.js`, `manifest.webmanifest`, alle drei PNG-Icons und `.nojekyll` müssen im selben Verzeichnis liegen. `.nojekyll` ist im Finder ggf. erst nach Cmd+Shift+. sichtbar. README ist optional.
3. GitHub Pages muss den neuen Commit veröffentlicht haben. Bestehende Safari-Tabs und Home-Bildschirm-App schließen, anschließend online wieder öffnen; ggf. zweimal. Die alte 1.3-Oberfläche hat noch keinen Update-Knopf. Nach erfolgreicher Aktualisierung zeigt der Kopf FUNCTIONAL / 1.4.
4. Ab 1.4 wird beim Öffnen und bei Rückkehr in die App nach Updates gesucht; bei wartendem Update erscheint ein Hinweis. Installiere es erst nach Abschluss laufender Trainings. In Einstellungen gibt es eine manuelle Update-Suche. Ungespeicherte Eingaben können bei einem Update verloren gehen.
5. Daten bleiben im bestehenden lokalen Speicher derselben Installation/Webadresse. Die Datenformatversion und der Speicherschlüssel wurden nicht geändert. Nicht die Home-Bildschirm-App oder Websitedaten löschen. Mac und iPhone synchronisieren nicht automatisch.

## Neu in 1.4
- Zeitbudget 20/30/45 min per Tipp, freie Minutenwahl weiterhin möglich (15–45 min Kraft/Mobility/Conditioning, 15–1440 min Ausdauer).
- Gerätebezeichnung bei Übung und Gewicht, bei zwei Kurzhanteln je Hantel; einarmiges KB-Bodendrücken und KB-Schulterdrücken eindeutig benannt. IDs bleiben unverändert.
- Alle 70 Übungen mit Perspektivbezeichnung je SVG; die 18 Übungen der Schwierigkeitsstufe 3 zeigen 3–4 Positionen. Einige weitere Grafiken wurden korrigiert, u.a. Liegestütz, Goblet Squat, Floor Press. Schematische Orientierung, keine vollständige Technikanleitung oder anatomisch validierte Darstellung. Beim Turkish Get-up nur vier ausgewählte Phasen.
- Korrekte Equipment-Hinweise für leeres/unvollständiges Profil; bei Warnzeichen kein automatisch generiertes oder freies Training, klarer Hinweis zur Abklärung. Keine medizinische Diagnose.
- Service Worker Shell-Cache `functional-shell-1.4.0`, vollständiges Paket erforderlich. Aktivierung einer neuen Version nicht mitten im Training erzwingen. Bei jedem künftigen Release muss die Shell-Cache-Version in `index.html` UND `sw.js` gemeinsam erhöht werden; Dateien gemeinsam veröffentlichen.

## Tests dieser Änderung
- Chromium mobile 393 px, eingebettetes HTML mit simuliertem localStorage: 20/30/45 min, individuelle 27 min, Equipment-Hinweis, Warnzeichen-Blockade, Push-Plan, Aufwärmen überspringen, Satzbestätigung, Seite und Gewichtslabel, keine horizontale Überbreite, keine JS-Laufzeitfehler in diesem Ablauf. Alle 70 SVG-Sequenzen erzeugt und Perspektivlabels vorhanden; alle 18 Übungen der Stufe 3 mit 3–4 Phasen. Keine fachliche Einzelprüfung aller Bilder.
- JavaScript-Syntax von App und Service Worker geprüft. Service-Worker-Handler mit gemocktem Cache geprüft: fünf Assets, fehlendes Asset führt zu Fehler, explizite Aktivierung, alte Shell entfernen, Navigation aus Cache. Kein echter SW-Installationstest: lokale HTTP-Adresse war in der Testumgebung blockiert.
- Offen: echte GitHub-Pages-Aktualisierung 1.3→1.4, Safari/iPhone, Flugmodus, echte Speicherpersistenz und Timer im Hintergrund. Nach Installation selbst prüfen und regelmäßig JSON sichern.

## Datenschutz und Betrieb
Öffentliches Repository enthält nur den generischen App-Code, keine persönliche Profil- oder Trainings-JSON. Die App hat kein Backend für Trainingsdaten; Daten liegen lokal. Persistenz ist browserabhängig. Nur die App-Dateien werden bei Online-Updates vom Host geladen. Persönliche JSON-Dateien separat in der installierten App importieren. Komplexe ballistische Übungen bleiben bewusst nicht Teil automatischer ermüdender Standardzirkel.
