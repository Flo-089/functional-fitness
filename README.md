# FUNCTIONAL Fitness 1.9.4 · Ausgewogene Kraftprogression
Release-Kandidat, 19.12.2026. Grundlage: 1.9.3 (offline PWA, 71 Übungen).

## Aktualisierung
1. Aktives Training beenden und JSON-Sicherung außerhalb der App speichern.
2. Alle acht PWA-Dateien gemeinsam im bestehenden GitHub-Pages-Projekt ersetzen/committen, inklusive .nojekyll. Keine QA-Dateien oder persönliche JSON-Sicherung veröffentlichen.
3. App online öffnen, Update bestätigen, Version 1.9.4 und Historie überprüfen. Neustart und Flugmodus testen; Websitedaten nicht löschen.
4. Deine bereits aktivierten persönlichen Startwerte bleiben erhalten. Keine erneute Aktivierung nötig.
5. In Hotelmodus bei Bedarf die temporäre stabile erhöhte Auflage ausdrücklich auswählen.

## Änderungen
- Lokale Beinkraft getrennt vom Schutz für intensive Ausdauer: bei erholten Beinen dosierte Sätze vor/nach HYROX bzw. nach sehr langen Touren, ohne Ausdauerqualitätssperren aufzuheben. Keine garantierte Beinbelastung bei Beschwerden/Ermüdung.
- „Knapp“ hält Wiederholungen stabil; einmalig „schwer“/0 RIR senkt nächste Wiederholungsvorgabe. Globale Entlastung nicht durch einzelne stagnierende Übung auslösen.
- Längere Rotation bei fortgesetztem Bewegungsmuster führt nicht pauschal zur Lastreduktion. Reduzierte Beinreize zählen nicht als reguläre Laststeigerungsnachweise.
- Hotel: stärkerer statischer Ausfallschritt, einbeinige Hüftbrücke und Tempo-/Haltevarianten für Trainierte. Stabile Auflage nur bewusst wählen. Bulgarian Split Squat 14 kg × 10 je Seite als vorsichtiger abgeleiteter Einstufungsvorschlag bei bekannter Kraftbasis.
- QA: 24/24 neue Logikprüfungen, 19/19 wiederholte Personalisierungsprüfungen, 2.340 Plankombinationen und 9/9 Service-Worker-Mocktests. Zwei 12-Wochen-Simulationen. Echtes Browser-/iPhone-Update offen. Details im separaten Prüfbericht.

## Historische Dokumentation: 1.9.3
# FUNCTIONAL Fitness 1.9.3 – Training im Alltag
Release-Kandidat, 19.12.2026. Grundlage: 1.9.2. Offline-PWA, 71 Übungen.

## Update
1. Laufendes Training beenden, vollständige JSON-Sicherung außerhalb der App speichern und alte PWA behalten.
2. Alle acht Dateien des PWA-Pakets gemeinsam in die Wurzel des vorhandenen GitHub-Pages-Projekts hochladen bzw. committen. Kein QA-Archiv und keine persönliche JSON-Sicherung veröffentlichen.
3. App online öffnen, wartendes Update ggf. bestätigen, Version 1.9.3 und Historie überprüfen. Neustart und Flugmodus selbst testen, keine Websitedaten löschen.
4. Auf Start „Persönliche Startwerte“ öffnen, Werte prüfen und einmal „Startwerte übernehmen“ bestätigen. Sie sind nur Startvorschläge, keine erfundenen Verlaufsdaten. Neue dokumentierte Leistungen erhalten Vorrang. Profil-Ausstattung wird nicht geändert.
5. „Nur Eigengewicht“ aktiviert Hotelmodus für die nächste Planung; „Meine Ausstattung“ stellt die regulären Geräte wieder her.
6. Im Satztraining „Beide Seiten abgeschlossen“ nur dann wählen, wenn wirklich beide Seiten mit den angezeigten identischen Werten absolviert wurden. Bei Bedarf separat bestätigen oder „Seiten getrennt einstellen“ wählen.
7. Abweichungen beim Abschluss prüfen; gespeicherte Protokolle lassen sich unter Verlauf > Details / Bericht > Protokoll korrigieren gezielt ändern.

## Wesentliche Änderungen
- Geräteauswahl direkt am Start, neue Startwert-Vorgaben, Set-/Seitentransfer als editierbare Vorschläge, gemeinsame Seitenbestätigung und Undo, größere Fortschrittsanzeige, Übungsvorschau, gezielte Historienkorrektur.
- 4-s-Dead-Bug als eigene Übung, Progressionshinweise für alle Übungen, manuell wählbares Tempo für geeignete Kraftübungen. Zeitbudget und bisherige Schutzmechanismen bleiben bestehen.
- Optionale neue Datenfelder, stabiler Speicherschlüssel. Downgrade auf 1.9.2 nach Nutzung neuer Übung kann neue Daten nicht lesen. Vorab-Sicherung aufbewahren.
- Testumfang: 19/19 Node-VM-Tests mit simulierten DOM-/Speicher-APIs; 2.340 gültige Plankombinationen; 9/9 Service-Worker-Mocktests. Echter Browser-/iPhone-Test offen, Chromium-Binärdatei nicht verfügbar. Siehe Prüfbericht und QA-Paket.

