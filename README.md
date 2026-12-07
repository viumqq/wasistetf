# wasistetf.de

Statische Website ohne Build-Schritt: `public/index.html` enthält CSS und JS inline.
Deployment: Cloudflare Workers (Static Assets) per Git-Verbindung. Build-Befehl leer, Deploy-Befehl `npx wrangler deploy`, Konfiguration in `wrangler.jsonc`.
Jeder Push auf `main` geht automatisch live.

- Affiliate-Links in `public/index.html` (Array `B`, Feld `aff`) sind noch Platzhalter (`#aff-...`).
- Impressum und Datenschutz fehlen noch und müssen vor dem Livegang ergänzt werden.
