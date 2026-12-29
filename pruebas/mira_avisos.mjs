// Compara los avisos recibidos con lo esperado: node mira_avisos.mjs saludo | nuevas
import { readFileSync as L } from "node:fs"; import assert from "node:assert/strict";
const T = L("recibido.jsonl", "utf8").trim().split("\n").map(x => JSON.parse(x)), C = (await (await fetch("http://127.0.0.1:8025/api/v1/messages")).json()).messages, uno = await (await fetch(`http://127.0.0.1:8025/api/v1/message/${C[0].ID}`)).json();
const enlaces = s => [...s.matchAll(/href="([^"]+)"/g)].map(m => m[1].replace(/&amp;/g, "&")), t = T.at(-1).cuerpo, n = process.argv[2] === "saludo" ? 1 : 2;
assert.equal(T.length, n, "mensajes de Telegram"); assert.equal(C.length, n, "correos"); assert.match(T.at(-1).ruta, /sendMessage/); assert.equal(t.parse_mode, "HTML"); assert.ok(!/n8n/i.test(t.text + uno.HTML), "lleva publicidad de n8n");
if (n === 1) { assert.match(t.text, /en marcha/); assert.equal(enlaces(t.text).length, 5); } else { const e = JSON.parse(L("esperadas.json")); for (const x of e) { assert.ok(enlaces(t.text).includes(x), "falta en Telegram " + x); assert.ok(enlaces(uno.HTML).includes(x), "falta en el correo " + x); } console.log("Avisadas", enlaces(t.text).length, "de", e.length, "olvidadas, más las publicadas entre medias"); assert.ok(enlaces(t.text).length <= e.length + 3); }
console.log("Bien:", uno.Subject);