## Vorherige Version: 1.9.2 (historische Dokumentation)
# FUNCTIONAL Fitness 1.9.2 – Training Coordination & Skitour

Release-Kandidat, 14.12.2026. Grundlage: vollständiges Release 1.9.1. Lokale Offline-PWA, 70 Übungen, keine externen Bibliotheken und keine persönlichen Daten im öffentlichen App-Paket.

## Installation / Update

1. Laufendes Training beenden und vollständige JSON-Sicherung außerhalb der App speichern.
2. Acht Dateien des PWA-Pakets einschließlich `.nojekyll` in die Wurzel des bestehenden GitHub-Pages-Repositorys hochladen und gemeinsam committen. Kein QA-Paket, kein persönliches Profil und keine Trainingssicherung hochladen.
3. Nach Veröffentlichung die Home-Bildschirm-App online öffnen, wartendes Update ggf. bestätigen. Version 1.9.2 und Historie prüfen. Anschließend Neustart und Flugmodus testen. Websitedaten oder App nicht löschen.
4. Speicherschlüssel und Datenformat v1 unverändert; neue Felder optional. Externe JSON-Sicherungen bleiben wichtig.

## Änderungen gegenüber 1.9.1

- Gemeinsame Qualitätsprüfung (`qualityDecision`) für Tagesempfehlung, Generator und Start. Lokale Beinbelastung, Qualitätslimit, kürzliche Qualität, lange Touren, Wiedereinstieg und kommende geplante Tour-/Hybridtermine werden berücksichtigt. Normales Oberkörpertraining mit hohem RPE allein sperrt Tempo nicht. Start älterer Pläne prüft aktuelle Regeln erneut. Automatische Laufintervalle ohne Laufhistorie werden durch lockere Grundlage ersetzt; explizit manuell gewählte Laufintervalle erfordern die Bestätigung jüngerer Lauferfahrung, sofern keine Historie vorliegt. Eine bestätigte Rückkehrphase lässt sich nicht durch die manuelle Stufenwahl umgehen.
- Das gemeinsame Qualitätsziel bleibt kalenderwöchentlich (0–2). Zusätzlich höchstens zwei kardiovaskuläre Qualitätsreize am aktuellen und den sechs vorherigen lokalen Kalendertagen. Die frühere uhrzeitabhängige Sieben-Tage-Grenze wurde bewusst durch lokale Kalendertage ersetzt. Physische Schutzabstände (z. B. 48 Stunden) rechnen weiterhin mit exakten Endzeitpunkten. Moderates/intensives Conditioning bleibt bei ausgeschöpftem Qualitätslimit vorsorglich blockiert. Externes Training kann die App nicht verhindern.
- Entlastung: kein automatisches Deload allein wegen fünf harten Einheiten, einer festen Zahl von Wochen oder hoher Session-RPE-Last. Wiederholte dokumentierte schlechte Erholung bzw. mehrere auffällige Kraftleistungen und zusätzliche Beanspruchung sind relevante Hinweise. Eine einzelne lange Tour erzeugt nicht mehr automatisch eine ganze Entlastungswoche. Eine tatsächlich reduzierte Einheit kann weiterhin manuell als Deload geplant werden; externe Einheiten erhalten keine erfundenen Satz-/RIR-Daten.
- Session-RPE: 7/28-Tage-Ansicht und Sportaufteilung unverändert. Ungewöhnliche Last bleibt sichtbar, aber beeinflusst den Erholungsmodus nur zusammen mit zusätzlichen dokumentierten Signalen (z. B. schlechte Tagesform, Schlaf, starker Muskelkater oder Beschwerden in jüngster Historie; bzw. erhöhte Last auch ohne lange Tour und mehrere Qualitätsreize). Kein universeller AU-Grenzwert oder Fitnessdiagnose. Vergleich benötigt ausreichend dokumentierte Wochen. Bei solcher Lastwarnung mit Zusatzsignalen sind feste Kraftrollen, Generator und Start konsistent auf Erholung ausgerichtet.
- Lange Touren: der lokale Schutz von 24–48 h und vorsichtige Qualitätsplanung bis 72 h bei außergewöhnlich langer/umfangreicher Tour bleiben erhalten. Nach 24 h kann an einem geplanten lockeren Tag eine kurze lockere Einheit empfohlen werden, statt pauschal Mobility. Joggen nach 24 h im Schutzfenster höchstens 30 min, andere Ausdauer 40 min; in den ersten 24 h 20/30 min. Bei 48–72 h enthält der Kraftplan einen Hinweis auf lokale Erholung. Bei guter Tagesform nach dem Schutzfenster keine erzwungene zusätzliche Erholungswoche.
- Skitouren und Bergwanderungen: separate externe Wochenrollen, einmalig datierbare Rollenänderungen sowie Einbeziehung von Dauer, Aufstiegshöhenmetern und RPE. Die Aktivität Skitour war bereits vorhanden und bleibt kompatibel. Wie Wandern gilt ab 90 min und 1000 Hm, ab 180 min unabhängig von RPE oder bei hoher kumulativer Beanspruchung der lokale Schutz; bei Skitouren zusätzlich ab 90 min und RPE >=6. Ab 240 min oder >=1000 AU verlängert sich das Schutzfenster. Keine automatisch geplanten Tempo-/VO2max-Intervalle auf Skitouren oder Wanderungen bei aktiven konservativen Regeln. Tourenplanung ist eine Trainingsrollenplanung, keine alpine Routenplanung, Wetter- oder Lawinenbewertung.
- Einstellungen > Empfehlungsprofil: eine einmalige Wochenabweichung per Datum und Rolle, z. B. Skitour, HYROX-Ersatz oder freier Tag; wiederkehrende Rollen bleiben unverändert. Datum leeren, um Ausnahme zu löschen. Pro Profil ist eine einzelne datierte Ausnahme möglich, kein vollständiger Terminkalender. Für kommende Hybridtermine erfolgt eine rollierende Reservierungsprüfung auch über die Kalenderwochengrenze. HYROX nach >28 Tagen Pause erhält einen Wiedereinstiegshinweis, lockere HYROX-Technik deckt nicht automatisch Unterkörperkraft ab.
- Laufpause: nach >28 Tagen wird die Dauer am letzten Lauf vor der Pause verankert; zwei tatsächlich lockere bzw. überwiegend lockere verträgliche Rückkehrläufe an unterschiedlichen Kalendertagen nötig. Die Einstiegsdauer wird nach einem verträglichen ersten Lauf nicht erneut halbiert. Fehlende Pulswerte können bei dokumentiert niedrigem RPE weiterhin eine unsichere, überwiegend lockere Klassifikation ergeben. Bei zeitweise gekürzten Läufen (z. B. nach großer Tour) bleibt eine frühere reguläre Dauer als Referenz erhalten, sofern diese ausreichend aktuell dokumentiert ist. Temporär gekürzte Einheiten lösen keine automatische Steigerung der regulären Dauer aus.
- Kraft: Vergleichskette endet bei >28 Tagen Abstand zwischen dokumentierten vergleichbaren Übungseinheiten. Alte Historie bleibt sichtbar, wird aber nicht als zweiter Gewichtssteigerungsnachweis genutzt. Conditioning nach >28 Tagen wird bei konservativer Steuerung auf moderaten bzw. lockeren Wiedereinstieg bis 20 Minuten, höchstens drei Runden je Übung und reduzierte Last begrenzt; alte hochintensive Pläne werden beim Start abgewiesen. AMRAP bleibt zeitgesteuert und erhält das kürzere Budget. Keine neuen Übungen oder Grafikänderungen.
- Externe Intervalle: vollständige Blöcke, dokumentiertes Intervall-RPE und Beschwerdefreiheit für Kalibrierung; ein einzelner fortgeschrittener externer Nachweis kann die Ausgangsstufe höchstens um eine Stufe anheben. Zwei bestätigte vergleichbare Einheiten an verschiedenen Tagen können die passende Stufe freigeben. Nicht exakt passende, verträgliche externe Protokolle wie 3 × 8 oder 4 × 6,5 setzen eine bestätigte Stufe nicht auf die Anfangsstufe zurück. Beschwerden/Überforderung führen weiterhin zu vorsichtiger Rückstufung. Zeitmangel löscht eine bereits bestätigte Stufe nicht; eine unbestätigte manuell gewählte Stufe wird nicht allein durch einen Teilnachweis etabliert.
- Bestehende Daten, Übungs-IDs, Speicherarchitektur und Service-Worker-Algorithmus unverändert; nur Release/Cache-Nummer auf 1.9.2. Manifest und Icons enthalten. Keine automatischen Änderungen an persönlichen Wochenrollen, Puls- oder Kraftwerten. Kein Health/FIT/TCX-Import, Leistungsdashboard oder alpine Sicherheitsfunktion in diesem Release.

## Prüfung und Grenzen

QA-Paket separat. 20 neue gezielte Browsertests sowie bisherige Tests (mit ausdrücklich angepassten Erwartungen an die neuen Regeln) und 2340 Plankombinationen erfolgreich. Chromium mit simuliertem localStorage; Service Worker mit simulierten APIs. Echter HTTP-/HTTPS-Test blockiert; native Speicherquote, tatsächlicher Service-Worker-Wechsel 1.9.1 → 1.9.2 und echtes iPhone bleiben offen. Codex hatte native Speicherung und echtes Update für 1.9 geprüft, nicht für 1.9.2. Keine physiologische Langzeitvalidierung, keine medizinische Freigabe. Schutzgrenzen sind anpassbare Planungsheuristiken. Beschwerden/Ermüdung und reale Bedingungen haben Vorrang. Details siehe separates QA-Paket.
