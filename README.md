# wasistetf.de

Statische Website ohne Build-Schritt: `public/index.html` enthält CSS und JS inline.
Kontaktformular: `public/kontakt.html` → `POST /api/kontakt` in `src/worker.js`, Versand über Cloudflare Email Service (Binding `EMAIL`, Empfänger `MAIL_TO`).
Deployment: Cloudflare Workers (Static Assets) per Git-Verbindung. Build-Befehl leer, Deploy-Befehl `npx wrangler deploy`, Konfiguration in `wrangler.jsonc`.
Jeder Push auf `main` geht automatisch live.

- Broker-Links in `public/index.html` (Array `B`, Feld `url`) führen direkt zu den Anbietern. Sobald Partnerlinks dazukommen, müssen die Buttons wieder mit „Werbelink“ und Sternchen gekennzeichnet werden. Die Hinweise in Impressum und Datenschutz bleiben dafür stehen.
- Impressum und Datenschutz fehlen noch und müssen vor dem Livegang ergänzt werden.
