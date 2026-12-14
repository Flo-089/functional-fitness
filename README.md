# Functional Fitness 1.2 – PWA

Statische, eigenständige Web-App ohne externe Bibliotheken, Tracking oder Server-Datenbank. Der Code ist öffentlich hostbar. Persönliche Daten werden erst im lokalen App-Speicher hinterlegt.

## GitHub Pages

1. Ein neues öffentliches Repository (z. B. `functional-fitness`) erstellen.
2. **Die Dateien aus diesem Ordner** direkt in die Wurzel des Repositorys hochladen (index.html, sw.js, manifest.webmanifest, alle drei PNG-Icons, optional README.md und .nojekyll). Nicht das ZIP selbst hochladen.
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save.
4. Die von Pages angezeigte HTTPS-Adresse in Safari öffnen. Nie persönliche JSON-Daten in das öffentliche Repository hochladen.
5. Teilen → Zum Home-Bildschirm → ggf. „Als Web-App öffnen“ aktivieren → Hinzufügen. App über das neue Symbol öffnen. Auf macOS: Safari → Ablage → Zum Dock hinzufügen (sofern unterstützt).
6. In der installierten App unter Einstellungen entweder vorhandenen JSON-Export aus V1/V1.1 oder das separat bereitgestellte persönliche Profil importieren. Das Profil enthält keine Historie; niemals über einen vorhandenen Trainingsverlauf importieren. Kurzhantelgewichte manuell ergänzen. Daten zwischen Geräten sind nicht automatisch synchronisiert.
7. Unter Einstellungen den Offline-Status prüfen; ggf. „Dauerhaften Speicher anfragen“ wählen. App erneut im Flugmodus öffnen und Testtraining durchführen. JSON exportieren und nach dem Schließen/erneuten Öffnen die Historie überprüfen.

## Updates

Für spätere Versionen dieselbe HTTPS-Adresse verwenden. Vor jedem Update JSON exportieren. Der Service Worker lädt das neue Offline-Paket bei Online-Nutzung und aktiviert es, wenn alte App-Fenster geschlossen sind. Bei Änderungen des Offline-Pakets die Cache-Versionsnummer in sw.js erhöhen. Datenformat und Speicher-Key aus V1/V1.1 bleiben erhalten. Daten sind an den jeweiligen Origin und das Browser-/App-Profil gebunden. Import ersetzt den Datenstand erst nach Validierung und Bestätigung.

## Grenzen

Die Installation über HTTPS, Service Worker und dauerhafte Speicherung auf dem iPhone wurden nicht praktisch getestet. Browser können lokale Daten entfernen; persist() ist eine Anfrage, keine Garantie. Timer können bei gesperrtem Bildschirm unterbrochen werden; die verbleibende Zeit wird anhand von Zeitstempeln rekonstruiert. Keine automatische Geräte-Synchronisation. Bei Beschwerden sind die Übungsfilter konservative Orientierung, keine medizinische Freigabe. Bei neuen, stechenden, zunehmenden oder starken Beschwerden nicht automatisch starten. Komplexe explosive Bewegungen nicht unter starker Ermüdung ausführen.

## Tests

JavaScript-Syntaxprüfung (Node) und Chromium-Simulation mit eingebettetem HTML, 393px breitem Viewport und simuliertem localStorage. Geprüft: Import eines persönlichen Startprofils, 15-Minuten-Plan, vier Beschwerderegionen plus alte Texte, Warnzeichen, vier Conditioning-Formate bei zwei Intensitäten, nachträgliche Bewertung, Abschlussberichtdaten, simulierte Wiederherstellung, horizontaler Überlauf. Keine JS-Laufzeitfehler in diesen Tests. Echte Navigation zu localhost wurde durch die Testumgebung blockiert; daher kein realer Service-Worker-, Offline-, iOS- oder macOS-Test.
