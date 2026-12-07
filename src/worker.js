// wasistetf.de – liefert die statischen Seiten aus und nimmt das Kontaktformular entgegen.
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const clean = (v, max) => String(v ?? "").replace(/\r/g, "").trim().slice(0, max);

async function handleContact(request, env) {
  if (request.method !== "POST") return json(405, { ok: false, error: "Nur POST erlaubt." });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host)
    return json(403, { ok: false, error: "Ungültige Herkunft." });

  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: "Ungültige Anfrage." });
  }

  // Spamschutz: verstecktes Feld muss leer sein, Formular muss mindestens 3 Sekunden offen gewesen sein.
  if (clean(data.website, 200) !== "") return json(200, { ok: true });
  const elapsed = Number(data.t) || 0;
  if (elapsed < 3000) return json(400, { ok: false, error: "Bitte versuche es in ein paar Sekunden noch einmal." });

  const name = clean(data.name, 100).replace(/\n/g, " ");
  const email = clean(data.email, 200);
  const message = clean(data.message, 5000);
  if (!name || !EMAIL_RE.test(email) || message.length < 10)
    return json(400, { ok: false, error: "Bitte gib Name, eine gültige E-Mail-Adresse und eine Nachricht (mind. 10 Zeichen) ein." });

  try {
    await env.EMAIL.send({
      to: env.MAIL_TO || "support@wasistetf.de",
      from: env.MAIL_FROM || "kontakt@wasistetf.de",
      replyTo: email,
      subject: `Kontaktformular wasistetf.de: ${name}`,
      text: `Neue Nachricht über das Kontaktformular auf wasistetf.de\n\nName: ${name}\nE-Mail: ${email}\n\n${message}\n`,
    });
  } catch (err) {
    console.error("Kontaktformular: Versand fehlgeschlagen", err && (err.code || err.message));
    return json(502, { ok: false, error: "Die Nachricht konnte gerade nicht gesendet werden. Schreib uns bitte direkt an support@wasistetf.de." });
  }
  return json(200, { ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/kontakt") return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
