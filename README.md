# wasistetf.de

Statische Website ohne Build-Schritt: `index.html` enthält CSS und JS inline.
Deployment: Cloudflare Pages, verbunden mit diesem Repo (Branch `main`, kein Build-Befehl, Ausgabeordner `/`).
Jeder Push auf `main` geht automatisch live.

- Affiliate-Links in `index.html` (Array `B`, Feld `aff`) sind noch Platzhalter (`#aff-...`).
- Impressum und Datenschutz fehlen noch und müssen vor dem Livegang ergänzt werden.
