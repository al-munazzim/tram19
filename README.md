# Fensterplatz · München

Statischer Stadtführer für die Tram 19 zwischen St.-Veit-Straße und Hauptbahnhof (18 Halte, Stand 31.12.2026 laut MVG-Abfahrten). Kein Live-Routing. GPS und Zeiten sind Näherungen. MP3s mit edge-tts erzeugt; nach Textänderungen mit `python render.py` neu erzeugen (edge-tts und ffmpeg erforderlich). Standort bleibt im Browser.

Lokal: `python3 -m http.server 8000`. Tests: `node test.mjs`. [MVG](https://www.mvg.de/)

Manuell: Ohne Standortfreigabe zu einem Halt oder Beitrag springen. „Bis zum Ziel durchhören“ spielt die Beiträge ab der Auswahl ohne Fahrplanpausen. Manuelles Springen beendet GPS.
