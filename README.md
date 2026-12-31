# Fensterplatz · München

Statischer Stadtführer für den Innenstadtabschnitt der Tram 19 mit U5-Anschluss zum Ostbahnhof. Kein Live-Routing. GPS-Punkte und Fahrzeiten sind Näherungen. Daten und Blickrichtung in `route.mjs`; keine Standortübertragung durch die App. Vorlesen nutzt die Sprachausgabe des Gerätes.

Lokal: `python3 -m http.server 8000`, dann http://localhost:8000. Tests: `node test.mjs`.

[Streckenübersicht MVV](https://mvv-muenchen.de/fileadmin/mediapool/downloads/fahrplanmedien/2026/22-19-s26-2-MFP_M.pdf) · [Stadttour](https://www.muenchen.de/sehenswuerdigkeiten/tram-19-muenchen-stadtrundfahrt-mit-der-strassenbahn)
