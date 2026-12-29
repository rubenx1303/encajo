// Imita a Telegram para probar los avisos sin un bot de verdad. Apunta lo que recibe en recibido.jsonl.
import http from "node:http"; import { appendFileSync } from "node:fs";
http.createServer((q, r) => { let b = ""; q.on("data", x => b += x).on("end", () => { appendFileSync("recibido.jsonl", JSON.stringify({ ruta: q.url, cuerpo: b ? JSON.parse(b) : null }) + "\n"); r.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ ok: true, result: { message_id: 1, chat: { id: 1 } } })); }); }).listen(8099, "127.0.0.1");
