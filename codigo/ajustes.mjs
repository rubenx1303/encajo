// Pasa los secretos de GitHub a los ficheros que lee n8n. No imprime nada de lo que contienen.
import { mkdirSync, writeFileSync } from "node:fs"; const e = n => (process.env[n] || "").trim(), J = JSON.stringify;
let perfil = null; if (e("PERFIL")) try { perfil = JSON.parse(e("PERFIL")); if (!perfil || typeof perfil !== "object" || Array.isArray(perfil)) throw 0; } catch { console.error("El secreto PERFIL no se entiende. Cópialo otra vez desde la página, con el botón «Copiar mi perfil»."); process.exit(1); }
const telegram = !!(e("TELEGRAM_TOKEN") && e("TELEGRAM_CHAT")), smtp = !!(e("CORREO_USUARIO") && e("CORREO_CLAVE")), puerto = +(e("CORREO_PUERTO") || 465);
mkdirSync("privado", { recursive: true });
writeFileSync("privado/ajustes.json", J({ perfil, telegram, smtp, chat: e("TELEGRAM_CHAT"), de: e("CORREO_USUARIO"), para: e("CORREO_PARA") || e("CORREO_USUARIO"), prueba: e("PRUEBA") === "true" }));
writeFileSync("privado/credenciales.json", J([{ id: "encajoTelegram01", name: "Mi bot de Telegram", type: "telegramApi", data: { accessToken: e("TELEGRAM_TOKEN") || "sin-configurar", baseUrl: e("TELEGRAM_URL") || "https://api.telegram.org" } }, { id: "encajoCorreo0001", name: "Mi correo", type: "smtp", data: { user: e("CORREO_USUARIO"), password: e("CORREO_CLAVE"), host: e("CORREO_SERVIDOR") || "smtp.gmail.com", port: puerto, secure: puerto === 465 } }]));
console.log(`Perfil: ${perfil ? "sí" : "no"}. Telegram: ${telegram ? "sí" : "no"}. Correo: ${smtp ? "sí" : "no"}.`);
if (perfil && !telegram && !smtp) console.log("Hay perfil, pero ningún sitio al que avisar.");
